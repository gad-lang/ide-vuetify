// GadIde — a reusable Vuetify 3 IDE for the Gad language. Panels are hosted in a
// dockview-vue layout (resizable, movable, dockable, tabbable): Explorer, Editor,
// Docs, Call Stack, Locals, Breakpoints and Output. The editor/run controls live
// in the Editor panel's toolbar; the host app owns Settings + the theme toggle
// (open the Settings dialog via the exposed `openSettings()`). Three v-models:
// `layoutConfig` (dockview layout), `config` (Settings document) and
// `runProfiles`, plus `runMode`. Backend-agnostic via `api`.
import { computed, defineComponent, onBeforeUnmount, onMounted, provide, watch, type PropType } from "vue";
import type { DockviewApi, DockviewReadyEvent, SerializedDockview, VueComponent } from "dockview-vue";
import { createController, IdeControllerKey, IdeGitCommitKey } from "./controller";
import type { IdeApi, RunMode, RunProfile, UploadedFile, Workspace } from "./api";
import type { FileTypeHandler } from "./fileTypes";
import PanelExplorer from "./panels/PanelExplorer";
import PanelEditor from "./panels/PanelEditor";
import PanelCallStack from "./panels/PanelCallStack";
import PanelLocals from "./panels/PanelLocals";
import PanelOutput from "./panels/PanelOutput";
import PanelDocs from "./panels/PanelDocs";
import PanelStructure from "./panels/PanelStructure";
import PanelBreakpoints from "./panels/PanelBreakpoints";
import BreakpointConditionDialog from "./BreakpointConditionDialog";
import SettingsDialog, { type PanelToggle } from "./SettingsDialog";
import RunProfileDialog from "./RunProfileDialog";
import { ConfirmDialog, PromptDialog } from "./PromptDialog";
import UrlImportDialog from "./UrlImportDialog";
import MoveDialog from "./MoveDialog";
import { panelFor } from "./panels/PanelExtra";
import { tabFor } from "./panels/PanelTab";
import PanelChanges from "./panels/PanelChanges";
import PanelGit from "./panels/PanelGit";
import { IdeExtraPanelsKey, type ExtraPanel, type HeaderAction } from "./extraPanels";
import { IdeMessagesKey, useIdeMessages, type IdeMessages } from "./messages";
import { VBtn } from "./vuetify";
import { createDockState, DockShell, DockStrips, type StripButton } from "./dock";

// The dockview theme CSS is the consumer's responsibility (like Vuetify's
// styles): import "dockview-core/dist/styles/dockview.css" once in the host app.
import "./styles.css";

// The registered panels: dockview component name, title (English; the IDE's
// word of it shown) and default placement.
interface PanelDef {
  id: string;
  label: string;
  /** the word of its title (the IDE's messages) */
  word?: keyof IdeMessages;
  add: (api: DockviewApi) => void;
}
const PANELS: PanelDef[] = [
  // the left column: the Explorer above the Structure, at the editor's left
  // — each by the other when it is open
  {
    id: "explorer", label: "Explorer", word: "explorer", add: (a) => a.addPanel({
      id: "explorer", component: "explorer", title: "Explorer",
      ...(a.getPanel("structure") ? { position: { referencePanel: "structure", direction: "above" } }
        : a.getPanel("editor") ? { position: { referencePanel: "editor", direction: "left" } } : {}),
    }),
  },
  // the editor: right of the left column; closed and open again, by what
  // there is (left of the Preview, else above the panels below)
  {
    id: "editor", label: "Editor", word: "editor", add: (a) => a.addPanel({
      id: "editor", component: "editor", title: "Editor",
      ...(a.getPanel("explorer") ? { position: { referencePanel: "explorer", direction: "right" } }
        : a.getPanel("structure") ? { position: { referencePanel: "structure", direction: "right" } }
          : a.getPanel("docs") ? { position: { referencePanel: "docs", direction: "left" } }
            : a.panels.length ? { position: { direction: "above" } } : {}),
    }),
  },
  {
    id: "structure", label: "Structure", word: "structure", add: (a) => a.addPanel({
      id: "structure", component: "structure", title: "Structure",
      position: a.getPanel("explorer") ? { referencePanel: "explorer", direction: "below" } : { referencePanel: "editor", direction: "left" },
    }),
  },
  { id: "docs", label: "Preview", word: "preview", add: (a) => a.addPanel({ id: "docs", component: "docs", title: "Preview", position: { referencePanel: "editor", direction: "right" } }) },
  { id: "output", label: "Output", word: "output", add: (a) => a.addPanel({ id: "output", component: "output", title: "Output", position: { referencePanel: "editor", direction: "below" } }) },
  { id: "callstack", label: "Call Stack", word: "callStack", add: (a) => a.addPanel({ id: "callstack", component: "callstack", title: "Call Stack", position: { referencePanel: "output", direction: "within" } }) },
  { id: "locals", label: "Locals", word: "locals", add: (a) => a.addPanel({ id: "locals", component: "locals", title: "Locals", position: { referencePanel: "output", direction: "within" } }) },
  { id: "breakpoints", label: "Breakpoints", word: "breakpoints", add: (a) => a.addPanel({ id: "breakpoints", component: "breakpoints", title: "Breakpoints", position: { referencePanel: "output", direction: "within" } }) },
];

const components = {
  explorer: PanelExplorer,
  editor: PanelEditor,
  docs: PanelDocs,
  structure: PanelStructure,
  callstack: PanelCallStack,
  locals: PanelLocals,
  breakpoints: PanelBreakpoints,
  output: PanelOutput,
} as unknown as Record<string, VueComponent>;

export default defineComponent({
  name: "GadIde",
  props: {
    api: { type: Object as PropType<IdeApi>, required: true },
    workspace: { type: Object as PropType<Workspace>, required: true },
    dark: { type: Boolean, default: false },
    onReset: { type: Function as PropType<() => Promise<void> | void>, default: undefined },
    /** Handle files uploaded (Explorer button or drag-drop). When absent, files
     * are written to the workspace via the api. */
    onUpload: { type: Function as PropType<(files: UploadedFile[]) => Promise<void> | void>, default: undefined },
    layoutConfig: { type: Object as PropType<SerializedDockview | null>, default: null },
    config: { type: Object as PropType<Record<string, unknown>>, default: () => ({}) },
    runProfiles: { type: Array as PropType<RunProfile[]>, default: () => [] },
    /** Gates the run/debug actions (v-model). Defaults to "debug" (all enabled). */
    runMode: { type: String as PropType<RunMode>, default: "debug" },
    /** Read-only workspace (v-model): disables create/delete/upload/import. */
    readonly: { type: Boolean, default: false },
    /** Auto-save: false = manual (dirty tabs are marked); true = save on every
     * edit; a positive number = save all dirty tabs every N milliseconds. */
    autosave: { type: [Boolean, Number] as PropType<boolean | number>, default: false },
    /** Max characters of a tab's file name before it is truncated (default 25). */
    tabNameMax: { type: Number, default: 25 },
    /** Editor font size in pixels (v-model; default 13). */
    fontSize: { type: Number, default: 13 },
    /** Extra file-type handlers (icon + editor language/plugin) for the Explorer
     * icons and editor highlighting — merged over the built-ins. */
    fileTypes: { type: Array as PropType<FileTypeHandler[]>, default: () => [] },
    /** The panels the IDE has, by id (explorer, editor, docs, output,
     * callstack, locals, breakpoints) — default all. One left out is not built,
     * is taken out of a restored layout and is not offered in the Settings: an
     * IDE that runs no code needs no Output nor debugger panels. */
    panels: { type: Array as PropType<string[]>, default: undefined },
    /** Panels of the host app (ExtraPanel): rendered in the layout like the
     * IDE's own — below the editor by default —, in the Settings' toggles,
     * each with an expand/collapse button, and a button in the Editor's
     * toolbar that opens it (toolbarButton). */
    extraPanels: { type: Array as PropType<ExtraPanel[]>, default: () => [] },
    /** Panels of the host (or the IDE's: "changes", "git") open in the
     * default layout, in this order — with panels [], an IDE of them alone
     * (only Git and Changes: a repository's). */
    openPanels: { type: Array as PropType<string[]>, default: () => [] },
    /** A commit (its hash) of the repository shown when it opens: the Git
     * panel open on it (its message, its files) — a link to a commit. */
    gitCommit: { type: String, default: "" },
    /** The Settings' tabs shown (panels, formatter, transpile, template) —
     * those of the context; none: all. */
    settingsTabs: { type: Array as PropType<string[]>, default: () => [] },
    /** Buttons of the host app in the IDE's header, at its right after the
     * panels' (Changes): their icon, their title (and label, when given),
     * what their click does — a host's "back into the page", say. */
    headerActions: { type: Array as PropType<HeaderAction[]>, default: () => [] },
    /** The texts of the Changes and Git panels (IdeMessages), translated:
     * any left out is English. */
    messages: { type: Object as PropType<Partial<IdeMessages>>, default: undefined },
  },
  emits: {
    "update:layoutConfig": (_v: SerializedDockview) => true,
    "update:config": (_v: Record<string, unknown>) => true,
    "update:runProfiles": (_v: RunProfile[]) => true,
    "update:runMode": (_v: RunMode) => true,
    "update:readonly": (_v: boolean) => true,
    "update:fontSize": (_v: number) => true,
  },
  setup(props, { emit }) {
    const dark = computed(() => props.dark);
    // the words: the app's vue-i18n's (gadIde, gadGit), the messages prop's over them
    const messages = useIdeMessages(() => props.messages);
    const ctx = createController(props.api, props.workspace, dark, {
      onReset: props.onReset,
      onUpload: props.onUpload,
      getRunProfiles: () => props.runProfiles,
      getRunMode: () => props.runMode,
      emitRunProfiles: (p) => emit("update:runProfiles", p),
      getReadonly: () => props.readonly,
      getAutosave: () => props.autosave,
      getTabNameMax: () => props.tabNameMax,
      initialFontSize: props.fontSize,
      onFontSize: (px) => emit("update:fontSize", px),
      fileTypes: props.fileTypes,
      getWords: () => messages.value,
    });
    provide(IdeControllerKey, ctx);
    provide(IdeMessagesKey, messages);
    provide(IdeGitCommitKey, computed(() => props.gitCommit));

    // External fontSize changes (e.g. a restore) reflect into the controller.
    watch(
      () => props.fontSize,
      (px) => { if (px !== ctx.fontSize.value) ctx.setFontSize(px); },
    );

    let dv: DockviewApi | null = null;
    let disposer: { dispose(): void } | null = null;
    let applyingExternal = false;
    let lastJSON = "";
    // the panels open and the one maximized, which the strips read (DockShell
    // keeps it)
    const dock = createDockState();
    const visible = dock.visible;

    // the workspace in a git repository (Workspace.git, api.git): the Changes
    // and Git panels, opened by their buttons as the host's are
    const gitPanels: ExtraPanel[] =
      props.workspace.git && props.api.git
        ? [
            // Changes: its button in the left strip, below the Structure
            { id: "changes", label: messages.value.changes, icon: "mdi-file-compare", component: PanelChanges, toolbarButton: true,
              strip: "left", tabExpand: true },
            { id: "git", label: messages.value.git, icon: "mdi-source-branch", component: PanelGit, toolbarButton: true, tabExpand: true },
          ]
        : [];
    const extras = [...gitPanels, ...props.extraPanels];
    // the tabs: dockview's, with the expand button of the panels that have it
    // in their tab (tabExpand) — and of the IDE's own of the strips: the
    // Editor, the Explorer, the Structure, the Preview
    const tabExpand = new Set(["editor", "explorer", "structure", "docs", ...extras.filter((x) => x.tabExpand).map((x) => x.id)]);
    const PanelTab = tabFor(tabExpand, () => ({ expand: messages.value.expand, restore: messages.value.restore }));

    // the host's panels (extraPanels): placed by the editor (or the first
    // panel there is), their components wrapped (PanelExtra)
    const extraDefs = computed<PanelDef[]>(() =>
      extras.map((x) => ({
        id: x.id,
        label: x.label,
        add: (a: DockviewApi) => {
          const placement = x.placement ?? "bottom";
          // another of the same place open: below, a group beside it — in the
          // order of the panels (Changes left of Git), the sash between them
          // their widths —; at a side, a tab beside it; else the whole
          // layout's side (below all, as IntelliJ's tool windows)
          const sibling = extras.find((o) => o.id !== x.id && (o.placement ?? "bottom") === placement && a.getPanel(o.id));
          const direction = placement === "right" ? "right" : placement === "left" ? "left" : "below";
          const beside = extras.indexOf(x) < extras.indexOf(sibling!) ? ("left" as const) : ("right" as const);
          const position = sibling
            ? { referencePanel: sibling.id, direction: placement === "bottom" ? beside : ("within" as const) }
            : a.panels.length
              ? { direction }
              : undefined;
          a.addPanel({ id: x.id, component: x.id, title: x.label, ...(position ? { position } : {}) });
          // below: the height it had when closed, else a third of the height
          if (!sibling && placement === "bottom") a.getPanel(x.id)?.api.setSize({ height: bottomHeight(a) });
        },
      })),
    );
    const allComponents: Record<string, VueComponent> = { ...components };
    for (const x of extras) allComponents[x.id] = panelFor(x) as unknown as VueComponent;

    // the panels this IDE has (props.panels), in PANELS' order, then the host's
    // the IDE's panels titled in the IDE's words
    const labelOf = (def: PanelDef) => (def.word ? messages.value[def.word] : def.label);
    const panelDefs = computed(() => [
      ...(props.panels ? PANELS.filter((p) => props.panels!.includes(p.id)) : PANELS).map((p) => ({ ...p, label: labelOf(p) })),
      ...extraDefs.value,
    ]);
    const hasPanel = (id: string) => panelDefs.value.some((p) => p.id === id);

    // addPanel adds def — next to the panel it is placed by, or alone when that
    // one is not there (left out by props.panels, or closed).
    function addPanel(api: DockviewApi, def: PanelDef) {
      try {
        def.add(api);
      } catch {
        api.addPanel({ id: def.id, component: def.id, title: def.label });
      }
      // its title in the IDE's words
      const p = api.getPanel(def.id);
      if (p && p.title !== def.label) p.api.setTitle(def.label);
    }
    function buildDefault(api: DockviewApi) {
      // the host's panels open when asked (their button, the Settings)
      // (the Preview and the Structure too: closed, by their strips)
      for (const p of panelDefs.value)
        if (p.id !== "docs" && p.id !== "structure" && !extraDefs.value.some((x) => x.id === p.id)) addPanel(api, p);
      // those asked to be open (openPanels)
      for (const id of props.openPanels) {
        const def = extraDefs.value.find((x) => x.id === id);
        if (def && !api.getPanel(id)) addPanel(api, def);
      }
    }
    // dropUnknown takes out of a restored layout the panels this IDE has not.
    function dropUnknown(api: DockviewApi) {
      for (const p of [...api.panels]) if (!hasPanel(p.id)) api.removePanel(p);
    }
    const syncVisible = dock.sync;

    // retitle gives a restored layout's panels their titles of now (a layout
    // saved with an older one: "Docs", now "Preview").
    function retitle(api: DockviewApi) {
      for (const def of PANELS) {
        const p = api.getPanel(def.id);
        if (p && p.title !== labelOf(def)) p.api.setTitle(labelOf(def));
      }
    }
    // the words changed (the locale): the titles too
    watch(messages, () => dv && retitle(dv));

    function onReady(e: DockviewReadyEvent) {
      dv = e.api;
      const initial = props.layoutConfig;
      try {
        if (initial && (initial as { grid?: unknown }).grid) {
          dv.fromJSON(initial);
          dropUnknown(dv);
          retitle(dv);
          if (!dv.panels.length) buildDefault(dv);
        } else buildDefault(dv);
      } catch {
        dv.clear();
        buildDefault(dv);
      }
      // a commit asked for: the Git panel open (on it: PanelGit)
      if (props.gitCommit && !dv.getPanel("git")) {
        const def = extraDefs.value.find((x) => x.id === "git");
        if (def) addPanel(dv, def);
      }
      syncVisible();
      lastJSON = JSON.stringify(dv.toJSON());
      // (the panels open and the maximized one: DockShell's)
      const offLayout = dv.onDidLayoutChange(() => {
        if (!dv) return;
        if (applyingExternal) return;
        const json = dv.toJSON();
        const s = JSON.stringify(json);
        if (s !== lastJSON) {
          lastJSON = s;
          emit("update:layoutConfig", json);
        }
      });
      disposer = { dispose: () => offLayout.dispose() };
    }

    // External layoutConfig changes (e.g. a restore) re-apply to the dockview.
    watch(
      () => props.layoutConfig,
      (cfg) => {
        if (!dv || !cfg) return;
        const s = JSON.stringify(cfg);
        if (s === lastJSON) return;
        applyingExternal = true;
        try {
          dv.fromJSON(cfg);
          dropUnknown(dv);
          retitle(dv);
          lastJSON = JSON.stringify(dv.toJSON());
        } catch {
          /* ignore malformed layout */
        } finally {
          applyingExternal = false;
          syncVisible();
        }
      },
    );

    // the height of the bottom panels (Git, Changes, …): kept when one is
    // closed, given back when one opens
    const BOTTOM_KEY = "gad-ide.bottom.height";
    function bottomHeight(a: DockviewApi): number {
      let h = 0;
      try { h = Number(localStorage.getItem(BOTTOM_KEY)) || 0; } catch { /* no storage */ }
      const max = Math.max(160, a.height - 120);
      return Math.min(max, Math.max(160, h || Math.round(a.height / 3)));
    }
    // the Preview's width, kept as the bottom panels' height
    const PREVIEW_KEY = "gad-ide.preview.width";
    function previewWidth(a: DockviewApi): number {
      let w = 0;
      try { w = Number(localStorage.getItem(PREVIEW_KEY)) || 0; } catch { /* no storage */ }
      return Math.min(Math.max(240, a.width - 300), Math.max(240, w || Math.round(a.width / 3)));
    }
    // the left column's width (the Explorer's, the Structure's), kept so
    const LEFT_KEY = "gad-ide.left.width";
    function openSide(id: string) {
      if (!dv) return;
      const def = panelDefs.value.find((p) => p.id === id);
      if (!def || dv.getPanel(id)) return;
      const alone = !dv.getPanel(id === "explorer" ? "structure" : "explorer");
      addPanel(dv, def);
      if (alone) {
        let w = 0;
        try { w = Number(localStorage.getItem(LEFT_KEY)) || 0; } catch { /* no storage */ }
        dv.getPanel(id)?.api.setSize({ width: Math.min(Math.max(160, dv.width - 300), Math.max(160, w || 260)) });
      }
      dv.getPanel(id)?.api.setActive();
    }
    function keepSize(id: string) {
      if (id === "docs" || id === "explorer" || id === "structure") {
        const w = dv?.getPanel(id)?.api.width;
        const key = id === "docs" ? PREVIEW_KEY : LEFT_KEY;
        if (w) try { localStorage.setItem(key, String(Math.round(w))); } catch { /* no storage */ }
        return;
      }
      const x = extras.find((o) => o.id === id);
      const h = dv?.getPanel(id)?.api.height;
      if (!x || (x.placement ?? "bottom") !== "bottom" || !h) return;
      try { localStorage.setItem(BOTTOM_KEY, String(Math.round(h))); } catch { /* no storage */ }
    }

    function togglePanel(id: string, show: boolean) {
      if (!dv) return;
      if (show) {
        const def = panelDefs.value.find((p) => p.id === id);
        if (def && !dv.getPanel(id)) addPanel(dv, def);
      } else {
        const p = dv.getPanel(id);
        if (p) {
          keepSize(id);
          dv.removePanel(p);
        }
      }
    }

    // the host's panels, to the IDE's own (the Editor's toolbar): their
    // buttons, and opening one — shown, when it is open
    const extraPanels = {
      buttons: computed(() =>
        extras
          .filter((x) => x.toolbarButton)
          .map((x) => ({
            id: x.id,
            label: x.label,
            icon: x.icon ?? "mdi-view-split-horizontal",
            align: x.buttonAlign ?? ("left" as const),
            bottom: (x.placement ?? "bottom") === "bottom",
            strip: x.strip ?? ("bottom" as const),
          })),
      ),
      open: (id: string) => {
        if (!dv) return;
        const def = panelDefs.value.find((p) => p.id === id);
        if (def && !dv.getPanel(id)) addPanel(dv, def);
        dv.getPanel(id)?.api.setActive();
      },
    };
    provide(IdeExtraPanelsKey, extraPanels);

    // the header's button of a panel: open (or shown) on its click; marked
    // while the panel is in the layout
    const headerBtn = (b: { id: string; label: string; icon: string }, onClick: () => void, disabled = false) => (
      <VBtn
        key={b.id}
        size="small"
        variant={visible.has(b.id) ? "tonal" : "text"}
        prependIcon={b.icon}
        class="text-none"
        disabled={disabled}
        data-extra-open={b.id}
        onClick={onClick}
      >
        {b.label}
      </VBtn>
    );

    // the strips' buttons (DockStrips): the left one's — the Editor, the
    // Explorer, the Structure, then the panels whose button is there
    // (Changes) —, the right one's (the Preview), the bottom one's (the
    // panels placed below: Git, the host's); their expand beside them while
    // open, unless their tab has it
    const stripButtons = computed<StripButton[]>(() => {
      const side = (b: { id: string; label: string; icon: string }, s: "left" | "right"): StripButton =>
        ({ ...b, side: s, expand: !tabExpand.has(b.id) });
      const own = [
        { id: "editor", label: messages.value.editor, icon: "mdi-file-document-edit-outline" },
        { id: "explorer", label: messages.value.explorer, icon: "mdi-file-tree-outline" },
        { id: "structure", label: messages.value.structure, icon: "mdi-file-tree" },
      ].filter((b) => hasPanel(b.id));
      const buttons = extraPanels.buttons.value;
      return [
        ...own.map((b) => side(b, "left")),
        ...buttons.filter((b) => b.bottom && b.strip === "left").map((b) => side(b, "left")),
        ...(hasPanel("docs")
          ? [{ ...side({ id: "docs", label: messages.value.preview, icon: "mdi-file-eye-outline" }, "right"),
              disabled: !ctx.openPath.value && !visible.has("docs") }]
          : []),
        ...buttons.filter((b) => b.bottom && b.strip === "bottom")
          .map((b): StripButton => ({ ...b, side: "bottom", expand: !tabExpand.has(b.id) })),
      ];
    });
    // a strip's button clicked: its panel open (the Preview by the editor's
    // request, the left column at its width), or closed
    function onStripToggle(id: string, show: boolean) {
      if (!show) togglePanel(id, false);
      else if (id === "explorer" || id === "structure") openSide(id);
      else if (id === "docs") ctx.requestDocs();
      else extraPanels.open(id);
    }

    const panelToggles = computed<PanelToggle[]>(() =>
      panelDefs.value.map((p) => ({ id: p.id, label: p.label, visible: visible.has(p.id) })),
    );

    // The editor toolbar's Doc button bumps ctx.docRequest; reveal/focus Docs.
    watch(
      () => ctx.docRequest.value,
      () => {
        const def = panelDefs.value.find((p) => p.id === "docs");
        if (dv && def && !dv.getPanel("docs")) {
          addPanel(dv, def);
          dv.getPanel("docs")?.api.setSize({ width: previewWidth(dv) });
        }
        dv?.getPanel("docs")?.api.setActive();
      },
    );

    function saveConfig(next: Record<string, unknown>) {
      emit("update:config", next);
    }

    onMounted(() => void ctx.init());
    onBeforeUnmount(() => disposer?.dispose());

    return () => (
      <div class="gad-ide">
        {/* The header: the panels opened by a button — Preview, Git, the
            host's — and the Settings at the left, Changes at the right. */}
        <div class="gad-ide__header" data-ide-header>
          {extraPanels.buttons.value.filter((b) => !b.bottom && b.align === "left").map((b) => headerBtn(b, () => extraPanels.open(b.id)))}
          <VBtn size="small" variant="text" prependIcon="mdi-cog-outline" class="text-none" data-ide-settings
            onClick={() => (ctx.settingsOpen.value = true)}>
            {messages.value.settings}
          </VBtn>
          <span class="gad-ide__header-spacer" />
          {extraPanels.buttons.value.filter((b) => !b.bottom && b.align === "right").map((b) => headerBtn(b, () => extraPanels.open(b.id)))}
          {props.headerActions.map((a) =>
            // with a label, its text beside the icon; else an icon button
            // (no children: a default slot, even empty, hides the icon)
            a.label ? (
              <VBtn key={"action-" + a.id} size="small" variant="text" class="text-none" prependIcon={a.icon}
                title={a.title ?? a.label} data-ide-action={a.id} onClick={a.onClick}>
                {a.label}
              </VBtn>
            ) : (
              <VBtn key={"action-" + a.id} size="small" variant="text" density="comfortable" icon={a.icon}
                title={a.title} data-ide-action={a.id} onClick={a.onClick} />
            ),
          )}
        </div>
        {/* The strips (the panels opened by a click: a button each, open
            marked, with its expand) around the dockview. */}
        <DockStrips buttons={stripButtons.value} isOpen={dock.isOpen} maximized={dock.maximized.value}
          titles={{ expand: messages.value.expand, restore: messages.value.restore }}
          onToggle={onStripToggle} onExpand={dock.toggleMaximized}>
          <DockShell state={dock} dark={props.dark} components={allComponents}
            tabComponent={PanelTab as unknown as VueComponent} onReady={onReady} />
        </DockStrips>

        <SettingsDialog
          modelValue={ctx.settingsOpen.value}
          {...{ "onUpdate:modelValue": (v: boolean) => (ctx.settingsOpen.value = v) }}
          config={props.config}
          panels={panelToggles.value}
          onTogglePanel={togglePanel}
          tabs={props.settingsTabs}
          onSave={saveConfig}
        />

        <RunProfileDialog
          modelValue={ctx.profileDialog.value}
          {...{ "onUpdate:modelValue": (v: boolean) => (ctx.profileDialog.value = v) }}
          defaultPath={ctx.openPath.value}
          onCreate={ctx.addProfile}
        />

        <BreakpointConditionDialog
          modelValue={!!ctx.bpDialog.value}
          {...{ "onUpdate:modelValue": (v: boolean) => { if (!v) ctx.bpDialog.value = null; } }}
          line={ctx.bpDialog.value?.line ?? 0}
          initial={ctx.bpDialog.value ? ctx.bpMetaFor(ctx.bpDialog.value.path)[ctx.bpDialog.value.line] ?? {} : {}}
          onSave={(m: { disabled?: boolean; condition?: string }) => {
            if (ctx.bpDialog.value) ctx.setBpMeta(ctx.bpDialog.value.path, ctx.bpDialog.value.line, m);
          }}
        />

        <PromptDialog request={ctx.promptReq.value} onDone={() => (ctx.promptReq.value = null)} />
        <MoveDialog />
        <ConfirmDialog request={ctx.confirmReq.value} onDone={() => (ctx.confirmReq.value = null)} />
        <UrlImportDialog
          modelValue={ctx.urlDialog.value}
          {...{ "onUpdate:modelValue": (v: boolean) => (ctx.urlDialog.value = v) }}
          progress={ctx.uploadProgress.value}
          onImport={(url: string, extract: boolean, targetDir: string) => ctx.uploadUrl(url, extract, targetDir)}
        />
      </div>
    );
  },
});
