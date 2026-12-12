// The IDE controller: all reactive state and actions for <GadIde>, extracted so
// the dockview panels (Explorer, Editor, Call Stack, Locals, Output) can share
// one instance via provide/inject. dockview-vue teleports panels into the host's
// Vue tree, so inject() resolves the provided controller natively.
import { DEFAULT_MESSAGES, fmt, type IdeMessages } from "./messages";
import { computed, onScopeDispose, reactive, ref, shallowRef, watch, type InjectionKey, type Ref } from "vue";
import type { GadDiagnostic } from "@gad-lang/codemirror-gad";
import { langOf } from "./codemirror";
import type { LocalVar } from "./codemirror";
import { renderDocMarkdown, renderDocComments } from "./docMarkdown";
import { docKindOf, isImagePath, renderDocSource, type DocKind } from "./docView";
import type { BreakpointSpec, DebugResponse, IdeApi, InspectResult, RunMode, RunProfile, TreeNode, UploadedFile, Workspace, WorkspaceAction } from "./api";
import type { RunResult } from "./types";
import type { InspectFn } from "./InspectorNode";
import type { GadEditorView } from "./codemirror";
import { readWithProgress, uploadedOf } from "./upload";
import { FileTypeRegistry, type FileTypeHandler } from "./fileTypes";

export interface TreeRow {
  node: TreeNode;
  depth: number;
}

/** RunTarget is what run()/debugStart() execute: a file, its content and args. */
export interface RunTarget {
  source: string;
  path: string;
  args: string[];
  /** GADX only: encode the returned tag as "json"/"yaml" instead of rendering. */
  tagEncode?: string;
}

/** BpMeta is a breakpoint's per-line metadata: disabled flag and condition. */
export interface BpMeta {
  disabled?: boolean;
  condition?: string;
}

export type IdeController = ReturnType<typeof createController>;

/** Injection key for the shared controller. */
export const IdeControllerKey: InjectionKey<IdeController> = Symbol("gad-ide-controller");
/** IdeGitCommitKey is the commit the IDE was asked to show (GadIde's
 * gitCommit): the Git panel opens it. */
export const IdeGitCommitKey: InjectionKey<Ref<string>> = Symbol("gad-ide-git-commit");

/** ControllerHooks feed the reactive props/emits GadIde owns into the controller
 * so the editor-panel toolbar (run profiles, run/debug gating) can live here. */
export interface ControllerHooks {
  onReset?: () => Promise<void> | void;
  getRunProfiles?: () => RunProfile[];
  getRunMode?: () => RunMode;
  emitRunProfiles?: (profiles: RunProfile[]) => void;
  /** When true, disables create/delete/upload/import (read-only workspace). */
  getReadonly?: () => boolean;
  /** Auto-save: false = manual; true = on every edit; a positive number = save
   * dirty tabs every N milliseconds. */
  getAutosave?: () => boolean | number;
  /** Max characters of a tab's file name before truncation (default 25). */
  getTabNameMax?: () => number;
  /** Initial editor font size in pixels (default 13). */
  initialFontSize?: number;
  /** Called when the editor font size changes (e.g. to persist it). */
  onFontSize?: (px: number) => void;
  /** The IDE's words (its prompts and confirms, the run label). */
  getWords?: () => IdeMessages;
  /** Extra file-type handlers (icon + editor language/plugin) merged over the
   * built-ins, so hosts can support new extensions. */
  fileTypes?: FileTypeHandler[];
  /** Handle files uploaded (button or drag-drop) into the Explorer. `files` carry
   * paths already prefixed with `targetDir` (the directory they were dropped on,
   * or chosen in the dialog); `targetDir` is also passed for convenience. When
   * absent, the controller writes them to the workspace via `api.write`. */
  onUpload?: (files: UploadedFile[], targetDir: string) => Promise<void> | void;
}

/** PromptRequest / ConfirmRequest back the in-app dialogs that replace the native
 * window.prompt / window.confirm (rendered by GadIde, driven from the controller). */
export interface PromptRequest {
  title: string;
  label: string;
  initial: string;
  resolve: (value: string | null) => void;
}
export interface ConfirmRequest {
  title: string;
  message: string;
  resolve: (ok: boolean) => void;
}

// WRITES are the methods of IdeApi that change the files.
const WRITES = new Set(["write", "mkfile", "mkdir", "del", "rename", "upload", "fetchUrl"]);

// trackWrites is api calling written after each of its writes (WRITES) is
// done, failed or not.
function trackWrites(api: IdeApi, written: () => void): IdeApi {
  return new Proxy(api, {
    get(target, key, receiver) {
      const v = Reflect.get(target, key, receiver);
      if (typeof v !== "function" || !WRITES.has(String(key))) return v;
      return (...args: unknown[]) => {
        const r = v.apply(target, args);
        Promise.resolve(r).then(written, written);
        return r;
      };
    },
  });
}

export function createController(
  rawApi: IdeApi,
  workspace: Workspace,
  dark: Ref<boolean>,
  hooks: ControllerHooks = {},
) {
  // writes counts the writes of the files (the Changes panel looks again)
  const writes = ref(0);
  const api = trackWrites(rawApi, () => writes.value++);
  const onReset = hooks.onReset;
  // the IDE's words (GadIde's), the defaults with none
  const words = () => hooks.getWords?.() ?? DEFAULT_MESSAGES;
  // Read-only workspace: create/delete/upload/import are disabled.
  const readonly = computed(() => hooks.getReadonly?.() ?? false);
  // What the user may do with the files (Workspace.actions; each omitted is
  // allowed), none in a read-only workspace.
  const can = (a: WorkspaceAction) => computed(() => !readonly.value && (workspace.actions?.[a] ?? true));
  const canCreate = can("create");
  const canEdit = can("edit");
  const canRename = can("rename");
  const canMove = can("move");
  const canDelete = can("delete");
  // The backend takes files uploaded and downloads URLs itself (api.upload).
  const serverImport = computed(() => can("import").value && !!api.upload);
  // File-type registry: tree icons + editor language/plugin per extension.
  const fileTypes = new FileTypeRegistry(hooks.fileTypes);
  const iconFor = (path: string) => fileTypes.iconFor(path);

  // A flat set of every file path in the (visible) tree, for upload collision
  // checks. Recomputed whenever the tree reloads.
  const existingPaths = computed(() => {
    const set = new Set<string>();
    const walk = (node: TreeNode | null) => {
      for (const c of node?.children ?? []) {
        if (c.dir) walk(c);
        else set.add(c.path);
      }
    };
    walk(tree.value);
    return set;
  });
  function pathExists(path: string): boolean {
    return existingPaths.value.has(path);
  }
  // --- file tree + open tabs ----------------------------------------------
  const tree = shallowRef<TreeNode | null>(null);
  const expanded = reactive(new Set<string>());
  // Open editor tabs and the active index. openPath/source below are derived
  // views over the active tab, so existing consumers keep working.
  // Each tab holds the editor buffer (content) and the last-persisted text
  // (saved); a tab is "dirty" (unsaved) when they differ.
  const tabs = ref<{ path: string; content: string; saved: string }[]>([]);
  const active = ref(-1);
  const openPath = computed(() => tabs.value[active.value]?.path ?? "");
  const source = computed<string>({
    get: () => tabs.value[active.value]?.content ?? "",
    set: (v) => {
      const t = tabs.value[active.value];
      if (t) t.content = v;
    },
  });

  const rows = computed<TreeRow[]>(() => {
    const out: TreeRow[] = [];
    const walk = (node: TreeNode, depth: number) => {
      for (const c of node.children ?? []) {
        out.push({ node: c, depth });
        if (c.dir && expanded.has(c.path)) walk(c, depth + 1);
      }
    };
    if (tree.value) walk(tree.value, 0);
    return out;
  });

  const showHidden = ref(false);
  async function loadTree() {
    tree.value = await api.tree(showHidden.value);
    const parts = openPath.value.split("/");
    for (let i = 1; i < parts.length; i++) expanded.add(parts.slice(0, i).join("/"));
  }
  async function toggleHidden() {
    showHidden.value = !showHidden.value;
    await loadTree();
  }
  async function openFile(path: string) {
    const i = tabs.value.findIndex((t) => t.path === path);
    if (i >= 0) {
      active.value = i;
      return;
    }
    // an image is shown from its URL, not read as text
    const content = isImagePath(path) ? "" : (await api.read(path)).content;
    tabs.value.push({ path, content, saved: content });
    active.value = tabs.value.length - 1;
  }
  const isDirty = (path: string) => {
    const t = tabs.value.find((x) => x.path === path);
    return !!t && t.content !== t.saved;
  };
  function activateTab(i: number) {
    if (i >= 0 && i < tabs.value.length) active.value = i;
  }
  function closeTab(i: number) {
    if (i < 0 || i >= tabs.value.length) return;
    tabs.value.splice(i, 1);
    if (active.value >= tabs.value.length) active.value = tabs.value.length - 1;
    else if (active.value > i) active.value--;
  }
  function toggleDir(path: string) {
    if (expanded.has(path)) expanded.delete(path);
    else expanded.add(path);
  }
  function isExpanded(path: string) {
    return expanded.has(path);
  }

  // Auto-save (optional): false = manual (tabs show a modified indicator until an
  // explicit Save); true = persist on every edit; a positive number = persist all
  // dirty tabs every that-many milliseconds (e.g. 600000 for 10 min).
  const autosave = computed<boolean | number>(() => hooks.getAutosave?.() ?? false);
  async function saveTab(t: { path: string; content: string; saved: string }) {
    if (!canEdit.value || t.content === t.saved) return;
    await api.write(t.path, t.content);
    t.saved = t.content;
  }
  const saveAllDirty = () => Promise.all(tabs.value.map(saveTab));
  // Persist on every edit when autosave === true (the source setter has already
  // written v into the active tab's content).
  watch(source, (v) => {
    if (autosave.value !== true || !canEdit.value) return;
    const t = tabs.value[active.value];
    if (t) {
      void api.write(t.path, v);
      t.saved = v;
    }
  });
  // Interval autosave when autosave is a positive number of milliseconds.
  let autosaveTimer: ReturnType<typeof setInterval> | null = null;
  watch(
    autosave,
    (cfg) => {
      if (autosaveTimer) {
        clearInterval(autosaveTimer);
        autosaveTimer = null;
      }
      if (typeof cfg === "number" && cfg > 0) autosaveTimer = setInterval(() => void saveAllDirty(), cfg);
    },
    { immediate: true },
  );
  onScopeDispose(() => {
    if (autosaveTimer) clearInterval(autosaveTimer);
  });

  function currentDir(): string {
    const slash = openPath.value.lastIndexOf("/");
    return slash === -1 ? "" : openPath.value.slice(0, slash + 1);
  }
  function firstFile(node: TreeNode | null): string | null {
    for (const c of node?.children ?? []) {
      if (!c.dir) return c.path;
      const f = firstFile(c);
      if (f) return f;
    }
    return null;
  }
  // In-app dialog service (replaces window.prompt / window.confirm). GadIde
  // renders the dialogs and calls the pending resolver.
  const promptReq = ref<PromptRequest | null>(null);
  const confirmReq = ref<ConfirmRequest | null>(null);
  function uiPrompt(title: string, label: string, initial = ""): Promise<string | null> {
    return new Promise((resolve) => (promptReq.value = { title, label, initial, resolve }));
  }
  function uiConfirm(title: string, message: string): Promise<boolean> {
    return new Promise((resolve) => (confirmReq.value = { title, message, resolve }));
  }

  async function newFile() {
    const name = await uiPrompt(words().newFile, words().fileNamePrompt, "untitled.gad");
    if (!name) return;
    const path = currentDir() + name;
    await api.mkfile(path);
    await loadTree();
    await openFile(path);
  }
  async function newDir() {
    const name = await uiPrompt(words().newFolder, words().folderName, "folder");
    if (!name) return;
    await api.mkdir(currentDir() + name);
    await loadTree();
  }
  async function removeOpen() {
    const path = openPath.value;
    if (!path || !(await uiConfirm(words().deleteFile, fmt(words().deleteConfirm, path)))) return;
    await api.del(path);
    const i = tabs.value.findIndex((t) => t.path === path);
    if (i >= 0) closeTab(i);
    await loadTree();
  }
  // renameOpen renames the open file in its folder.
  async function renameOpen() {
    const path = openPath.value;
    if (!path) return;
    const slash = path.lastIndexOf("/");
    const dir = slash === -1 ? "" : path.slice(0, slash + 1);
    const name = await uiPrompt(words().rename, words().newName, path.slice(slash + 1));
    if (!name || dir + name === path) return;
    await api.rename(path, dir + name);
    retarget(path, dir + name);
    await loadTree();
  }
  // moveReq is the folder picker of a move, open while set.
  const moveReq = ref<{ path: string; resolve: (dir: string | null) => void } | null>(null);
  // moveOpen moves the open file to the folder the user picks.
  async function moveOpen() {
    const path = openPath.value;
    if (!path) return;
    const dir = await new Promise<string | null>((resolve) => (moveReq.value = { path, resolve }));
    moveReq.value = null;
    if (dir === null) return;
    const to = (dir ? dir.replace(/\/$/, "") + "/" : "") + path.slice(path.lastIndexOf("/") + 1);
    if (to === path) return;
    await api.rename(path, to);
    retarget(path, to);
    await loadTree();
  }
  // retarget points the tab of from to its new path — of a folder, the tabs
  // of the files in it.
  function retarget(from: string, to: string) {
    for (const t of tabs.value) {
      if (t.path === from) t.path = to;
      else if (t.path.startsWith(from + "/")) t.path = to + t.path.slice(from.length);
    }
  }
  // dropMove moves path (a file, a folder) into the folder dir ("" the
  // root) — dragged onto it in the Explorer —, confirmed first: from where
  // to where, as the workspace's paths. Nothing into itself, nor where it is.
  async function dropMove(path: string, dir: string) {
    const name = path.slice(path.lastIndexOf("/") + 1);
    const from = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
    if (!canMove.value || from === dir || dir === path || dir.startsWith(path + "/")) return;
    const shown = (d: string) => "/" + d;
    const ok = await uiConfirm(words().dropMoveTitle, `${name}\n${words().fromDir}: ${shown(from)}\n${words().toDir}: ${shown(dir)}`);
    if (!ok) return;
    const to = (dir ? dir + "/" : "") + name;
    await api.rename(path, to);
    retarget(path, to);
    await loadTree();
  }
  async function reset() {
    if (!onReset || !(await uiConfirm(words().resetWorkspace, words().resetConfirm))) return;
    await onReset();
    tabs.value = [];
    active.value = -1;
    await loadTree();
    const first = firstFile(tree.value);
    if (first) await openFile(first);
  }
  const canReset = computed(() => !!onReset);

  // Upload files (Explorer button or drag-drop) into the current directory. The
  // host's onUpload hook handles persistence when given; otherwise the files are
  // written to the workspace via api.write.
  // upload places files under targetDir (a clean directory path, "" = root, no
  // trailing slash). Defaults to the open file's directory.
  async function upload(files: UploadedFile[], targetDir?: string) {
    if (!files.length) return;
    const dir = (targetDir ?? currentDir().replace(/\/$/, "")).replace(/\/$/, "");
    const base = dir ? dir + "/" : "";
    const placed = files.map((f) => ({ ...f, path: base + f.path }));
    if (hooks.onUpload) await hooks.onUpload(placed, dir);
    else if (serverImport.value) {
      // one request a file: an upload's body has a limit
      for (const f of placed) if (!f.archive) await api.upload!([f]);
    } else for (const f of placed) if (!f.archive && !f.bytes) await api.write(f.path, f.content);
    await loadTree();
    const firstFile = placed.find((f) => !f.archive);
    if (firstFile) await openFile(firstFile.path);
  }

  // "Import from URL" dialog state + action. Downloads the URL in the browser and
  // hands it to upload(); for an archive (when `extract`), it is passed through as
  // an `archive` UploadedFile with base64 bytes so the host can extract it.
  const urlDialog = ref(false);
  // Download progress percent (0–100) while importing from a URL, or -1 when the
  // total size is unknown (indeterminate).
  const uploadProgress = ref(0);
  function archiveKind(name: string): UploadedFile["archive"] | undefined {
    const n = name.toLowerCase();
    if (n.endsWith(".zip")) return "zip";
    if (n.endsWith(".tar.gz") || n.endsWith(".tgz")) return "tar.gz";
    if (n.endsWith(".tar")) return "tar";
    return undefined;
  }
  async function uploadUrl(url: string, extract: boolean, targetDir = "") {
    uploadProgress.value = 0;
    if (serverImport.value && !hooks.onUpload) {
      // downloaded by the server: no CORS in the way, the bytes as they are
      uploadProgress.value = -1;
      try {
        const name = decodeURIComponent(new URL(url, location.href).pathname.split("/").pop() || "download");
        const dir = targetDir.replace(/\/$/, "");
        const path = (dir ? dir + "/" : "") + name;
        await api.fetchUrl(url, path);
        await loadTree();
        await openFile(path);
      } finally {
        uploadProgress.value = 0;
      }
      return;
    }
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
      const buf = await readWithProgress(res, (pct) => (uploadProgress.value = pct));
      const name = decodeURIComponent(new URL(url, location.href).pathname.split("/").pop() || "download");
      const kind = archiveKind(name);
      if (extract && kind) {
        let bin = "";
        for (let i = 0; i < buf.length; i++) bin += String.fromCharCode(buf[i]);
        await upload([{ path: name, content: "", archive: kind, bytes: btoa(bin) }], targetDir);
      } else {
        await upload([uploadedOf(name, buf)], targetDir);
      }
    } finally {
      uploadProgress.value = 0;
    }
  }

  // The backend source type of a file ("gad" | "gadTemplate" | "gadx"), by its
  // extension: it picks the parser and the order imports without an extension
  // resolve in.
  const sourceTypeOf = (path: string): string => {
    const l = langOf(path);
    return l === "gadx" ? "gadx" : l === "gadt" ? "gadTemplate" : "gad";
  };

  // --- diagnose -----------------------------------------------------------
  // Forward the editor's dialect ("gad" | "gadx") so the backend parses .gadx
  // with the Gadx front-end instead of as plain Gad (which flags valid gadx
  // syntax like `@comp` as errors). The linter never runs for templates.
  const diagnose = (src: string, sourceType?: string): Promise<GadDiagnostic[]> =>
    api.diagnose(src, sourceType);

  // --- run / format / doc -------------------------------------------------
  const busy = ref(false);
  const runRes = ref<RunResult | null>(null);
  // The current file as a run target (used when no profile is active).
  const currentTarget = (): RunTarget => ({ source: source.value, path: openPath.value, args: [] });
  async function run(target?: RunTarget) {
    const t = target ?? currentTarget();
    busy.value = true;
    try {
      runRes.value = await api.run({
        source: t.source,
        path: t.path,
        sourceType: sourceTypeOf(t.path),
        args: t.args,
        tagEncode: t.tagEncode || undefined,
      });
    } finally {
      busy.value = false;
    }
  }
  async function format() {
    busy.value = true;
    try {
      const r = await api.format(source.value);
      if (r.ok) source.value = r.source;
      else runRes.value = { ok: false, stdout: "", stderr: "", result: "", diagnostics: r.diagnostics };
    } finally {
      busy.value = false;
    }
  }

  // --- editor actions (save / reload / undo / redo) -----------------------
  // The open editor registers itself so undo/redo can reach the CodeMirror view.
  const editor = shallowRef<GadEditorView | null>(null);
  function registerEditor(v: GadEditorView | null) {
    editor.value = v;
  }
  async function save() {
    const t = tabs.value[active.value];
    if (!t || isImagePath(t.path) || !canEdit.value) return;
    await api.write(t.path, t.content);
    t.saved = t.content;
  }
  // refreshFile reads again the file at path when a tab has it with no
  // changes not saved (written elsewhere: the Changes panel's compare).
  async function refreshFile(path: string) {
    const t = tabs.value.find((x) => x.path === path);
    if (!t || t.content !== t.saved || isImagePath(path)) return;
    const content = (await api.read(path)).content;
    if (t.content !== t.saved) return;
    t.content = content;
    t.saved = content;
  }

  // filesChanged: the files changed beside the IDE (git: a stash made, put
  // back) — the tree read again, the tabs not edited too, the Changes panel
  // looks again
  async function filesChanged() {
    await loadTree();
    await Promise.all(tabs.value.map((t) => refreshFile(t.path).catch(() => undefined)));
    writes.value++;
  }

  async function reload() {
    const t = tabs.value[active.value];
    if (!t) return;
    if (isImagePath(t.path)) {
      imageRev.value++; // a new URL: the image read again
      return;
    }
    const content = (await api.read(t.path)).content;
    t.content = content;
    t.saved = content;
  }
  // Editor font size (px), clamped to a sane range; changes persist via onFontSize.
  const fontSize = ref(hooks.initialFontSize ?? 13);
  function setFontSize(px: number) {
    fontSize.value = Math.max(8, Math.min(32, Math.round(px)));
    hooks.onFontSize?.(fontSize.value);
  }
  const incFont = () => setFontSize(fontSize.value + 1);
  const decFont = () => setFontSize(fontSize.value - 1);

  function undo() {
    editor.value?.undo();
  }
  function redo() {
    editor.value?.redo();
  }
  // Rendered documentation of the open file, shown by the Docs panel.
  // docKind says how: an HTML file, a Markdown file, a gad file's doc comments.
  const docHtml = ref("");
  // The open image: its URL (none without api.rawUrl), changed on Reload.
  const isImage = computed(() => isImagePath(openPath.value));
  const imageRev = ref(0);
  const imageUrl = (path: string) =>
    api.rawUrl ? api.rawUrl(path) + (imageRev.value ? "&v=" + imageRev.value : "") : "";
  const docKind = ref<DocKind>("none");
  let docSeq = 0;
  async function refreshDoc() {
    const seq = ++docSeq;
    const kind = docKindOf(openPath.value);
    let html: string;
    if (kind === "gad" && source.value.trim()) {
      const docs = await api.doc(source.value);
      html = renderDocComments(docs);
    } else if (kind === "gad") {
      html = renderDocComments([]);
    } else {
      html = renderDocSource(kind, source.value);
    }
    if (seq !== docSeq) return; // a newer refresh (another file) won
    docKind.value = kind;
    docHtml.value = html;
  }

  // --- debugger -----------------------------------------------------------
  const session = ref<string | null>(null);
  const snap = ref<DebugResponse | null>(null);
  const dbgOutput = ref("");

  // Per-file breakpoints and their metadata (disabled flag + condition), keyed
  // by workspace path — surfaced by the Breakpoints panel and the gutter.
  const bpLinesByFile = reactive<Record<string, number[]>>({});
  const bpMetaByFile = reactive<Record<string, Record<number, BpMeta>>>({});
  function bpFor(path?: string): number[] {
    return (path && bpLinesByFile[path]) || [];
  }
  function bpMetaFor(path?: string): Record<number, BpMeta> {
    return (path && bpMetaByFile[path]) || {};
  }
  function allBreakpoints(): Record<string, number[]> {
    const out: Record<string, number[]> = {};
    for (const [p, ls] of Object.entries(bpLinesByFile)) if (ls.length) out[p] = ls;
    return out;
  }
  function setFileBreakpoints(path: string, lines: number[]) {
    const sorted = [...new Set(lines)].sort((a, b) => a - b);
    bpLinesByFile[path] = sorted;
    const m = bpMetaByFile[path];
    if (m) for (const k of Object.keys(m)) if (!sorted.includes(Number(k))) delete m[Number(k)];
  }
  function setBpMeta(path: string, line: number, meta: BpMeta) {
    if (!bpMetaByFile[path]) bpMetaByFile[path] = {};
    bpMetaByFile[path][line] = { ...(bpMetaByFile[path][line] || {}), ...meta };
    if (!bpFor(path).includes(line)) setFileBreakpoints(path, [...bpFor(path), line]);
  }
  function removeBreakpoint(path: string, line: number) {
    setFileBreakpoints(path, bpFor(path).filter((l) => l !== line));
  }
  function bpSpecsFor(path: string): BreakpointSpec[] {
    const m = bpMetaFor(path);
    return bpFor(path).map((line) => ({ line, disabled: m[line]?.disabled, condition: m[line]?.condition }));
  }
  // v-model binding for the editor gutter (the current file's breakpoints).
  const breakpoints = computed<number[]>({
    get: () => bpFor(openPath.value),
    set: (v) => setFileBreakpoints(openPath.value, v),
  });
  // A navigation target (seq bumped on each request) the editor scrolls to.
  const gotoTarget = ref<{ line: number; seq: number }>({ line: 0, seq: 0 });
  function goto(line: number) {
    gotoTarget.value = { line, seq: gotoTarget.value.seq + 1 };
  }
  async function gotoFileLine(path: string, line: number) {
    if (path && path !== openPath.value) await openFile(path);
    goto(line);
  }
  // Breakpoint-condition dialog target ({ path, line } | null), shared so the
  // editor gutter's right-click and the Breakpoints panel open the same dialog.
  const bpDialog = ref<{ path: string; line: number } | null>(null);
  function openBpCondition(path: string, line: number) {
    bpDialog.value = { path, line };
  }
  const debugLine = computed(() => (snap.value?.state === "stopped" ? snap.value.line ?? 0 : 0));
  const debugColumn = computed(() => snap.value?.column ?? 1);
  const stopped = computed(() => snap.value?.state === "stopped");
  const localsMap = computed<Map<string, LocalVar>>(() => {
    const m = new Map<string, LocalVar>();
    for (const v of snap.value?.locals ?? []) m.set(v.name, v);
    return m;
  });
  const getLocals = () => localsMap.value;

  function applySnap(r: DebugResponse) {
    snap.value = r;
    if (r.output) dbgOutput.value += r.output;
    if (r.state === "terminated" || r.state === "error") session.value = null;
    else if (r.session) session.value = r.session;
  }
  async function debugStart(target?: RunTarget) {
    const t = target ?? currentTarget();
    busy.value = true;
    dbgOutput.value = "";
    snap.value = null;
    runRes.value = null;
    try {
      applySnap(
        await api.dbgStart({
          source: t.source,
          path: t.path,
          sourceType: sourceTypeOf(t.path),
          args: t.args,
          breakpoints: bpFor(t.path),
          breakpointSpecs: bpSpecsFor(t.path),
          stopOnEntry: false,
        }),
      );
    } finally {
      busy.value = false;
    }
  }
  async function debugCmd(command: "continue" | "next" | "stepIn" | "stepOut") {
    if (!session.value) return;
    busy.value = true;
    try {
      applySnap(await api.dbgCmd(session.value, command));
    } finally {
      busy.value = false;
    }
  }

  const evalExpr = ref("");
  const evalOut = ref("");
  async function doEval() {
    if (!session.value || !evalExpr.value.trim()) return;
    const r = await api.dbgEval(session.value, evalExpr.value, true);
    evalOut.value = r.ok ? r.value ?? "" : "error: " + (r.error ?? "");
  }

  // --- value inspector ----------------------------------------------------
  const inspectFn: InspectFn = async (expr: string): Promise<InspectResult | null> => {
    const r = await api.inspect({
      expr,
      session: session.value ?? undefined,
      source: source.value,
      path: openPath.value,
      sourceType: dialect.value,
    });
    return r.ok ? r.inspect ?? null : null;
  };

  const dialect = computed(() => sourceTypeOf(openPath.value));

  // --- run/debug profiles (JetBrains-style) -------------------------------
  const runProfiles = computed(() => hooks.getRunProfiles?.() ?? []);
  const runMode = computed<RunMode>(() => hooks.getRunMode?.() ?? "debug");
  const activeProfile = ref<string | null>(null);
  const profileDialog = ref(false);
  const activeProfileObj = computed(() => runProfiles.value.find((p) => p.name === activeProfile.value) ?? null);
  const runLabel = computed(() => activeProfileObj.value?.name ?? words().currentFile);
  const canRun = computed(() => runMode.value === "run" || runMode.value === "debug");
  const canDebug = computed(() => runMode.value === "debug");

  // effectiveTarget resolves what Run/Debug execute: the active profile's file +
  // args (read fresh unless it is the open file), else the open file.
  async function effectiveTarget(): Promise<RunTarget> {
    const p = activeProfileObj.value;
    if (!p) return { source: source.value, path: openPath.value, args: [] };
    const src = p.path === openPath.value ? source.value : (await api.read(p.path)).content;
    return { source: src, path: p.path, args: p.args, tagEncode: p.tagEncode };
  }
  async function runActive() {
    await run(await effectiveTarget());
  }
  async function debugActive() {
    await debugStart(await effectiveTarget());
  }
  function addProfile(p: RunProfile) {
    hooks.emitRunProfiles?.([...runProfiles.value.filter((x) => x.name !== p.name), p]);
    activeProfile.value = p.name;
  }
  function deleteProfile(name: string) {
    hooks.emitRunProfiles?.(runProfiles.value.filter((p) => p.name !== name));
    if (activeProfile.value === name) activeProfile.value = null;
  }

  // Docs-reveal request signal: the toolbar Doc button bumps it; GadIde watches
  // it to reveal/focus the Docs panel (which owns the dockview api).
  const docRequest = ref(0);
  function requestDocs() {
    void refreshDoc();
    docRequest.value++;
  }

  // Settings dialog open state — set by the editor toolbar's Settings button,
  // consumed by the dialog GadIde renders (its panel tab needs the dockview api).
  const settingsOpen = ref(false);

  async function init() {
    await loadTree();
    const initial = workspace.openFile || firstFile(tree.value);
    if (initial) await openFile(initial);
  }

  return {
    api,
    dark,
    writes, refreshFile, filesChanged, workspace,
    // tree
    tree, rows, openPath, source, isExpanded, toggleDir, openFile,
    tabs, active, activateTab, closeTab, isDirty, autosave,
    tabNameMax: computed(() => hooks.getTabNameMax?.() ?? 25),
    showHidden, toggleHidden,
    newFile, newDir, removeOpen, reset, canReset, upload, uploadUrl, urlDialog, uploadProgress,
    pathExists, archiveKind,
    readonly,
    fileTypes, iconFor,
    canUpload: computed(() => (!!hooks.onUpload || serverImport.value) && !readonly.value),
    canCreate, canRename, canMove, canDelete, renameOpen, moveOpen, moveReq, dropMove,
    // an archive is extracted only by a host's onUpload
    canExtract: computed(() => !!hooks.onUpload),
    canEdit,
    promptReq, confirmReq,
    diagnose,
    // run/format/doc
    busy, runRes, run, format, docHtml, docKind, refreshDoc, isImage, imageUrl,
    // editor actions
    registerEditor, save, reload, undo, redo,
    fontSize, incFont, decFont, setFontSize,
    // run/debug profiles + gating
    runProfiles, runMode, activeProfile, profileDialog, activeProfileObj, runLabel,
    canRun, canDebug, runActive, debugActive, addProfile, deleteProfile,
    docRequest, requestDocs, settingsOpen,
    // debug
    session, snap, dbgOutput, breakpoints, debugLine, debugColumn, stopped,
    getLocals, debugStart, debugCmd, evalExpr, evalOut, doEval,
    inspectFn, dialect,
    // breakpoints
    bpFor, bpMetaFor, allBreakpoints, setFileBreakpoints, setBpMeta, removeBreakpoint,
    gotoTarget, goto, gotoFileLine, bpDialog, openBpCondition,
    init,
  };
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] as string);
}
