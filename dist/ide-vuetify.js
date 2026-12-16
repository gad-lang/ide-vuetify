var Mi = Object.defineProperty;
var ki = (e, t, n) => t in e ? Mi(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ve = (e, t, n) => ki(e, typeof t != "symbol" ? t + "" : t, n);
import { computed as P, ref as f, shallowRef as $e, reactive as Ce, watch as Y, onScopeDispose as Bi, defineComponent as H, createVNode as i, createTextVNode as x, Fragment as Se, inject as N, mergeProps as A, onMounted as ke, onBeforeUnmount as fe, h as ie, isVNode as ua, provide as We } from "vue";
import { DEFAULT_GIT_MESSAGES as ji, useWords as Di, useGitMessages as zi, ChangesPanel as Hi, GitPanel as Ei, useStoredSize as et, ResizeHandle as tt, createHttpGitApi as qt } from "@gad-lang/git-vuetify";
import { ChangesPanel as Lo, DiffBrowser as Yo, DiffMergeView as Fo, GIT_I18N_MESSAGES as Uo, GIT_I18N_NAMESPACE as Jo, GIT_MESSAGES_PT_BR as Xo, GitPanel as Qo, LANGUAGES as Oo, ResizeHandle as _o, createHttpGitApi as Ko, languageExtensions as qo, languageOf as $o, renamedTo as ed, statusColor as td, treePath as ad, unchangedContent as id, useStoredSize as ld } from "@gad-lang/git-vuetify";
import { StateField as ca, RangeSet as $t, StateEffect as Bt, Compartment as Xe, EditorState as bt } from "@codemirror/state";
import { gutter as Ni, EditorView as Me, GutterMarker as Wi, hoverTooltip as wi, Decoration as Re, keymap as Ri } from "@codemirror/view";
import { indentWithTab as Vi, defaultKeymap as Ti, undo as Li, redo as Yi } from "@codemirror/commands";
import { oneDark as ea } from "@codemirror/theme-one-dark";
import { StreamLanguage as Fi } from "@codemirror/language";
import { basicSetup as Ui } from "codemirror";
import { gad as Pt } from "@gad-lang/codemirror-gad";
import { json as Ji } from "@codemirror/lang-json";
import { html as Xi } from "@codemirror/lang-html";
import { css as Qi } from "@codemirror/lang-css";
import { javascript as Qe } from "@codemirror/lang-javascript";
import { markdown as Oi } from "@codemirror/lang-markdown";
import { yaml as _i } from "@codemirror/legacy-modes/mode/yaml";
import xe from "prismjs";
import { registerGad as Ki, registerGadTemplate as qi } from "@gad-lang/prism-gad";
import { VSelect as $i, VBtn as el, VTabs as tl, VTab as al, VTextField as il, VDialog as ll, VCard as nl, VCardTitle as ol, VCardText as dl, VCardActions as rl, VSpacer as sl, VDivider as ul, VMenu as cl, VList as Il, VListItem as gl, VListSubheader as ml, VIcon as pl, VSwitch as vl, VCheckbox as fl, VWindow as hl, VWindowItem as Cl, VCombobox as Sl, VProgressLinear as xl, VBtnToggle as yl } from "vuetify/components";
import { themeDark as bl, themeLight as Pl, DockviewVue as Gl } from "dockview-vue";
const jt = {
  preview: "Preview",
  settings: "Settings",
  expand: "Expand",
  restore: "Restore",
  repository: "Repository",
  workspaceRepository: "The workspace",
  explorer: "Explorer",
  editor: "Editor",
  structure: "Structure",
  output: "Output",
  callStack: "Call Stack",
  locals: "Locals",
  breakpoints: "Breakpoints",
  close: "Close",
  cancel: "Cancel",
  ok: "OK",
  format: "Format",
  reloadFromDisk: "Reload from disk",
  run: "Run",
  debug: "Debug",
  restart: "Restart",
  currentFile: "Current file",
  profiles: "Profiles",
  deleteProfile: "Delete profile",
  newProfile: "New profile…",
  continueRun: "Continue",
  stepOver: "Step Over",
  stepIn: "Step In",
  stepOut: "Step Out",
  noImagePreview: "No preview of images here.",
  selectOrCreate: "Select or create a file to begin.",
  noFile: "(no file)",
  decreaseFont: "Decrease font size",
  increaseFont: "Increase font size",
  newFile: "New file",
  newFolder: "New folder",
  uploadFiles: "Upload files",
  importFromUrl: "Import from URL",
  renameOpenFile: "Rename open file",
  moveOpenFile: "Move open file",
  dropMoveTitle: "Move?",
  fromDir: "From",
  toDir: "To",
  deleteOpenFile: "Delete open file",
  hideHidden: "Hide hidden files",
  showHidden: "Show hidden files",
  resetChanges: "Reset changes",
  noStructure: "No structure here.",
  noDeclarations: "No declarations.",
  noDocumentation: "No documentation.",
  goToLine: "Go to line",
  editCondition: "Edit condition",
  remove: "Remove",
  all: "All",
  noFileOpen: "No file open.",
  noBreakpoints: "No breakpoints.",
  evaluate: "Evaluate",
  inspectValue: "Inspect value",
  runToSeeOutput: "Run or debug to see output.",
  panels: "Panels",
  formatter: "Formatter",
  transpile: "Transpile",
  template: "Template",
  arrayItemNewLine: "Each array item on its own line",
  dictItemNewLine: "Each dict item on its own line",
  callParamsNewLine: "Each call argument on its own line",
  forceMultiline: "Force the full multi-line layout",
  maxColumns: "Max columns (blank uses the default)",
  keepBackup: "Keep .backup on format",
  move: "Move",
  uploadFile: "Upload file",
  uploadNFiles: "Upload %d files",
  destinationName: "Destination name",
  extractArchiveOf: "Extract archive (%s)",
  targetFolder: "Target folder",
  chooseFolder: "Choose folder",
  replaceExisting: "Replace existing",
  upload: "Upload",
  url: "URL",
  extractArchive: "Extract archive (ZIP / TAR / TAR.GZ)",
  importAction: "Import",
  newRunProfile: "New run profile",
  name: "Name",
  arguments: "Arguments",
  argumentsHint: "Press Enter after each argument (e.g. --count=5, a value, --flag)",
  gadxTagOutput: "GADX tag output",
  renderHtml: "Render (HTML)",
  create: "Create",
  condition: "Condition (Gad expression)",
  conditionHint: "Pause only when this is truthy, e.g. i > 10",
  disabled: "Disabled",
  fileNamePrompt: "File name (e.g. hello.gad)",
  folderName: "Folder name",
  deleteFile: "Delete file",
  deleteConfirm: "Delete %s?",
  rename: "Rename",
  newName: "New name",
  resetWorkspace: "Reset workspace",
  resetConfirm: "Discard all your changes and restore the samples?",
  replaceOne: '"%s" already exists — replace it',
  replaceMany: "%d files already exist — replace them"
}, Ia = {
  preview: "Visualizar",
  settings: "Configurações",
  expand: "Expandir",
  restore: "Restaurar",
  repository: "Repositório",
  workspaceRepository: "O espaço de trabalho",
  explorer: "Explorador",
  editor: "Editor",
  structure: "Estrutura",
  output: "Saída",
  callStack: "Pilha de chamadas",
  locals: "Variáveis locais",
  breakpoints: "Pontos de parada",
  close: "Fechar",
  cancel: "Cancelar",
  ok: "OK",
  format: "Formatar",
  reloadFromDisk: "Recarregar do disco",
  run: "Executar",
  debug: "Depurar",
  restart: "Reiniciar",
  currentFile: "Arquivo atual",
  profiles: "Perfis",
  deleteProfile: "Excluir perfil",
  newProfile: "Novo perfil…",
  continueRun: "Continuar",
  stepOver: "Passar por cima",
  stepIn: "Entrar",
  stepOut: "Sair",
  noImagePreview: "Sem visualização de imagens aqui.",
  selectOrCreate: "Selecione ou crie um arquivo para começar.",
  noFile: "(nenhum arquivo)",
  decreaseFont: "Diminuir a fonte",
  increaseFont: "Aumentar a fonte",
  newFile: "Novo arquivo",
  newFolder: "Nova pasta",
  uploadFiles: "Enviar arquivos",
  importFromUrl: "Importar de URL",
  renameOpenFile: "Renomear o arquivo aberto",
  moveOpenFile: "Mover o arquivo aberto",
  dropMoveTitle: "Mover?",
  fromDir: "De",
  toDir: "Para",
  deleteOpenFile: "Excluir o arquivo aberto",
  hideHidden: "Ocultar arquivos ocultos",
  showHidden: "Mostrar arquivos ocultos",
  resetChanges: "Desfazer as alterações",
  noStructure: "Nenhuma estrutura aqui.",
  noDeclarations: "Nenhuma declaração.",
  noDocumentation: "Nenhuma documentação.",
  goToLine: "Ir para a linha",
  editCondition: "Editar condição",
  remove: "Remover",
  all: "Todos",
  noFileOpen: "Nenhum arquivo aberto.",
  noBreakpoints: "Nenhum ponto de parada.",
  evaluate: "Avaliar",
  inspectValue: "Inspecionar o valor",
  runToSeeOutput: "Execute ou depure para ver a saída.",
  panels: "Painéis",
  formatter: "Formatador",
  transpile: "Transpilar",
  template: "Template",
  arrayItemNewLine: "Cada item de array numa linha",
  dictItemNewLine: "Cada item de dict numa linha",
  callParamsNewLine: "Cada argumento de chamada numa linha",
  forceMultiline: "Forçar o layout de várias linhas",
  maxColumns: "Máximo de colunas (vazio: o padrão)",
  keepBackup: "Manter .backup ao formatar",
  move: "Mover",
  uploadFile: "Enviar arquivo",
  uploadNFiles: "Enviar %d arquivos",
  destinationName: "Nome de destino",
  extractArchiveOf: "Extrair o arquivo compactado (%s)",
  targetFolder: "Pasta de destino",
  chooseFolder: "Escolher a pasta",
  replaceExisting: "Substituir o existente",
  upload: "Enviar",
  url: "URL",
  extractArchive: "Extrair o arquivo compactado (ZIP / TAR / TAR.GZ)",
  importAction: "Importar",
  newRunProfile: "Novo perfil de execução",
  name: "Nome",
  arguments: "Argumentos",
  argumentsHint: "Tecle Enter após cada argumento (ex.: --count=5, um valor, --flag)",
  gadxTagOutput: "Saída das tags GADX",
  renderHtml: "Renderizar (HTML)",
  create: "Criar",
  condition: "Condição (expressão Gad)",
  conditionHint: "Pausa só quando isto for verdadeiro, ex.: i > 10",
  disabled: "Desativado",
  fileNamePrompt: "Nome do arquivo (ex.: hello.gad)",
  folderName: "Nome da pasta",
  deleteFile: "Excluir arquivo",
  deleteConfirm: "Excluir %s?",
  rename: "Renomear",
  newName: "Novo nome",
  resetWorkspace: "Restaurar o espaço de trabalho",
  resetConfirm: "Descartar todas as suas alterações e restaurar os exemplos?",
  replaceOne: '"%s" já existe — substituí-lo',
  replaceMany: "%d arquivos já existem — substituí-los"
}, Q = { ...ji, ...jt }, Zl = "gadIde", zo = {
  en: { gadIde: jt },
  pt: { gadIde: Ia }
}, O = Symbol("gad-ide-messages");
function Al(e) {
  const t = Di(Zl, { en: jt, pt: Ia }, e), n = zi(e);
  return P(() => ({ ...n.value, ...t.value }));
}
const we = (e, ...t) => {
  let n = 0;
  return e.replace(/%[sd]/g, () => String(t[n++] ?? ""));
}, ga = Bt.define(), ma = Bt.define();
class Ml extends Wi {
  toDOM() {
    const t = document.createElement("span");
    return t.className = "cm-bp-dot", t.textContent = "●", t;
  }
}
const Mt = new Ml(), at = ca.define({
  create() {
    return $t.empty;
  },
  update(e, t) {
    e = e.map(t.changes);
    for (const n of t.effects)
      if (n.is(ma))
        e = n.value.on ? e.update({ add: [Mt.range(n.value.pos)] }) : e.update({ filter: (a) => a !== n.value.pos });
      else if (n.is(ga)) {
        const a = t.state.doc, o = [...new Set(n.value)].filter((l) => l >= 1 && l <= a.lines).sort((l, r) => l - r).map((l) => Mt.range(a.line(l).from));
        e = $t.of(o);
      }
    return e;
  }
});
function kl(e) {
  const t = [], n = e.state.field(at).iter();
  for (; n.value; )
    t.push(e.state.doc.lineAt(n.from).number), n.next();
  return t.sort((a, o) => a - o);
}
function Bl(e, t) {
  e.dispatch({ effects: ga.of(t) });
}
function jl(e, t) {
  let n = !1;
  return e.state.field(at).between(t, t, () => {
    n = !0;
  }), n;
}
function Dl(e, t) {
  const n = (a) => e(kl(a));
  return [
    at,
    Ni({
      class: "cm-breakpoint-gutter",
      markers: (a) => a.state.field(at),
      initialSpacer: () => Mt,
      domEventHandlers: {
        // A single click toggles the breakpoint: it adds one on an empty line and
        // removes it when the line already has one.
        mousedown(a, o) {
          return a.dispatch({ effects: ma.of({ pos: o.from, on: !jl(a, o.from) }) }), n(a), !0;
        },
        contextmenu(a, o, l) {
          return t ? (l.preventDefault(), t(a.state.doc.lineAt(o.from).number), !0) : !1;
        }
      }
    }),
    Me.baseTheme({
      ".cm-breakpoint-gutter": { width: "1.1em", cursor: "pointer" },
      ".cm-breakpoint-gutter .cm-bp-dot": { color: "#e5484d", paddingLeft: "2px" }
    })
  ];
}
const pa = Bt.define(), zl = Re.line({ class: "cm-debug-line" }), Hl = Re.mark({ class: "cm-debug-node" }), Oe = (e) => /[A-Za-z0-9_]/.test(e);
function va(e, t) {
  let n = Math.min(Math.max(t, 0), e.length);
  if (n >= e.length || !Oe(e[n]))
    if (n > 0 && Oe(e[n - 1])) n -= 1;
    else return null;
  let a = n, o = n;
  for (; a > 0 && Oe(e[a - 1]); ) a--;
  for (; o < e.length && Oe(e[o]); ) o++;
  return o <= a ? null : { start: a, end: o, word: e.slice(a, o) };
}
function El(e, t) {
  if (!t || t.line < 1 || t.line > e.lines) return Re.none;
  const n = e.line(t.line), a = [zl.range(n.from)], o = va(n.text, t.col - 1);
  return o && a.push(Hl.range(n.from + o.start, n.from + o.end)), Re.set(a, !0);
}
const Nl = ca.define({
  create() {
    return Re.none;
  },
  update(e, t) {
    e = e.map(t.changes);
    for (const n of t.effects) n.is(pa) && (e = El(t.state.doc, n.value));
    return e;
  },
  provide: (e) => Me.decorations.from(e)
});
function Wl(e, t) {
  return [
    Nl,
    wi((n, a) => {
      const o = n.state.doc.lineAt(a), l = va(o.text, a - o.from);
      if (!l) return null;
      const r = e().get(l.word);
      return r ? {
        pos: o.from + l.start,
        end: o.from + l.end,
        above: !0,
        create() {
          const c = document.createElement("div");
          c.className = "cm-locals-tooltip";
          const u = document.createElement("span");
          u.textContent = `${l.word}: ${r.type} = ${r.value}`;
          const s = document.createElement("button");
          return s.className = "cm-locals-tooltip-copy", s.title = "Copy value", s.textContent = "⎘", s.onclick = (m) => {
            var h;
            m.stopPropagation(), (h = navigator.clipboard) == null || h.writeText(r.value).catch(() => {
            });
          }, c.append(u, s), { dom: c };
        }
      } : null;
    }),
    Me.baseTheme({
      ".cm-debug-line": { backgroundColor: "rgba(255, 200, 0, 0.18)" },
      ".cm-debug-node": {
        backgroundColor: "rgba(255, 160, 0, 0.45)",
        outline: "1px solid rgba(255, 140, 0, 0.9)",
        borderRadius: "2px"
      },
      ".cm-locals-tooltip": {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "2px 6px",
        fontFamily: "ui-monospace, monospace",
        fontSize: "0.85em"
      },
      ".cm-locals-tooltip-copy, .cm-locals-tooltip-inspect": {
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "0 2px",
        fontSize: "1em",
        lineHeight: 1,
        opacity: "0.6",
        color: "inherit",
        "&:hover": { opacity: "1" }
      }
    })
  ];
}
function fa(e) {
  switch (e.slice(e.lastIndexOf(".") + 1).toLowerCase()) {
    case "gad":
      return "gad";
    case "gadt":
      return "gadt";
    case "gadx":
      return "gadx";
    case "json":
      return "json";
    case "yaml":
    case "yml":
      return "yaml";
    case "html":
    case "htm":
      return "html";
    case "css":
      return "css";
    case "scss":
      return "scss";
    case "js":
    case "mjs":
    case "cjs":
      return "javascript";
    case "ts":
    case "mts":
    case "cts":
      return "typescript";
    case "jsx":
      return "jsx";
    case "tsx":
      return "tsx";
    case "md":
    case "mdx":
    case "markdown":
      return "markdown";
    default:
      return "text";
  }
}
function ta(e, t, n) {
  switch (e) {
    case "gad":
      return Pt({ sourceType: "gad", diagnose: t });
    case "gadt":
      return Pt({ sourceType: "template", delimiters: { start: n == null ? void 0 : n.start, end: n == null ? void 0 : n.end }, preamble: n == null ? void 0 : n.preamble });
    case "gadx":
      return Pt({ sourceType: "gadx", diagnose: t });
    case "json":
      return Ji();
    case "yaml":
      return Fi.define(_i);
    case "html":
      return Xi();
    case "css":
    case "scss":
      return Qi();
    case "javascript":
      return Qe();
    case "typescript":
      return Qe({ typescript: !0 });
    case "jsx":
      return Qe({ jsx: !0 });
    case "tsx":
      return Qe({ jsx: !0, typescript: !0 });
    case "markdown":
      return Oi();
    default:
      return [];
  }
}
function aa(e) {
  return Me.theme({ "&": { fontSize: e + "px" } });
}
class wl {
  constructor(t) {
    ve(this, "view");
    ve(this, "langComp", new Xe());
    ve(this, "themeComp", new Xe());
    ve(this, "roComp", new Xe());
    ve(this, "fontComp", new Xe());
    ve(this, "opts");
    this.opts = t;
    const n = bt.create({
      doc: t.doc,
      extensions: [
        Ui,
        Ri.of([Vi, ...Ti]),
        this.langComp.of(t.customExtension ? t.customExtension() : ta(t.language, t.diagnose)),
        this.themeComp.of(t.dark ? ea : []),
        this.roComp.of(bt.readOnly.of(!!t.readonly)),
        this.fontComp.of(aa(t.fontSize ?? 13)),
        t.breakpoints === !1 ? [] : Dl(
          (a) => {
            var o;
            return (o = t.onBreakpointsChange) == null ? void 0 : o.call(t, a);
          },
          (a) => {
            var o;
            return (o = t.onBreakpointContext) == null ? void 0 : o.call(t, a);
          }
        ),
        Wl(() => {
          var a;
          return ((a = t.getLocals) == null ? void 0 : a.call(t)) ?? /* @__PURE__ */ new Map();
        }),
        Me.updateListener.of((a) => {
          var o;
          a.docChanged && ((o = t.onChange) == null || o.call(t, a.state.doc.toString()));
        })
      ]
    });
    this.view = new Me({ state: n, parent: t.parent });
  }
  getValue() {
    return this.view.state.doc.toString();
  }
  setValue(t) {
    this.view.dispatch({ changes: { from: 0, to: this.view.state.doc.length, insert: t } });
  }
  setLanguage(t, n, a) {
    this.opts.language = t, this.opts.customExtension = a, this.view.dispatch({
      effects: this.langComp.reconfigure(a ? a() : ta(t, n))
    });
  }
  setDark(t) {
    this.view.dispatch({ effects: this.themeComp.reconfigure(t ? ea : []) });
  }
  setFontSize(t) {
    this.view.dispatch({ effects: this.fontComp.reconfigure(aa(t)) });
  }
  setReadonly(t) {
    this.view.dispatch({ effects: this.roComp.reconfigure(bt.readOnly.of(t)) });
  }
  setBreakpoints(t) {
    Bl(this.view, t);
  }
  /** setDebugLine highlights the paused line (1-based), or clears it with 0. */
  setDebugLine(t, n = 1) {
    this.view.dispatch({ effects: pa.of(t >= 1 ? { line: t, col: n } : null) });
  }
  undo() {
    Li(this.view), this.view.focus();
  }
  redo() {
    Yi(this.view), this.view.focus();
  }
  /** gotoLine moves the cursor to a 1-based line and scrolls it into view. */
  gotoLine(t, n = 1) {
    const a = this.view.state.doc;
    if (t < 1 || t > a.lines) return;
    const o = a.line(t), l = Math.min(o.from + Math.max(0, n - 1), o.to);
    this.view.dispatch({ selection: { anchor: l }, scrollIntoView: !0 }), this.view.focus();
  }
  destroy() {
    this.view.destroy();
  }
}
Ki(xe);
qi(xe);
function it(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Ee(e) {
  let t = it(e);
  return t = t.replace(/`([^`]+)`/g, "<code>$1</code>"), t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>"), t = t.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>"), t;
}
function Rl(e) {
  const t = e.split(`
`);
  let n = "", a = [], o = [], l = [];
  const r = (m) => m.trim().replace(/^\|/, "").replace(new RegExp("(?<!\\\\)\\|$"), "").split(new RegExp("(?<!\\\\)\\|")).map((h) => h.trim().replace(/\\\|/g, "|")), c = () => {
    if (!l.length) return;
    const m = l;
    if (l = [], m.length < 2 || !/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(m[1])) {
      a.push(...m);
      return;
    }
    const h = (C, M) => "<tr>" + r(C).map((W) => `<${M}>${Ee(W)}</${M}>`).join("") + "</tr>";
    n += "<table><thead>" + h(m[0], "th") + "</thead><tbody>" + m.slice(2).map((C) => h(C, "td")).join("") + "</tbody></table>";
  }, u = () => {
    a.length && (n += "<p>" + Ee(a.join(" ")) + "</p>", a = []);
  }, s = () => {
    o.length && (n += "<ul>" + o.map((m) => "<li>" + Ee(m) + "</li>").join("") + "</ul>", o = []);
  };
  for (const m of t) {
    const h = m.trimEnd(), C = /^(#{1,6})\s+(.*)$/.exec(h), M = /^\s*[-*]\s+(.*)$/.exec(h), W = /^\s*>\s?(.*)$/.exec(h);
    if (/^\s*\|/.test(h)) {
      u(), s(), l.push(h);
      continue;
    }
    if (c(), h.trim() === "")
      u(), s();
    else if (C) {
      u(), s();
      const D = C[1].length;
      let Z = C[2], B = "";
      const E = /\s*\{data-src-pos="(\d+,\d+)"\}\s*$/.exec(Z);
      E && (B = ` data-src-pos="${E[1]}"`, Z = Z.slice(0, E.index)), n += `<h${D}${B}>${Ee(Z)}</h${D}>`;
    } else M ? (u(), o.push(M[1])) : o.length && /^\s+\S/.test(m) ? o[o.length - 1] += " " + h.trim() : W ? (u(), s(), n += "<blockquote>" + Ee(W[1]) + "</blockquote>") : (s(), a.push(h));
  }
  return c(), u(), s(), n;
}
function Dt(e) {
  const t = e.split("```");
  let n = "";
  for (let a = 0; a < t.length; a++)
    if (a % 2 === 1) {
      let o = t[a], l = "gad";
      const r = o.indexOf(`
`);
      if (r >= 0) {
        const C = o.slice(0, r).trim();
        /^[a-zA-Z][\w-]*$/.test(C) && (l = C.toLowerCase(), o = o.slice(r + 1));
      }
      o = o.replace(/\n$/, "");
      const c = xe.languages[l] || xe.languages.gad, u = o.split(`
`);
      let s = "", m = [];
      const h = () => {
        if (!m.length) return;
        const C = m.join(`
`);
        s += c ? xe.highlight(C, c, l) : it(C), s && !s.endsWith(`
`) && (s += `
`), m = [];
      };
      for (const C of u)
        C.startsWith(">>> ") ? (h(), s += `<span class="doc-result">${it(C)}</span>
`) : m.push(C);
      h(), s = s.replace(/\n$/, ""), n += `<pre class="doc-code language-${l}"><code>${s}</code></pre>`;
    } else
      n += Rl(t[a]);
  return n;
}
function ia(e) {
  return e.length ? e.map((t) => (t.kind === "root" ? "" : `<h4>${it(t.title || t.kind)}</h4>`) + Dt(t.content)).join(`
`) : '<p class="text-medium-emphasis">No documentation comments in this file.</p>';
}
const Vl = ["png", "jpg", "jpeg", "gif", "webp", "svg", "avif", "bmp", "ico"];
function ha(e) {
  const t = /\.([^./]+)$/.exec(e.toLowerCase());
  switch (t == null ? void 0 : t[1]) {
    case "html":
    case "htm":
      return "html";
    case "md":
    case "markdown":
      return "markdown";
    case "gad":
    case "gadt":
    case "gadx":
      return "gad";
    default:
      return t && Vl.includes(t[1]) ? "image" : "none";
  }
}
const Ne = (e) => ha(e) === "image", Tl = '<p class="text-medium-emphasis">No documentation for this kind of file.</p>';
function Ll(e, t) {
  switch (e) {
    case "html":
      return t;
    case "markdown":
      return Dt(t);
    case "image":
      return "";
    default:
      return Tl;
  }
}
function Ca(e) {
  return Array.from(e ?? []).map((t) => ({
    path: t.webkitRelativePath || t.name,
    file: t
  }));
}
async function Yl(e) {
  var a;
  const t = [];
  for (const o of Array.from(e.items)) {
    const l = (a = o.webkitGetAsEntry) == null ? void 0 : a.call(o);
    l && t.push(l);
  }
  if (!t.length) return Ca(e.files);
  const n = [];
  return await Promise.all(t.map((o) => Sa(o, "", n))), n;
}
async function Sa(e, t, n) {
  if (e.isFile) {
    n.push({ path: t + e.name, file: await Xl(e) });
    return;
  }
  const a = await Ol(e);
  await Promise.all(a.map((o) => Sa(o, t + e.name + "/", n)));
}
function Fl(e) {
  if (e.includes(0)) return !1;
  try {
    return new TextDecoder("utf-8", { fatal: !0 }).decode(e), !0;
  } catch {
    return !1;
  }
}
function Ul(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function xa(e, t) {
  return Fl(t) ? { path: e, content: new TextDecoder().decode(t) } : { path: e, content: "", bytes: Ul(t) };
}
async function la(e, t) {
  return xa(e, new Uint8Array(await t.arrayBuffer()));
}
async function Jl(e) {
  const t = new Uint8Array(await e.arrayBuffer());
  let n = "";
  for (let a = 0; a < t.length; a++) n += String.fromCharCode(t[a]);
  return btoa(n);
}
function Xl(e) {
  return new Promise((t, n) => e.file(t, n));
}
async function Ql(e, t) {
  const n = Number(e.headers.get("Content-Length") || 0);
  if (!e.body)
    return t(n ? 100 : -1), new Uint8Array(await e.arrayBuffer());
  const a = e.body.getReader(), o = [];
  let l = 0;
  for (t(n ? 0 : -1); ; ) {
    const { done: u, value: s } = await a.read();
    if (u) break;
    s && (o.push(s), l += s.length, n && t(Math.min(100, Math.round(l / n * 100))));
  }
  const r = new Uint8Array(l);
  let c = 0;
  for (const u of o)
    r.set(u, c), c += u.length;
  return t(100), r;
}
function Ol(e) {
  const t = e.createReader(), n = [];
  return new Promise((a, o) => {
    const l = () => t.readEntries((r) => {
      if (!r.length) return a(n);
      n.push(...r), l();
    }, o);
    l();
  });
}
const _l = [
  { extensions: ["gad"], icon: "mdi-language-go", language: "gad" },
  { extensions: ["gadt"], icon: "mdi-file-code-outline", language: "gadt" },
  { extensions: ["gadx"], icon: "mdi-xml", language: "gadx" },
  { extensions: ["json"], icon: "mdi-code-json", language: "json" },
  { extensions: ["yaml", "yml"], icon: "mdi-file-cog-outline", language: "yaml" },
  { extensions: ["html", "htm"], icon: "mdi-language-html5", language: "html" },
  { extensions: ["css"], icon: "mdi-language-css3", language: "css" },
  { extensions: ["scss"], icon: "mdi-sass", language: "scss" },
  { extensions: ["js", "mjs", "cjs"], icon: "mdi-language-javascript", language: "javascript" },
  { extensions: ["ts", "mts", "cts"], icon: "mdi-language-typescript", language: "typescript" },
  { extensions: ["jsx"], icon: "mdi-language-javascript", language: "jsx" },
  { extensions: ["tsx"], icon: "mdi-language-typescript", language: "tsx" },
  { extensions: ["md", "mdx", "markdown"], icon: "mdi-language-markdown-outline", language: "markdown" }
], Kl = "mdi-file-outline";
function ql(e) {
  const t = e.lastIndexOf("/"), n = t === -1 ? e : e.slice(t + 1), a = n.lastIndexOf(".");
  return a === -1 ? "" : n.slice(a + 1).toLowerCase();
}
class $l {
  constructor(t = []) {
    ve(this, "byExt", /* @__PURE__ */ new Map());
    for (const n of [..._l, ...t])
      for (const a of n.extensions) this.byExt.set(a.toLowerCase(), n);
  }
  handlerFor(t) {
    return this.byExt.get(ql(t));
  }
  iconFor(t) {
    var n;
    return ((n = this.handlerFor(t)) == null ? void 0 : n.icon) ?? Kl;
  }
  /** languageFor returns the built-in EditorLanguage for a path, or "text" when
   * the handler has none / a custom extension factory (see extensionFor). */
  languageFor(t) {
    var a;
    const n = (a = this.handlerFor(t)) == null ? void 0 : a.language;
    return typeof n == "string" ? n : "text";
  }
  /** extensionFor returns a custom CodeMirror Extension factory when the handler
   * provides one, else undefined (use languageFor instead). */
  extensionFor(t) {
    var a;
    const n = (a = this.handlerFor(t)) == null ? void 0 : a.language;
    return typeof n == "function" ? n : void 0;
  }
}
const q = Symbol("gad-ide-controller"), ya = Symbol("gad-ide-git-commit"), en = /* @__PURE__ */ new Set(["write", "mkfile", "mkdir", "del", "rename", "upload", "fetchUrl"]);
function tn(e, t) {
  return new Proxy(e, {
    get(n, a, o) {
      const l = Reflect.get(n, a, o);
      return typeof l != "function" || !en.has(String(a)) ? l : (...r) => {
        const c = l.apply(n, r);
        return Promise.resolve(c).then(t, t), c;
      };
    }
  });
}
function an(e, t, n, a = {}) {
  const o = f(0), l = tn(e, () => o.value++), r = a.onReset, c = () => {
    var d;
    return ((d = a.getWords) == null ? void 0 : d.call(a)) ?? Q;
  }, u = P(() => {
    var d;
    return ((d = a.getReadonly) == null ? void 0 : d.call(a)) ?? !1;
  }), s = (d) => P(() => {
    var I;
    return !u.value && (((I = t.actions) == null ? void 0 : I[d]) ?? !0);
  }), m = s("create"), h = s("edit"), C = s("rename"), M = s("move"), W = s("delete"), D = P(() => s("import").value && !!l.upload), Z = new $l(a.fileTypes), B = (d) => Z.iconFor(d), E = P(() => {
    const d = /* @__PURE__ */ new Set(), I = (S) => {
      for (const z of (S == null ? void 0 : S.children) ?? [])
        z.dir ? I(z) : d.add(z.path);
    };
    return I(p.value), d;
  });
  function w(d) {
    return E.value.has(d);
  }
  const p = $e(null), b = Ce(/* @__PURE__ */ new Set()), G = f([]), V = f(-1), R = P(() => {
    var d;
    return ((d = G.value[V.value]) == null ? void 0 : d.path) ?? "";
  }), F = P({
    get: () => {
      var d;
      return ((d = G.value[V.value]) == null ? void 0 : d.content) ?? "";
    },
    set: (d) => {
      const I = G.value[V.value];
      I && (I.content = d);
    }
  }), te = P(() => {
    const d = [], I = (S, z) => {
      for (const T of S.children ?? [])
        d.push({ node: T, depth: z }), T.dir && b.has(T.path) && I(T, z + 1);
    };
    return p.value && I(p.value, 0), d;
  }), le = f(!1);
  async function U() {
    p.value = await l.tree(le.value);
    const d = R.value.split("/");
    for (let I = 1; I < d.length; I++) b.add(d.slice(0, I).join("/"));
  }
  async function nt() {
    le.value = !le.value, await U();
  }
  async function ae(d) {
    const I = G.value.findIndex((z) => z.path === d);
    if (I >= 0) {
      V.value = I;
      return;
    }
    const S = Ne(d) ? "" : (await l.read(d)).content;
    G.value.push({ path: d, content: S, saved: S }), V.value = G.value.length - 1;
  }
  const ot = (d) => {
    const I = G.value.find((S) => S.path === d);
    return !!I && I.content !== I.saved;
  };
  function dt(d) {
    d >= 0 && d < G.value.length && (V.value = d);
  }
  function Be(d) {
    d < 0 || d >= G.value.length || (G.value.splice(d, 1), V.value >= G.value.length ? V.value = G.value.length - 1 : V.value > d && V.value--);
  }
  function ne(d) {
    b.has(d) ? b.delete(d) : b.add(d);
  }
  function Te(d) {
    return b.has(d);
  }
  const je = P(() => {
    var d;
    return ((d = a.getAutosave) == null ? void 0 : d.call(a)) ?? !1;
  });
  async function rt(d) {
    !h.value || d.content === d.saved || (await l.write(d.path, d.content), d.saved = d.content);
  }
  const st = () => Promise.all(G.value.map(rt));
  Y(F, (d) => {
    if (je.value !== !0 || !h.value) return;
    const I = G.value[V.value];
    I && (l.write(I.path, d), I.saved = d);
  });
  let ge = null;
  Y(
    je,
    (d) => {
      ge && (clearInterval(ge), ge = null), typeof d == "number" && d > 0 && (ge = setInterval(() => void st(), d));
    },
    { immediate: !0 }
  ), Bi(() => {
    ge && clearInterval(ge);
  });
  function g() {
    const d = R.value.lastIndexOf("/");
    return d === -1 ? "" : R.value.slice(0, d + 1);
  }
  function v(d) {
    for (const I of (d == null ? void 0 : d.children) ?? []) {
      if (!I.dir) return I.path;
      const S = v(I);
      if (S) return S;
    }
    return null;
  }
  const k = f(null), j = f(null);
  function J(d, I, S = "") {
    return new Promise((z) => k.value = { title: d, label: I, initial: S, resolve: z });
  }
  function _(d, I) {
    return new Promise((S) => j.value = { title: d, message: I, resolve: S });
  }
  async function ye() {
    const d = await J(c().newFile, c().fileNamePrompt, "untitled.gad");
    if (!d) return;
    const I = g() + d;
    await l.mkfile(I), await U(), await ae(I);
  }
  async function Le() {
    const d = await J(c().newFolder, c().folderName, "folder");
    d && (await l.mkdir(g() + d), await U());
  }
  async function De() {
    const d = R.value;
    if (!d || !await _(c().deleteFile, we(c().deleteConfirm, d))) return;
    await l.del(d);
    const I = G.value.findIndex((S) => S.path === d);
    I >= 0 && Be(I), await U();
  }
  async function Wa() {
    const d = R.value;
    if (!d) return;
    const I = d.lastIndexOf("/"), S = I === -1 ? "" : d.slice(0, I + 1), z = await J(c().rename, c().newName, d.slice(I + 1));
    !z || S + z === d || (await l.rename(d, S + z), ct(d, S + z), await U());
  }
  const ut = f(null);
  async function wa() {
    const d = R.value;
    if (!d) return;
    const I = await new Promise((z) => ut.value = { path: d, resolve: z });
    if (ut.value = null, I === null) return;
    const S = (I ? I.replace(/\/$/, "") + "/" : "") + d.slice(d.lastIndexOf("/") + 1);
    S !== d && (await l.rename(d, S), ct(d, S), await U());
  }
  function ct(d, I) {
    for (const S of G.value)
      S.path === d ? S.path = I : S.path.startsWith(d + "/") && (S.path = I + S.path.slice(d.length));
  }
  async function Ra(d, I) {
    const S = d.slice(d.lastIndexOf("/") + 1), z = d.includes("/") ? d.slice(0, d.lastIndexOf("/")) : "";
    if (!M.value || z === I || I === d || I.startsWith(d + "/")) return;
    const T = (Ge) => "/" + Ge;
    if (!await _(c().dropMoveTitle, `${S}
${c().fromDir}: ${T(z)}
${c().toDir}: ${T(I)}`)) return;
    const X = (I ? I + "/" : "") + S;
    await l.rename(d, X), ct(d, X), await U();
  }
  async function Va() {
    if (!r || !await _(c().resetWorkspace, c().resetConfirm)) return;
    await r(), G.value = [], V.value = -1, await U();
    const d = v(p.value);
    d && await ae(d);
  }
  const Ta = P(() => !!r);
  async function It(d, I) {
    if (!d.length) return;
    const S = (I ?? g().replace(/\/$/, "")).replace(/\/$/, ""), z = S ? S + "/" : "", T = d.map((X) => ({ ...X, path: z + X.path }));
    if (a.onUpload) await a.onUpload(T, S);
    else if (D.value)
      for (const X of T) X.archive || await l.upload([X]);
    else for (const X of T) !X.archive && !X.bytes && await l.write(X.path, X.content);
    await U();
    const ee = T.find((X) => !X.archive);
    ee && await ae(ee.path);
  }
  const La = f(!1), be = f(0);
  function Et(d) {
    const I = d.toLowerCase();
    if (I.endsWith(".zip")) return "zip";
    if (I.endsWith(".tar.gz") || I.endsWith(".tgz")) return "tar.gz";
    if (I.endsWith(".tar")) return "tar";
  }
  async function Ya(d, I, S = "") {
    if (be.value = 0, D.value && !a.onUpload) {
      be.value = -1;
      try {
        const z = decodeURIComponent(new URL(d, location.href).pathname.split("/").pop() || "download"), T = S.replace(/\/$/, ""), ee = (T ? T + "/" : "") + z;
        await l.fetchUrl(d, ee), await U(), await ae(ee);
      } finally {
        be.value = 0;
      }
      return;
    }
    try {
      const z = await fetch(d);
      if (!z.ok) throw new Error(`${d}: HTTP ${z.status}`);
      const T = await Ql(z, (Ge) => be.value = Ge), ee = decodeURIComponent(new URL(d, location.href).pathname.split("/").pop() || "download"), X = Et(ee);
      if (I && X) {
        let Ge = "";
        for (let yt = 0; yt < T.length; yt++) Ge += String.fromCharCode(T[yt]);
        await It([{ path: ee, content: "", archive: X, bytes: btoa(Ge) }], S);
      } else
        await It([xa(ee, T)], S);
    } finally {
      be.value = 0;
    }
  }
  const gt = (d) => {
    const I = fa(d);
    return I === "gadx" ? "gadx" : I === "gadt" ? "gadTemplate" : "gad";
  }, Fa = (d, I) => l.diagnose(d, I), oe = f(!1), Ye = f(null), Nt = () => ({ source: F.value, path: R.value, args: [] });
  async function Wt(d) {
    const I = d ?? Nt();
    oe.value = !0;
    try {
      Ye.value = await l.run({
        source: I.source,
        path: I.path,
        sourceType: gt(I.path),
        args: I.args,
        tagEncode: I.tagEncode || void 0
      });
    } finally {
      oe.value = !1;
    }
  }
  async function Ua() {
    oe.value = !0;
    try {
      const d = await l.format(F.value);
      d.ok ? F.value = d.source : Ye.value = { ok: !1, stdout: "", stderr: "", result: "", diagnostics: d.diagnostics };
    } finally {
      oe.value = !1;
    }
  }
  const mt = $e(null);
  function Ja(d) {
    mt.value = d;
  }
  async function Xa() {
    const d = G.value[V.value];
    !d || Ne(d.path) || !h.value || (await l.write(d.path, d.content), d.saved = d.content);
  }
  async function wt(d) {
    const I = G.value.find((z) => z.path === d);
    if (!I || I.content !== I.saved || Ne(d)) return;
    const S = (await l.read(d)).content;
    I.content === I.saved && (I.content = S, I.saved = S);
  }
  async function Qa() {
    await U(), await Promise.all(G.value.map((d) => wt(d.path).catch(() => {
    }))), o.value++;
  }
  async function Oa() {
    const d = G.value[V.value];
    if (!d) return;
    if (Ne(d.path)) {
      vt.value++;
      return;
    }
    const I = (await l.read(d.path)).content;
    d.content = I, d.saved = I;
  }
  const ze = f(a.initialFontSize ?? 13);
  function pt(d) {
    var I;
    ze.value = Math.max(8, Math.min(32, Math.round(d))), (I = a.onFontSize) == null || I.call(a, ze.value);
  }
  const _a = () => pt(ze.value + 1), Ka = () => pt(ze.value - 1);
  function qa() {
    var d;
    (d = mt.value) == null || d.undo();
  }
  function $a() {
    var d;
    (d = mt.value) == null || d.redo();
  }
  const Rt = f(""), ei = P(() => Ne(R.value)), vt = f(0), ti = (d) => l.rawUrl ? l.rawUrl(d) + (vt.value ? "&v=" + vt.value : "") : "", Vt = f("none");
  let Tt = 0;
  async function Lt() {
    const d = ++Tt, I = ha(R.value);
    let S;
    if (I === "gad" && F.value.trim()) {
      const z = await l.doc(F.value);
      S = ia(z);
    } else I === "gad" ? S = ia([]) : S = Ll(I, F.value);
    d === Tt && (Vt.value = I, Rt.value = S);
  }
  const me = f(null), pe = f(null), ft = f(""), ht = Ce({}), Pe = Ce({});
  function he(d) {
    return d && ht[d] || [];
  }
  function Yt(d) {
    return d && Pe[d] || {};
  }
  function ai() {
    const d = {};
    for (const [I, S] of Object.entries(ht)) S.length && (d[I] = S);
    return d;
  }
  function Fe(d, I) {
    const S = [...new Set(I)].sort((T, ee) => T - ee);
    ht[d] = S;
    const z = Pe[d];
    if (z)
      for (const T of Object.keys(z)) S.includes(Number(T)) || delete z[Number(T)];
  }
  function ii(d, I, S) {
    Pe[d] || (Pe[d] = {}), Pe[d][I] = { ...Pe[d][I] || {}, ...S }, he(d).includes(I) || Fe(d, [...he(d), I]);
  }
  function li(d, I) {
    Fe(d, he(d).filter((S) => S !== I));
  }
  function ni(d) {
    const I = Yt(d);
    return he(d).map((S) => {
      var z, T;
      return { line: S, disabled: (z = I[S]) == null ? void 0 : z.disabled, condition: (T = I[S]) == null ? void 0 : T.condition };
    });
  }
  const oi = P({
    get: () => he(R.value),
    set: (d) => Fe(R.value, d)
  }), Ct = f({ line: 0, seq: 0 });
  function Ft(d) {
    Ct.value = { line: d, seq: Ct.value.seq + 1 };
  }
  async function di(d, I) {
    d && d !== R.value && await ae(d), Ft(I);
  }
  const Ut = f(null);
  function ri(d, I) {
    Ut.value = { path: d, line: I };
  }
  const si = P(() => {
    var d;
    return ((d = pe.value) == null ? void 0 : d.state) === "stopped" ? pe.value.line ?? 0 : 0;
  }), ui = P(() => {
    var d;
    return ((d = pe.value) == null ? void 0 : d.column) ?? 1;
  }), ci = P(() => {
    var d;
    return ((d = pe.value) == null ? void 0 : d.state) === "stopped";
  }), Ii = P(() => {
    var I;
    const d = /* @__PURE__ */ new Map();
    for (const S of ((I = pe.value) == null ? void 0 : I.locals) ?? []) d.set(S.name, S);
    return d;
  }), gi = () => Ii.value;
  function Jt(d) {
    pe.value = d, d.output && (ft.value += d.output), d.state === "terminated" || d.state === "error" ? me.value = null : d.session && (me.value = d.session);
  }
  async function Xt(d) {
    const I = d ?? Nt();
    oe.value = !0, ft.value = "", pe.value = null, Ye.value = null;
    try {
      Jt(
        await l.dbgStart({
          source: I.source,
          path: I.path,
          sourceType: gt(I.path),
          args: I.args,
          breakpoints: he(I.path),
          breakpointSpecs: ni(I.path),
          stopOnEntry: !1
        })
      );
    } finally {
      oe.value = !1;
    }
  }
  async function mi(d) {
    if (me.value) {
      oe.value = !0;
      try {
        Jt(await l.dbgCmd(me.value, d));
      } finally {
        oe.value = !1;
      }
    }
  }
  const St = f(""), Qt = f("");
  async function pi() {
    if (!me.value || !St.value.trim()) return;
    const d = await l.dbgEval(me.value, St.value, !0);
    Qt.value = d.ok ? d.value ?? "" : "error: " + (d.error ?? "");
  }
  const vi = async (d) => {
    const I = await l.inspect({
      expr: d,
      session: me.value ?? void 0,
      source: F.value,
      path: R.value,
      sourceType: Ot.value
    });
    return I.ok ? I.inspect ?? null : null;
  }, Ot = P(() => gt(R.value)), Ue = P(() => {
    var d;
    return ((d = a.getRunProfiles) == null ? void 0 : d.call(a)) ?? [];
  }), Je = P(() => {
    var d;
    return ((d = a.getRunMode) == null ? void 0 : d.call(a)) ?? "debug";
  }), He = f(null), fi = f(!1), xt = P(() => Ue.value.find((d) => d.name === He.value) ?? null), hi = P(() => {
    var d;
    return ((d = xt.value) == null ? void 0 : d.name) ?? c().currentFile;
  }), Ci = P(() => Je.value === "run" || Je.value === "debug"), Si = P(() => Je.value === "debug");
  async function _t() {
    const d = xt.value;
    return d ? { source: d.path === R.value ? F.value : (await l.read(d.path)).content, path: d.path, args: d.args, tagEncode: d.tagEncode } : { source: F.value, path: R.value, args: [] };
  }
  async function xi() {
    await Wt(await _t());
  }
  async function yi() {
    await Xt(await _t());
  }
  function bi(d) {
    var I;
    (I = a.emitRunProfiles) == null || I.call(a, [...Ue.value.filter((S) => S.name !== d.name), d]), He.value = d.name;
  }
  function Pi(d) {
    var I;
    (I = a.emitRunProfiles) == null || I.call(a, Ue.value.filter((S) => S.name !== d)), He.value === d && (He.value = null);
  }
  const Kt = f(0);
  function Gi() {
    Lt(), Kt.value++;
  }
  const Zi = f(!1);
  async function Ai() {
    await U();
    const d = t.openFile || v(p.value);
    d && await ae(d);
  }
  return {
    api: l,
    dark: n,
    writes: o,
    refreshFile: wt,
    filesChanged: Qa,
    workspace: t,
    // tree
    tree: p,
    rows: te,
    openPath: R,
    source: F,
    isExpanded: Te,
    toggleDir: ne,
    openFile: ae,
    tabs: G,
    active: V,
    activateTab: dt,
    closeTab: Be,
    isDirty: ot,
    autosave: je,
    tabNameMax: P(() => {
      var d;
      return ((d = a.getTabNameMax) == null ? void 0 : d.call(a)) ?? 25;
    }),
    showHidden: le,
    toggleHidden: nt,
    newFile: ye,
    newDir: Le,
    removeOpen: De,
    reset: Va,
    canReset: Ta,
    upload: It,
    uploadUrl: Ya,
    urlDialog: La,
    uploadProgress: be,
    pathExists: w,
    archiveKind: Et,
    readonly: u,
    fileTypes: Z,
    iconFor: B,
    canUpload: P(() => (!!a.onUpload || D.value) && !u.value),
    canCreate: m,
    canRename: C,
    canMove: M,
    canDelete: W,
    renameOpen: Wa,
    moveOpen: wa,
    moveReq: ut,
    dropMove: Ra,
    // an archive is extracted only by a host's onUpload
    canExtract: P(() => !!a.onUpload),
    canEdit: h,
    promptReq: k,
    confirmReq: j,
    diagnose: Fa,
    // run/format/doc
    busy: oe,
    runRes: Ye,
    run: Wt,
    format: Ua,
    docHtml: Rt,
    docKind: Vt,
    refreshDoc: Lt,
    isImage: ei,
    imageUrl: ti,
    // editor actions
    registerEditor: Ja,
    save: Xa,
    reload: Oa,
    undo: qa,
    redo: $a,
    fontSize: ze,
    incFont: _a,
    decFont: Ka,
    setFontSize: pt,
    // run/debug profiles + gating
    runProfiles: Ue,
    runMode: Je,
    activeProfile: He,
    profileDialog: fi,
    activeProfileObj: xt,
    runLabel: hi,
    canRun: Ci,
    canDebug: Si,
    runActive: xi,
    debugActive: yi,
    addProfile: bi,
    deleteProfile: Pi,
    docRequest: Kt,
    requestDocs: Gi,
    settingsOpen: Zi,
    // debug
    session: me,
    snap: pe,
    dbgOutput: ft,
    breakpoints: oi,
    debugLine: si,
    debugColumn: ui,
    stopped: ci,
    getLocals: gi,
    debugStart: Xt,
    debugCmd: mi,
    evalExpr: St,
    evalOut: Qt,
    doEval: pi,
    inspectFn: vi,
    dialect: Ot,
    // breakpoints
    bpFor: he,
    bpMetaFor: Yt,
    allBreakpoints: ai,
    setFileBreakpoints: Fe,
    setBpMeta: ii,
    removeBreakpoint: li,
    gotoTarget: Ct,
    goto: Ft,
    gotoFileLine: di,
    bpDialog: Ut,
    openBpCondition: ri,
    init: Ai
  };
}
const y = el, Ve = $i, ba = yl, de = nl, re = rl, se = dl, ue = ol, Ze = fl, ln = Sl, ce = ll, na = ul, $ = pl, Pa = Il, qe = gl, nn = ml, Ga = cl, on = xl, Ie = sl, Za = vl, Ae = al, Aa = tl, K = il, dn = hl, _e = Cl, Ma = /* @__PURE__ */ H({
  name: "DirRow",
  props: {
    node: {
      type: Object,
      required: !0
    },
    selected: {
      type: String,
      required: !0
    },
    depth: {
      type: Number,
      default: 0
    },
    onSelect: {
      type: Function,
      required: !0
    }
  },
  setup(e) {
    return () => {
      const t = (e.node.children ?? []).filter((n) => n.dir);
      return i(Se, null, [i("div", {
        class: ["dirtree-row", {
          "dirtree-row--active": e.selected === e.node.path
        }],
        style: {
          paddingLeft: 6 + e.depth * 14 + "px"
        },
        onClick: () => e.onSelect(e.node.path)
      }, [i($, {
        size: "14",
        class: "mr-1"
      }, {
        default: () => [x("mdi-folder-outline")]
      }), i("span", {
        class: "pnl-ellipsis"
      }, [e.node.name])]), t.map((n) => i(Ma, {
        key: n.path,
        node: n,
        selected: e.selected,
        depth: e.depth + 1,
        onSelect: e.onSelect
      }, null))]);
    };
  }
}), zt = /* @__PURE__ */ H({
  name: "DirTree",
  props: {
    root: {
      type: Object,
      default: null
    },
    selected: {
      type: String,
      default: ""
    },
    onSelect: {
      type: Function,
      required: !0
    }
  },
  setup(e) {
    return () => {
      var t;
      return i("div", {
        class: "dirtree"
      }, [i("div", {
        class: ["dirtree-row", {
          "dirtree-row--active": e.selected === ""
        }],
        onClick: () => e.onSelect("")
      }, [i($, {
        size: "14",
        class: "mr-1"
      }, {
        default: () => [x("mdi-folder-home-outline")]
      }), i("span", null, [x("/ (root)")])]), (((t = e.root) == null ? void 0 : t.children) ?? []).filter((n) => n.dir).map((n) => i(Ma, {
        key: n.path,
        node: n,
        selected: e.selected,
        depth: 1,
        onSelect: e.onSelect
      }, null))]);
    };
  }
}), rn = (e) => e.slice(e.lastIndexOf("/") + 1), oa = (e, t) => e ? e + "/" + t : t, sn = /* @__PURE__ */ H({
  name: "UploadReviewDialog",
  props: {
    modelValue: {
      type: Boolean,
      required: !0
    },
    raw: {
      type: Array,
      default: () => []
    },
    initialDir: {
      type: String,
      default: ""
    }
  },
  emits: {
    "update:modelValue": (e) => !0,
    confirm: (e, t) => !0
  },
  setup(e, {
    emit: t
  }) {
    const n = N(q), a = N(O, P(() => Q)), o = f(""), l = f(""), r = f(!0), c = f(!1), u = f(!1), s = f(!1), m = P(() => e.raw.length === 1), h = P(() => m.value ? n.archiveKind(l.value) : void 0);
    Y(() => e.modelValue, (Z) => {
      Z && (o.value = e.initialDir, l.value = m.value ? rn(e.raw[0].path) : "", r.value = !0, c.value = !1, u.value = !1);
    });
    const C = P(() => m.value ? h.value && r.value ? [] : [oa(o.value, l.value)] : e.raw.map((Z) => oa(o.value, Z.path))), M = P(() => C.value.filter((Z) => n.pathExists(Z))), W = P(() => M.value.length > 0 && !c.value);
    async function D() {
      s.value = !0;
      try {
        let Z;
        m.value && h.value && r.value ? Z = [{
          path: l.value,
          content: "",
          archive: h.value,
          bytes: await Jl(e.raw[0].file)
        }] : m.value ? Z = [await la(l.value, e.raw[0].file)] : Z = await Promise.all(e.raw.map((B) => la(B.path, B.file))), t("confirm", Z, o.value), t("update:modelValue", !1);
      } finally {
        s.value = !1;
      }
    }
    return () => i(ce, A({
      modelValue: e.modelValue
    }, {
      "onUpdate:modelValue": (Z) => t("update:modelValue", Z)
    }, {
      maxWidth: "520"
    }), {
      default: () => [i(de, null, {
        default: () => [i(ue, null, {
          default: () => [m.value ? a.value.uploadFile : we(a.value.uploadNFiles, e.raw.length)]
        }), i(se, null, {
          default: () => [m.value ? i(K, A({
            modelValue: l.value
          }, {
            "onUpdate:modelValue": (Z) => l.value = Z
          }, {
            label: a.value.destinationName,
            density: "compact",
            variant: "outlined",
            hideDetails: !0,
            class: "mb-2"
          }), null) : i("div", {
            class: "text-caption mb-2"
          }, [e.raw.slice(0, 6).map((Z) => i("div", {
            class: "pnl-ellipsis",
            key: Z.path
          }, [Z.path])), e.raw.length > 6 && i("div", {
            class: "text-medium-emphasis"
          }, [x("…and "), e.raw.length - 6, x(" more")])]), m.value && h.value && i(Za, A({
            modelValue: r.value
          }, {
            "onUpdate:modelValue": (Z) => r.value = !!Z
          }, {
            label: we(a.value.extractArchiveOf, h.value.toUpperCase()),
            density: "compact",
            hideDetails: !0,
            color: "primary",
            class: "mb-1"
          }), null), i("div", {
            class: "d-flex align-center",
            style: {
              gap: "4px"
            }
          }, [i(K, {
            modelValue: o.value || "/ (root)",
            label: a.value.targetFolder,
            density: "compact",
            variant: "outlined",
            readonly: !0,
            hideDetails: !0,
            onClick: () => u.value = !u.value
          }, null), i(y, {
            size: "small",
            variant: "text",
            icon: "mdi-folder-search-outline",
            title: a.value.chooseFolder,
            onClick: () => u.value = !u.value
          }, null)]), u.value && i("div", {
            class: "dirtree-box mt-1"
          }, [i(zt, {
            root: n.tree.value,
            selected: o.value,
            onSelect: (Z) => {
              o.value = Z, u.value = !1;
            }
          }, null)]), M.value.length > 0 && i(Ze, A({
            modelValue: c.value
          }, {
            "onUpdate:modelValue": (Z) => c.value = !!Z
          }, {
            label: M.value.length === 1 ? we(a.value.replaceOne, M.value[0]) : we(a.value.replaceMany, M.value.length),
            density: "compact",
            hideDetails: !0,
            color: "error",
            class: "mt-2"
          }), null)]
        }), i(re, null, {
          default: () => [i(Ie, null, null), i(y, {
            onClick: () => t("update:modelValue", !1)
          }, {
            default: () => [a.value.cancel]
          }), i(y, {
            color: "primary",
            loading: s.value,
            disabled: W.value || m.value && !l.value.trim(),
            onClick: D
          }, {
            default: () => [a.value.upload]
          })]
        })]
      })]
    });
  }
}), un = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBzaGFwZS1yZW5kZXJpbmc9ImNyaXNwRWRnZXMiPgogICAgPGRlZnM+CiAgICAgICAgPHN0eWxlPgogICAgICAgICAgICAuYmFzZS1kYXJrICB7IGZpbGw6ICMwRDFCMkE7IH0gLyogQ29udG9ybm9zIGdyb3Nzb3MgcGFyYSBnYXJhbnRpciBjb250cmFzdGUgKi8KICAgICAgICAgICAgLmZ1ci1vcmFuZ2UgeyBmaWxsOiAjRDk3NzA2OyB9IC8qIFBlbGUgcHJpbmNpcGFsIGRhIGdhemVsYSAqLwogICAgICAgICAgICAuZnVyLWxpZ2h0ICB7IGZpbGw6ICNGRUYzQzc7IH0gLyogRmFpeGEgY2VudHJhbCBlIG9yZWxoYXMgKi8KICAgICAgICAgICAgLmhvcm4tc2lsdmVyeyBmaWxsOiAjQkRDM0M3OyB9IC8qIENoaWZyZXMgY2xhcm9zIGUgdmlzw612ZWlzICovCiAgICAgICAgICAgIC5leWUtd2hpdGUgIHsgZmlsbDogI0ZGRkZGRjsgfSAvKiBPbGhvcyBncmFuZGVzIGVzdGlsbyBHbyAqLwogICAgICAgIDwvc3R5bGU+CiAgICA8L2RlZnM+CgogICAgPCEtLSBDSElGUkVTICh0b3BvLCB5PTApIC0tPgogICAgPHJlY3QgeD0iNSIgeT0iMCIgd2lkdGg9IjIiIGhlaWdodD0iNCIgY2xhc3M9ImJhc2UtZGFyayIgLz4KICAgIDxyZWN0IHg9IjUiIHk9IjEiIHdpZHRoPSIxIiBoZWlnaHQ9IjMiIGNsYXNzPSJob3JuLXNpbHZlciIgLz4KCiAgICA8cmVjdCB4PSI5IiB5PSIwIiB3aWR0aD0iMiIgaGVpZ2h0PSI0IiBjbGFzcz0iYmFzZS1kYXJrIiAvPgogICAgPHJlY3QgeD0iMTAiIHk9IjEiIHdpZHRoPSIxIiBoZWlnaHQ9IjMiIGNsYXNzPSJob3JuLXNpbHZlciIgLz4KCiAgICA8IS0tIE9SRUxIQVMgTEFURVJBSVMgLS0+CiAgICA8cmVjdCB4PSIxIiB5PSI1IiB3aWR0aD0iMyIgaGVpZ2h0PSIyIiBjbGFzcz0iYmFzZS1kYXJrIiAvPgogICAgPHJlY3QgeD0iMiIgeT0iNSIgd2lkdGg9IjIiIGhlaWdodD0iMSIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CgogICAgPHJlY3QgeD0iMTIiIHk9IjUiIHdpZHRoPSIzIiBoZWlnaHQ9IjIiIGNsYXNzPSJiYXNlLWRhcmsiIC8+CiAgICA8cmVjdCB4PSIxMiIgeT0iNSIgd2lkdGg9IjIiIGhlaWdodD0iMSIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CgogICAgPCEtLSBDQUJFw4dBIEFGVU5JTEFEQSBQQVJBIEJBSVhPIChmb2NpbmhvIGRlIGdhemVsYSwgeT00IC0+IDE2KSAtLT4KICAgIDxyZWN0IHg9IjMiIHk9IjQiIHdpZHRoPSIxMCIgaGVpZ2h0PSI3IiBjbGFzcz0iYmFzZS1kYXJrIiAvPiAgPCEtLSB0b3BvIGxhcmdvIChvbGhvcykgLS0+CiAgICA8cmVjdCB4PSI0IiB5PSIxMSIgd2lkdGg9IjgiIGhlaWdodD0iMiIgY2xhc3M9ImJhc2UtZGFyayIgLz4gIDwhLS0gYWZ1bmlsYSAxIC0tPgogICAgPHJlY3QgeD0iNSIgeT0iMTMiIHdpZHRoPSI2IiBoZWlnaHQ9IjMiIGNsYXNzPSJiYXNlLWRhcmsiIC8+ICA8IS0tIGZvY2luaG8gLS0+CgogICAgPHJlY3QgeD0iNCIgeT0iNSIgd2lkdGg9IjgiIGhlaWdodD0iNiIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CiAgICA8cmVjdCB4PSI1IiB5PSIxMSIgd2lkdGg9IjYiIGhlaWdodD0iMiIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CiAgICA8cmVjdCB4PSI2IiB5PSIxMyIgd2lkdGg9IjQiIGhlaWdodD0iMiIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CgogICAgPCEtLSBMSVNUUkEgRkFDSUFMIENFTlRSQUwgLS0+CiAgICA8cmVjdCB4PSI3IiB5PSI1IiB3aWR0aD0iMiIgaGVpZ2h0PSIxMCIgY2xhc3M9ImZ1ci1saWdodCIgLz4KICAgIDxyZWN0IHg9IjciIHk9IjE0IiB3aWR0aD0iMiIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFzZS1kYXJrIiAvPiA8IS0tIE5hcml6IC0tPgoKICAgIDwhLS0gT0xIT1MgR0lHQU5URVMgKEVzdGlsbyBNYXNjb3RlIGRvIEdvKSAtLT4KICAgIDwhLS0gT2xobyBFc3F1ZXJkbyAtLT4KICAgIDxyZWN0IHg9IjQiIHk9IjYiIHdpZHRoPSIzIiBoZWlnaHQ9IjMiIGNsYXNzPSJiYXNlLWRhcmsiIC8+CiAgICA8cmVjdCB4PSI0IiB5PSI2IiB3aWR0aD0iMiIgaGVpZ2h0PSIyIiBjbGFzcz0iZXllLXdoaXRlIiAvPgogICAgPHJlY3QgeD0iNSIgeT0iNyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhc2UtZGFyayIgLz4gPCEtLSBQdXBpbGEgLS0+CgogICAgPCEtLSBPbGhvIERpcmVpdG8gLS0+CiAgICA8cmVjdCB4PSI5IiB5PSI2IiB3aWR0aD0iMyIgaGVpZ2h0PSIzIiBjbGFzcz0iYmFzZS1kYXJrIiAvPgogICAgPHJlY3QgeD0iMTAiIHk9IjYiIHdpZHRoPSIyIiBoZWlnaHQ9IjIiIGNsYXNzPSJleWUtd2hpdGUiIC8+CiAgICA8cmVjdCB4PSIxMCIgeT0iNyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhc2UtZGFyayIgLz4gPCEtLSBQdXBpbGEgLS0+Cjwvc3ZnPgo=", cn = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBzaGFwZS1yZW5kZXJpbmc9ImNyaXNwRWRnZXMiPgogICAgPGRlZnM+CiAgICAgICAgPHN0eWxlPgogICAgICAgICAgICAuYmFzZS1kYXJrICB7IGZpbGw6ICMwRDFCMkE7IH0gLyogQ29udG9ybm9zIGdyb3Nzb3MgcGFyYSBnYXJhbnRpciBjb250cmFzdGUgKi8KICAgICAgICAgICAgLmZ1ci1vcmFuZ2UgeyBmaWxsOiAjMDZCNkQ0OyB9IC8qIFBlbGUgcHJpbmNpcGFsIGRhIGdhemVsYSAqLwogICAgICAgICAgICAuZnVyLWxpZ2h0ICB7IGZpbGw6ICNFMEY3RkE7IH0gLyogRmFpeGEgY2VudHJhbCBlIG9yZWxoYXMgKi8KICAgICAgICAgICAgLmhvcm4tc2lsdmVyeyBmaWxsOiAjQkRDM0M3OyB9IC8qIENoaWZyZXMgY2xhcm9zIGUgdmlzw612ZWlzICovCiAgICAgICAgICAgIC5leWUtd2hpdGUgIHsgZmlsbDogI0ZGRkZGRjsgfSAvKiBPbGhvcyBncmFuZGVzIGVzdGlsbyBHbyAqLwogICAgICAgICAgICAuYmFkZ2UtcmVkICAgeyBmaWxsOiAjRTUzOTM1OyB9IC8qIEdBRFQvR0FEWCBiYWRnZSBnbHlwaCAqLwogICAgICAgICAgICAuYmFkZ2Utd2hpdGUgeyBmaWxsOiAjRkZGRkZGOyB9IC8qIEdBRFQvR0FEWCBiYWRnZSBvdXRsaW5lL2dhcCAqLwogICAgICAgIDwvc3R5bGU+CiAgICA8L2RlZnM+CgogICAgPCEtLSBDSElGUkVTICh0b3BvLCB5PTApIC0tPgogICAgPHJlY3QgeD0iNSIgeT0iMCIgd2lkdGg9IjIiIGhlaWdodD0iNCIgY2xhc3M9ImJhc2UtZGFyayIgLz4KICAgIDxyZWN0IHg9IjUiIHk9IjEiIHdpZHRoPSIxIiBoZWlnaHQ9IjMiIGNsYXNzPSJob3JuLXNpbHZlciIgLz4KCiAgICA8cmVjdCB4PSI5IiB5PSIwIiB3aWR0aD0iMiIgaGVpZ2h0PSI0IiBjbGFzcz0iYmFzZS1kYXJrIiAvPgogICAgPHJlY3QgeD0iMTAiIHk9IjEiIHdpZHRoPSIxIiBoZWlnaHQ9IjMiIGNsYXNzPSJob3JuLXNpbHZlciIgLz4KCiAgICA8IS0tIE9SRUxIQVMgTEFURVJBSVMgLS0+CiAgICA8cmVjdCB4PSIxIiB5PSI1IiB3aWR0aD0iMyIgaGVpZ2h0PSIyIiBjbGFzcz0iYmFzZS1kYXJrIiAvPgogICAgPHJlY3QgeD0iMiIgeT0iNSIgd2lkdGg9IjIiIGhlaWdodD0iMSIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CgogICAgPHJlY3QgeD0iMTIiIHk9IjUiIHdpZHRoPSIzIiBoZWlnaHQ9IjIiIGNsYXNzPSJiYXNlLWRhcmsiIC8+CiAgICA8cmVjdCB4PSIxMiIgeT0iNSIgd2lkdGg9IjIiIGhlaWdodD0iMSIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CgogICAgPCEtLSBDQUJFw4dBIEFGVU5JTEFEQSBQQVJBIEJBSVhPIChmb2NpbmhvIGRlIGdhemVsYSwgeT00IC0+IDE2KSAtLT4KICAgIDxyZWN0IHg9IjMiIHk9IjQiIHdpZHRoPSIxMCIgaGVpZ2h0PSI3IiBjbGFzcz0iYmFzZS1kYXJrIiAvPiAgPCEtLSB0b3BvIGxhcmdvIChvbGhvcykgLS0+CiAgICA8cmVjdCB4PSI0IiB5PSIxMSIgd2lkdGg9IjgiIGhlaWdodD0iMiIgY2xhc3M9ImJhc2UtZGFyayIgLz4gIDwhLS0gYWZ1bmlsYSAxIC0tPgogICAgPHJlY3QgeD0iNSIgeT0iMTMiIHdpZHRoPSI2IiBoZWlnaHQ9IjMiIGNsYXNzPSJiYXNlLWRhcmsiIC8+ICA8IS0tIGZvY2luaG8gLS0+CgogICAgPHJlY3QgeD0iNCIgeT0iNSIgd2lkdGg9IjgiIGhlaWdodD0iNiIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CiAgICA8cmVjdCB4PSI1IiB5PSIxMSIgd2lkdGg9IjYiIGhlaWdodD0iMiIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CiAgICA8cmVjdCB4PSI2IiB5PSIxMyIgd2lkdGg9IjQiIGhlaWdodD0iMiIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CgogICAgPCEtLSBMSVNUUkEgRkFDSUFMIENFTlRSQUwgLS0+CiAgICA8cmVjdCB4PSI3IiB5PSI1IiB3aWR0aD0iMiIgaGVpZ2h0PSIxMCIgY2xhc3M9ImZ1ci1saWdodCIgLz4KICAgIDxyZWN0IHg9IjciIHk9IjE0IiB3aWR0aD0iMiIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFzZS1kYXJrIiAvPiA8IS0tIE5hcml6IC0tPgoKICAgIDwhLS0gT0xIT1MgR0lHQU5URVMgKEVzdGlsbyBNYXNjb3RlIGRvIEdvKSAtLT4KICAgIDwhLS0gT2xobyBFc3F1ZXJkbyAtLT4KICAgIDxyZWN0IHg9IjQiIHk9IjYiIHdpZHRoPSIzIiBoZWlnaHQ9IjMiIGNsYXNzPSJiYXNlLWRhcmsiIC8+CiAgICA8cmVjdCB4PSI0IiB5PSI2IiB3aWR0aD0iMiIgaGVpZ2h0PSIyIiBjbGFzcz0iZXllLXdoaXRlIiAvPgogICAgPHJlY3QgeD0iNSIgeT0iNyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhc2UtZGFyayIgLz4gPCEtLSBQdXBpbGEgLS0+CgogICAgPCEtLSBPbGhvIERpcmVpdG8gLS0+CiAgICA8cmVjdCB4PSI5IiB5PSI2IiB3aWR0aD0iMyIgaGVpZ2h0PSIzIiBjbGFzcz0iYmFzZS1kYXJrIiAvPgogICAgPHJlY3QgeD0iMTAiIHk9IjYiIHdpZHRoPSIyIiBoZWlnaHQ9IjIiIGNsYXNzPSJleWUtd2hpdGUiIC8+CiAgICA8cmVjdCB4PSIxMCIgeT0iNyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhc2UtZGFyayIgLz4gPCEtLSBQdXBpbGEgLS0+CiAgPCEtLSBHQURUICh0ZW1wbGF0ZSkgYmFkZ2U6IHJlZCAieyIgKyB3aGl0ZSBib3JkZXIvZ2FwICgxcHg7IDJweCBsZWZ0KSwgYm90dG9tLXJpZ2h0LiAtLT4KICA8cmVjdCB4PSIxMiIgeT0iOSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgPHJlY3QgeD0iMTIiIHk9IjEwIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICA8cmVjdCB4PSIxMSIgeT0iMTAiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogIDxyZWN0IHg9IjEyIiB5PSIxMiIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgPHJlY3QgeD0iMTIiIHk9IjEzIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICA8cmVjdCB4PSIxMiIgeT0iMTQiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogIDxyZWN0IHg9IjEyIiB5PSIxNSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgPHJlY3QgeD0iMTIiIHk9IjgiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogIDxyZWN0IHg9IjEzIiB5PSIxNSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgPHJlY3QgeD0iMTIiIHk9IjciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogIDxyZWN0IHg9IjE0IiB5PSIxMSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgPHJlY3QgeD0iMTQiIHk9IjEyIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICA8cmVjdCB4PSIxNCIgeT0iMTMiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogIDxyZWN0IHg9IjE0IiB5PSIxNSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgPHJlY3QgeD0iMTUiIHk9IjkiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogIDxyZWN0IHg9IjE0IiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgPHJlY3QgeD0iMTUiIHk9IjEzIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICA8cmVjdCB4PSIxNSIgeT0iMTUiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogIDxyZWN0IHg9IjE0IiB5PSI5IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICA8cmVjdCB4PSIxNSIgeT0iNyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgPHJlY3QgeD0iMTQiIHk9IjciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogIDxyZWN0IHg9IjEzIiB5PSI3IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICA8cmVjdCB4PSIxMSIgeT0iMTEiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogIDxyZWN0IHg9IjExIiB5PSIxMiIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgPHJlY3QgeD0iMTEiIHk9IjkiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogIDxyZWN0IHg9IjExIiB5PSI4IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICA8cmVjdCB4PSIxMyIgeT0iMTAiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICA8cmVjdCB4PSIxMyIgeT0iMTEiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICA8cmVjdCB4PSIxMyIgeT0iMTIiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICA8cmVjdCB4PSIxMyIgeT0iMTMiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICA8cmVjdCB4PSIxMyIgeT0iMTQiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICA8cmVjdCB4PSIxNSIgeT0iOCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgogIDxyZWN0IHg9IjE0IiB5PSIxNCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgogIDxyZWN0IHg9IjEyIiB5PSIxMSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgogIDxyZWN0IHg9IjE1IiB5PSIxNCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgogIDxyZWN0IHg9IjEzIiB5PSI5IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2UtcmVkIi8+CiAgPHJlY3QgeD0iMTMiIHk9IjgiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICA8cmVjdCB4PSIxNCIgeT0iOCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgogIDxyZWN0IHg9IjEzIiB5PSI4IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2UtcmVkIi8+Cjwvc3ZnPgo=", In = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBzaGFwZS1yZW5kZXJpbmc9ImNyaXNwRWRnZXMiPgogICAgPGRlZnM+CiAgICAgICAgPHN0eWxlPgogICAgICAgICAgICAuYmFzZS1kYXJrICB7IGZpbGw6ICMwRDFCMkE7IH0gLyogQ29udG9ybm9zIGdyb3Nzb3MgcGFyYSBnYXJhbnRpciBjb250cmFzdGUgKi8KICAgICAgICAgICAgLmZ1ci1vcmFuZ2UgeyBmaWxsOiAjMDZCNkQ0OyB9IC8qIFBlbGUgcHJpbmNpcGFsIGRhIGdhemVsYSAqLwogICAgICAgICAgICAuZnVyLWxpZ2h0ICB7IGZpbGw6ICNFMEY3RkE7IH0gLyogRmFpeGEgY2VudHJhbCBlIG9yZWxoYXMgKi8KICAgICAgICAgICAgLmhvcm4tc2lsdmVyeyBmaWxsOiAjQkRDM0M3OyB9IC8qIENoaWZyZXMgY2xhcm9zIGUgdmlzw612ZWlzICovCiAgICAgICAgICAgIC5leWUtd2hpdGUgIHsgZmlsbDogI0ZGRkZGRjsgfSAvKiBPbGhvcyBncmFuZGVzIGVzdGlsbyBHbyAqLwogICAgICAgICAgICAuYmFkZ2UtcmVkICAgeyBmaWxsOiAjRTUzOTM1OyB9IC8qIEdBRFQvR0FEWCBiYWRnZSBnbHlwaCAqLwogICAgICAgICAgICAuYmFkZ2Utd2hpdGUgeyBmaWxsOiAjRkZGRkZGOyB9IC8qIEdBRFQvR0FEWCBiYWRnZSBvdXRsaW5lL2dhcCAqLwogICAgICAgIDwvc3R5bGU+CiAgICA8L2RlZnM+CgogICAgPCEtLSBDSElGUkVTICh0b3BvLCB5PTApIC0tPgogICAgPHJlY3QgeD0iNSIgeT0iMCIgd2lkdGg9IjIiIGhlaWdodD0iNCIgY2xhc3M9ImJhc2UtZGFyayIgLz4KICAgIDxyZWN0IHg9IjUiIHk9IjEiIHdpZHRoPSIxIiBoZWlnaHQ9IjMiIGNsYXNzPSJob3JuLXNpbHZlciIgLz4KCiAgICA8cmVjdCB4PSI5IiB5PSIwIiB3aWR0aD0iMiIgaGVpZ2h0PSI0IiBjbGFzcz0iYmFzZS1kYXJrIiAvPgogICAgPHJlY3QgeD0iMTAiIHk9IjEiIHdpZHRoPSIxIiBoZWlnaHQ9IjMiIGNsYXNzPSJob3JuLXNpbHZlciIgLz4KCiAgICA8IS0tIE9SRUxIQVMgTEFURVJBSVMgLS0+CiAgICA8cmVjdCB4PSIxIiB5PSI1IiB3aWR0aD0iMyIgaGVpZ2h0PSIyIiBjbGFzcz0iYmFzZS1kYXJrIiAvPgogICAgPHJlY3QgeD0iMiIgeT0iNSIgd2lkdGg9IjIiIGhlaWdodD0iMSIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CgogICAgPHJlY3QgeD0iMTIiIHk9IjUiIHdpZHRoPSIzIiBoZWlnaHQ9IjIiIGNsYXNzPSJiYXNlLWRhcmsiIC8+CiAgICA8cmVjdCB4PSIxMiIgeT0iNSIgd2lkdGg9IjIiIGhlaWdodD0iMSIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CgogICAgPCEtLSBDQUJFw4dBIEFGVU5JTEFEQSBQQVJBIEJBSVhPIChmb2NpbmhvIGRlIGdhemVsYSwgeT00IC0+IDE2KSAtLT4KICAgIDxyZWN0IHg9IjMiIHk9IjQiIHdpZHRoPSIxMCIgaGVpZ2h0PSI3IiBjbGFzcz0iYmFzZS1kYXJrIiAvPiAgPCEtLSB0b3BvIGxhcmdvIChvbGhvcykgLS0+CiAgICA8cmVjdCB4PSI0IiB5PSIxMSIgd2lkdGg9IjgiIGhlaWdodD0iMiIgY2xhc3M9ImJhc2UtZGFyayIgLz4gIDwhLS0gYWZ1bmlsYSAxIC0tPgogICAgPHJlY3QgeD0iNSIgeT0iMTMiIHdpZHRoPSI2IiBoZWlnaHQ9IjMiIGNsYXNzPSJiYXNlLWRhcmsiIC8+ICA8IS0tIGZvY2luaG8gLS0+CgogICAgPHJlY3QgeD0iNCIgeT0iNSIgd2lkdGg9IjgiIGhlaWdodD0iNiIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CiAgICA8cmVjdCB4PSI1IiB5PSIxMSIgd2lkdGg9IjYiIGhlaWdodD0iMiIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CiAgICA8cmVjdCB4PSI2IiB5PSIxMyIgd2lkdGg9IjQiIGhlaWdodD0iMiIgY2xhc3M9ImZ1ci1vcmFuZ2UiIC8+CgogICAgPCEtLSBMSVNUUkEgRkFDSUFMIENFTlRSQUwgLS0+CiAgICA8cmVjdCB4PSI3IiB5PSI1IiB3aWR0aD0iMiIgaGVpZ2h0PSIxMCIgY2xhc3M9ImZ1ci1saWdodCIgLz4KICAgIDxyZWN0IHg9IjciIHk9IjE0IiB3aWR0aD0iMiIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFzZS1kYXJrIiAvPiA8IS0tIE5hcml6IC0tPgoKICAgIDwhLS0gT0xIT1MgR0lHQU5URVMgKEVzdGlsbyBNYXNjb3RlIGRvIEdvKSAtLT4KICAgIDwhLS0gT2xobyBFc3F1ZXJkbyAtLT4KICAgIDxyZWN0IHg9IjQiIHk9IjYiIHdpZHRoPSIzIiBoZWlnaHQ9IjMiIGNsYXNzPSJiYXNlLWRhcmsiIC8+CiAgICA8cmVjdCB4PSI0IiB5PSI2IiB3aWR0aD0iMiIgaGVpZ2h0PSIyIiBjbGFzcz0iZXllLXdoaXRlIiAvPgogICAgPHJlY3QgeD0iNSIgeT0iNyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhc2UtZGFyayIgLz4gPCEtLSBQdXBpbGEgLS0+CgogICAgPCEtLSBPbGhvIERpcmVpdG8gLS0+CiAgICA8cmVjdCB4PSI5IiB5PSI2IiB3aWR0aD0iMyIgaGVpZ2h0PSIzIiBjbGFzcz0iYmFzZS1kYXJrIiAvPgogICAgPHJlY3QgeD0iMTAiIHk9IjYiIHdpZHRoPSIyIiBoZWlnaHQ9IjIiIGNsYXNzPSJleWUtd2hpdGUiIC8+CiAgICA8cmVjdCB4PSIxMCIgeT0iNyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhc2UtZGFyayIgLz4gPCEtLSBQdXBpbGEgLS0+CiAgICA8IS0tIEdBRFggKHB1ZykgYmFkZ2U6IDFweCByZWQgQCArIDFweCB3aGl0ZSBib3JkZXIvZ2FwLCBib3R0b20tcmlnaHQuIC0tPgogICAgPHJlY3QgeD0iOSIgeT0iOSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSI5IiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSI5IiB5PSIxMSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSI5IiB5PSIxMiIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSI5IiB5PSIxMyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSI5IiB5PSIxNCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSI5IiB5PSIxNSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iOSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iMTUiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTEiIHk9IjkiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTEiIHk9IjExIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICAgIDxyZWN0IHg9IjExIiB5PSIxMiIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMSIgeT0iMTMiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTEiIHk9IjE1IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICAgIDxyZWN0IHg9IjEyIiB5PSI5IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICAgIDxyZWN0IHg9IjEyIiB5PSIxMSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMiIgeT0iMTMiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTIiIHk9IjE1IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICAgIDxyZWN0IHg9IjEzIiB5PSI5IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICAgIDxyZWN0IHg9IjEzIiB5PSIxMSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMyIgeT0iMTIiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTMiIHk9IjEzIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICAgIDxyZWN0IHg9IjEzIiB5PSIxNSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxNCIgeT0iOSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxNCIgeT0iMTMiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTQiIHk9IjE1IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICAgIDxyZWN0IHg9IjE1IiB5PSI5IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICAgIDxyZWN0IHg9IjE1IiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxNSIgeT0iMTEiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTUiIHk9IjEyIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICAgIDxyZWN0IHg9IjE1IiB5PSIxMyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxNSIgeT0iMTQiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTUiIHk9IjE1IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2Utd2hpdGUiLz4KICAgIDxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgogICAgPHJlY3QgeD0iMTAiIHk9IjExIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2UtcmVkIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iMTIiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICAgIDxyZWN0IHg9IjEwIiB5PSIxMyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgogICAgPHJlY3QgeD0iMTAiIHk9IjE0IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2UtcmVkIi8+CiAgICA8cmVjdCB4PSIxMSIgeT0iMTAiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICAgIDxyZWN0IHg9IjExIiB5PSIxNCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgogICAgPHJlY3QgeD0iMTIiIHk9IjEwIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2UtcmVkIi8+CiAgICA8cmVjdCB4PSIxMiIgeT0iMTIiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICAgIDxyZWN0IHg9IjEyIiB5PSIxNCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgogICAgPHJlY3QgeD0iMTMiIHk9IjEwIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2UtcmVkIi8+CiAgICA8cmVjdCB4PSIxMyIgeT0iMTQiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICAgIDxyZWN0IHg9IjE0IiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgogICAgPHJlY3QgeD0iMTQiIHk9IjExIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFkZ2UtcmVkIi8+CiAgICA8cmVjdCB4PSIxNCIgeT0iMTIiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYWRnZS1yZWQiLz4KICAgIDxyZWN0IHg9IjE0IiB5PSIxNCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9ImJhZGdlLXJlZCIvPgo8L3N2Zz4K", gn = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBzaGFwZS1yZW5kZXJpbmc9ImNyaXNwRWRnZXMiPgogICAgPGRlZnM+CiAgICAgICAgPHN0eWxlPgogICAgICAgICAgICAuYmFzZS1kYXJrICB7IGZpbGw6ICMwRDFCMkE7IH0gLyogQ29udG9ybm9zIGdyb3Nzb3MgcGFyYSBnYXJhbnRpciBjb250cmFzdGUgKi8KICAgICAgICAgICAgLmZ1ci1vcmFuZ2UgeyBmaWxsOiAjRDk3NzA2OyB9IC8qIFBlbGUgcHJpbmNpcGFsIGRhIGdhemVsYSAqLwogICAgICAgICAgICAuZnVyLWxpZ2h0ICB7IGZpbGw6ICNGRUYzQzc7IH0gLyogRmFpeGEgY2VudHJhbCBlIG9yZWxoYXMgKi8KICAgICAgICAgICAgLmhvcm4tc2lsdmVyeyBmaWxsOiAjQkRDM0M3OyB9IC8qIENoaWZyZXMgY2xhcm9zIGUgdmlzw612ZWlzICovCiAgICAgICAgICAgIC5leWUtd2hpdGUgIHsgZmlsbDogI0ZGRkZGRjsgfSAvKiBPbGhvcyBncmFuZGVzIGVzdGlsbyBHbyAqLwogICAgICAgICAgICAudGVzdC1yZWQgICB7IGZpbGw6ICNEQjU4NjA7IH0gLyogdGVzdCBiYWRnZSBsZWZ0ICovCiAgICAgICAgICAgIC50ZXN0LWdyZWVuIHsgZmlsbDogIzU5QTg2OTsgfSAvKiB0ZXN0IGJhZGdlIHJpZ2h0ICovCiAgICAgICAgICAgIC50ZXN0LXdoaXRlIHsgZmlsbDogI0ZGRkZGRjsgfSAvKiB0ZXN0IGJhZGdlIGRpYW1vbmQvZ2FwICovCiAgICAgICAgPC9zdHlsZT4KICAgIDwvZGVmcz4KCiAgICA8IS0tIENISUZSRVMgKHRvcG8sIHk9MCkgLS0+CiAgICA8cmVjdCB4PSI1IiB5PSIwIiB3aWR0aD0iMiIgaGVpZ2h0PSI0IiBjbGFzcz0iYmFzZS1kYXJrIiAvPgogICAgPHJlY3QgeD0iNSIgeT0iMSIgd2lkdGg9IjEiIGhlaWdodD0iMyIgY2xhc3M9Imhvcm4tc2lsdmVyIiAvPgoKICAgIDxyZWN0IHg9IjkiIHk9IjAiIHdpZHRoPSIyIiBoZWlnaHQ9IjQiIGNsYXNzPSJiYXNlLWRhcmsiIC8+CiAgICA8cmVjdCB4PSIxMCIgeT0iMSIgd2lkdGg9IjEiIGhlaWdodD0iMyIgY2xhc3M9Imhvcm4tc2lsdmVyIiAvPgoKICAgIDwhLS0gT1JFTEhBUyBMQVRFUkFJUyAtLT4KICAgIDxyZWN0IHg9IjEiIHk9IjUiIHdpZHRoPSIzIiBoZWlnaHQ9IjIiIGNsYXNzPSJiYXNlLWRhcmsiIC8+CiAgICA8cmVjdCB4PSIyIiB5PSI1IiB3aWR0aD0iMiIgaGVpZ2h0PSIxIiBjbGFzcz0iZnVyLW9yYW5nZSIgLz4KCiAgICA8cmVjdCB4PSIxMiIgeT0iNSIgd2lkdGg9IjMiIGhlaWdodD0iMiIgY2xhc3M9ImJhc2UtZGFyayIgLz4KICAgIDxyZWN0IHg9IjEyIiB5PSI1IiB3aWR0aD0iMiIgaGVpZ2h0PSIxIiBjbGFzcz0iZnVyLW9yYW5nZSIgLz4KCiAgICA8IS0tIENBQkXDh0EgQUZVTklMQURBIFBBUkEgQkFJWE8gKGZvY2luaG8gZGUgZ2F6ZWxhLCB5PTQgLT4gMTYpIC0tPgogICAgPHJlY3QgeD0iMyIgeT0iNCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjciIGNsYXNzPSJiYXNlLWRhcmsiIC8+ICA8IS0tIHRvcG8gbGFyZ28gKG9saG9zKSAtLT4KICAgIDxyZWN0IHg9IjQiIHk9IjExIiB3aWR0aD0iOCIgaGVpZ2h0PSIyIiBjbGFzcz0iYmFzZS1kYXJrIiAvPiAgPCEtLSBhZnVuaWxhIDEgLS0+CiAgICA8cmVjdCB4PSI1IiB5PSIxMyIgd2lkdGg9IjYiIGhlaWdodD0iMyIgY2xhc3M9ImJhc2UtZGFyayIgLz4gIDwhLS0gZm9jaW5obyAtLT4KCiAgICA8cmVjdCB4PSI0IiB5PSI1IiB3aWR0aD0iOCIgaGVpZ2h0PSI2IiBjbGFzcz0iZnVyLW9yYW5nZSIgLz4KICAgIDxyZWN0IHg9IjUiIHk9IjExIiB3aWR0aD0iNiIgaGVpZ2h0PSIyIiBjbGFzcz0iZnVyLW9yYW5nZSIgLz4KICAgIDxyZWN0IHg9IjYiIHk9IjEzIiB3aWR0aD0iNCIgaGVpZ2h0PSIyIiBjbGFzcz0iZnVyLW9yYW5nZSIgLz4KCiAgICA8IS0tIExJU1RSQSBGQUNJQUwgQ0VOVFJBTCAtLT4KICAgIDxyZWN0IHg9IjciIHk9IjUiIHdpZHRoPSIyIiBoZWlnaHQ9IjEwIiBjbGFzcz0iZnVyLWxpZ2h0IiAvPgogICAgPHJlY3QgeD0iNyIgeT0iMTQiIHdpZHRoPSIyIiBoZWlnaHQ9IjEiIGNsYXNzPSJiYXNlLWRhcmsiIC8+IDwhLS0gTmFyaXogLS0+CgogICAgPCEtLSBPTEhPUyBHSUdBTlRFUyAoRXN0aWxvIE1hc2NvdGUgZG8gR28pIC0tPgogICAgPCEtLSBPbGhvIEVzcXVlcmRvIC0tPgogICAgPHJlY3QgeD0iNCIgeT0iNiIgd2lkdGg9IjMiIGhlaWdodD0iMyIgY2xhc3M9ImJhc2UtZGFyayIgLz4KICAgIDxyZWN0IHg9IjQiIHk9IjYiIHdpZHRoPSIyIiBoZWlnaHQ9IjIiIGNsYXNzPSJleWUtd2hpdGUiIC8+CiAgICA8cmVjdCB4PSI1IiB5PSI3IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFzZS1kYXJrIiAvPiA8IS0tIFB1cGlsYSAtLT4KCiAgICA8IS0tIE9saG8gRGlyZWl0byAtLT4KICAgIDxyZWN0IHg9IjkiIHk9IjYiIHdpZHRoPSIzIiBoZWlnaHQ9IjMiIGNsYXNzPSJiYXNlLWRhcmsiIC8+CiAgICA8cmVjdCB4PSIxMCIgeT0iNiIgd2lkdGg9IjIiIGhlaWdodD0iMiIgY2xhc3M9ImV5ZS13aGl0ZSIgLz4KICAgIDxyZWN0IHg9IjEwIiB5PSI3IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0iYmFzZS1kYXJrIiAvPiA8IS0tIFB1cGlsYSAtLT4KICAgIDwhLS0gVGVzdCBiYWRnZTogY3Jpc3AgcGl4ZWwgZGlhbW9uZCAocmVkIHw8IC8gZ3JlZW4gPnwpLCAxcHggd2hpdGUgYm9yZGVyK2dhcC4gLS0+CiAgICA8cmVjdCB4PSI1IiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjYiIHk9IjkiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSI2IiB5PSIxMSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjciIHk9IjgiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSI3IiB5PSIxMiIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjgiIHk9IjciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSI4IiB5PSIxMyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjkiIHk9IjYiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSI5IiB5PSIxNCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjEwIiB5PSI1IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTAiIHk9IjYiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iNyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjEwIiB5PSI4IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTAiIHk9IjkiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iMTAiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iMTEiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iMTIiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iMTMiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iMTQiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iMTUiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMSIgeT0iNiIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjExIiB5PSIxNCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjEyIiB5PSI3IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTIiIHk9IjEzIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC13aGl0ZSIvPgogICAgPHJlY3QgeD0iMTMiIHk9IjgiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxMyIgeT0iMTIiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXdoaXRlIi8+CiAgICA8cmVjdCB4PSIxNCIgeT0iOSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjE0IiB5PSIxMSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjE1IiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3Qtd2hpdGUiLz4KICAgIDxyZWN0IHg9IjYiIHk9IjEwIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1yZWQiLz4KICAgIDxyZWN0IHg9IjciIHk9IjkiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXJlZCIvPgogICAgPHJlY3QgeD0iNyIgeT0iMTAiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXJlZCIvPgogICAgPHJlY3QgeD0iNyIgeT0iMTEiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXJlZCIvPgogICAgPHJlY3QgeD0iOCIgeT0iOCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtcmVkIi8+CiAgICA8cmVjdCB4PSI4IiB5PSI5IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1yZWQiLz4KICAgIDxyZWN0IHg9IjgiIHk9IjEwIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1yZWQiLz4KICAgIDxyZWN0IHg9IjgiIHk9IjExIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1yZWQiLz4KICAgIDxyZWN0IHg9IjgiIHk9IjEyIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1yZWQiLz4KICAgIDxyZWN0IHg9IjkiIHk9IjciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LXJlZCIvPgogICAgPHJlY3QgeD0iOSIgeT0iOCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtcmVkIi8+CiAgICA8cmVjdCB4PSI5IiB5PSI5IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1yZWQiLz4KICAgIDxyZWN0IHg9IjkiIHk9IjEwIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1yZWQiLz4KICAgIDxyZWN0IHg9IjkiIHk9IjExIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1yZWQiLz4KICAgIDxyZWN0IHg9IjkiIHk9IjEyIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1yZWQiLz4KICAgIDxyZWN0IHg9IjkiIHk9IjEzIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1yZWQiLz4KICAgIDxyZWN0IHg9IjExIiB5PSI3IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1ncmVlbiIvPgogICAgPHJlY3QgeD0iMTEiIHk9IjgiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LWdyZWVuIi8+CiAgICA8cmVjdCB4PSIxMSIgeT0iOSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtZ3JlZW4iLz4KICAgIDxyZWN0IHg9IjExIiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtZ3JlZW4iLz4KICAgIDxyZWN0IHg9IjExIiB5PSIxMSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtZ3JlZW4iLz4KICAgIDxyZWN0IHg9IjExIiB5PSIxMiIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtZ3JlZW4iLz4KICAgIDxyZWN0IHg9IjExIiB5PSIxMyIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtZ3JlZW4iLz4KICAgIDxyZWN0IHg9IjEyIiB5PSI4IiB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBjbGFzcz0idGVzdC1ncmVlbiIvPgogICAgPHJlY3QgeD0iMTIiIHk9IjkiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LWdyZWVuIi8+CiAgICA8cmVjdCB4PSIxMiIgeT0iMTAiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LWdyZWVuIi8+CiAgICA8cmVjdCB4PSIxMiIgeT0iMTEiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LWdyZWVuIi8+CiAgICA8cmVjdCB4PSIxMiIgeT0iMTIiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGNsYXNzPSJ0ZXN0LWdyZWVuIi8+CiAgICA8cmVjdCB4PSIxMyIgeT0iOSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtZ3JlZW4iLz4KICAgIDxyZWN0IHg9IjEzIiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtZ3JlZW4iLz4KICAgIDxyZWN0IHg9IjEzIiB5PSIxMSIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtZ3JlZW4iLz4KICAgIDxyZWN0IHg9IjE0IiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgY2xhc3M9InRlc3QtZ3JlZW4iLz4KPC9zdmc+Cg==";
function da(e) {
  const t = e.toLowerCase();
  if (t.endsWith("_test.gad")) return gn;
  if (t.endsWith(".gadx")) return In;
  if (t.endsWith(".gadt")) return cn;
  if (t.endsWith(".gad")) return un;
}
const mn = /* @__PURE__ */ H({
  name: "PanelExplorer",
  setup() {
    const e = N(q), t = N(O, P(() => Q)), n = f(), a = f(null), o = f(!1), l = f([]), r = f(""), c = "application/x-gad-ide-path", u = f(null), s = f(null);
    let m, h = "";
    const C = (p, b) => Z(p) !== b && b !== p && !b.startsWith(p + "/");
    function M(p, b, G) {
      const V = u.value;
      return V === null ? !1 : (p.stopPropagation(), C(V, b) ? (p.preventDefault(), p.dataTransfer && (p.dataTransfer.dropEffect = "move"), s.value = b, G != null && G.dir && !e.isExpanded(G.path) && h !== G.path && (clearTimeout(m), h = G.path, m = setTimeout(() => {
        s.value === G.path && !e.isExpanded(G.path) && e.toggleDir(G.path);
      }, 700)), !0) : (s.value = null, !0));
    }
    function W(p, b) {
      const G = u.value;
      return G === null ? !1 : (p.preventDefault(), p.stopPropagation(), D(), C(G, b) && e.dropMove(G, b), !0);
    }
    function D() {
      u.value = null, s.value = null, h = "", clearTimeout(m);
    }
    const Z = (p) => {
      const b = p.lastIndexOf("/");
      return b === -1 ? "" : p.slice(0, b);
    };
    function B(p, b) {
      p.length && (l.value = p, r.value = b, o.value = !0);
    }
    async function E(p, b) {
      a.value = null, !(!e.canUpload.value || !p.dataTransfer) && B(await Yl(p.dataTransfer), b);
    }
    async function w(p) {
      const b = p.target, G = Ca(b.files);
      b.value = "", B(G, "");
    }
    return () => i("div", {
      class: "pnl"
    }, [i("div", {
      class: "pnl-head"
    }, [i("span", {
      class: "text-caption font-weight-medium"
    }, [t.value.explorer.toUpperCase()]), i("div", null, [e.canCreate.value && i(Se, null, [i(y, {
      size: "x-small",
      variant: "text",
      icon: "mdi-file-plus-outline",
      title: t.value.newFile,
      onClick: () => e.newFile()
    }, null), i(y, {
      size: "x-small",
      variant: "text",
      icon: "mdi-folder-plus-outline",
      title: t.value.newFolder,
      onClick: () => e.newDir()
    }, null)]), e.canUpload.value && i(Se, null, [i(y, {
      size: "x-small",
      variant: "text",
      icon: "mdi-upload-outline",
      title: t.value.uploadFiles,
      onClick: () => {
        var p;
        return (p = n.value) == null ? void 0 : p.click();
      }
    }, null), i(y, {
      size: "x-small",
      variant: "text",
      icon: "mdi-link-variant",
      title: t.value.importFromUrl,
      onClick: () => e.urlDialog.value = !0
    }, null)]), e.canRename.value && i(y, {
      size: "x-small",
      variant: "text",
      icon: "mdi-rename-outline",
      title: t.value.renameOpenFile,
      disabled: !e.openPath.value,
      onClick: () => e.renameOpen()
    }, null), e.canMove.value && i(y, {
      size: "x-small",
      variant: "text",
      icon: "mdi-file-move-outline",
      title: t.value.moveOpenFile,
      disabled: !e.openPath.value,
      onClick: () => e.moveOpen()
    }, null), e.canDelete.value && i(y, {
      size: "x-small",
      variant: "text",
      icon: "mdi-delete-outline",
      title: t.value.deleteOpenFile,
      disabled: !e.openPath.value,
      onClick: () => e.removeOpen()
    }, null), i(y, {
      size: "x-small",
      variant: "text",
      icon: e.showHidden.value ? "mdi-eye-off-outline" : "mdi-eye-outline",
      title: e.showHidden.value ? t.value.hideHidden : t.value.showHidden,
      onClick: () => e.toggleHidden()
    }, null), e.canReset.value && e.canEdit.value && i(y, {
      size: "x-small",
      variant: "text",
      icon: "mdi-backup-restore",
      title: t.value.resetChanges,
      onClick: () => e.reset()
    }, null)])]), i("div", {
      class: ["pnl-body", {
        "pnl-body--drop": e.canUpload.value && a.value === "" || s.value === ""
      }],
      onDragover: (p) => {
        M(p, "") || e.canUpload.value && (p.preventDefault(), a.value = "");
      },
      onDragleave: () => {
        a.value = null, s.value = null;
      },
      onDrop: (p) => {
        W(p, "") || e.canUpload.value && (p.preventDefault(), E(p, ""));
      }
    }, [e.rows.value.map((p) => {
      const b = p.node.dir ? p.node.path : Z(p.node.path);
      return i("div", {
        key: p.node.path,
        class: ["pnl-row", {
          "pnl-row--active": p.node.path === e.openPath.value,
          "pnl-row--drop": e.canUpload.value && u.value === null && a.value === b,
          "pnl-row--movedrop": p.node.dir && s.value === p.node.path,
          "pnl-row--dragged": u.value === p.node.path
        }],
        style: {
          paddingLeft: 6 + p.depth * 14 + "px"
        },
        "data-path": p.node.path,
        draggable: e.canMove.value,
        onDragstart: (G) => {
          !e.canMove.value || !G.dataTransfer || (G.dataTransfer.setData(c, p.node.path), G.dataTransfer.effectAllowed = "move", u.value = p.node.path);
        },
        onDragend: D,
        onClick: () => p.node.dir ? e.toggleDir(p.node.path) : e.openFile(p.node.path),
        onDragover: (G) => {
          M(G, b, {
            dir: p.node.dir,
            path: p.node.path
          }) || e.canUpload.value && (G.preventDefault(), G.stopPropagation(), a.value = b);
        },
        onDrop: (G) => {
          W(G, b) || e.canUpload.value && (G.preventDefault(), G.stopPropagation(), E(G, b));
        }
      }, [!p.node.dir && da(p.node.path) ? i("img", {
        src: da(p.node.path),
        alt: "",
        width: "16",
        height: "16",
        class: "mr-1",
        style: {
          imageRendering: "pixelated",
          verticalAlign: "-3px"
        }
      }, null) : i($, {
        size: "16",
        class: "mr-1"
      }, {
        default: () => [p.node.dir ? e.isExpanded(p.node.path) ? "mdi-folder-open-outline" : "mdi-folder-outline" : e.iconFor(p.node.path)]
      }), i("span", {
        class: "pnl-ellipsis"
      }, [p.node.name]), p.node.layer && // the layer of the file, of a layered workspace
      i("span", {
        class: "pnl-layer",
        title: p.node.layer,
        "data-layer": p.node.layer
      }, [p.node.layer])]);
    }), e.canUpload.value && u.value === null && a.value !== null && i("div", {
      class: "pnl-drop-hint"
    }, [x("Drop into "), a.value || "/ (root)"]), s.value !== null && i("div", {
      class: "pnl-drop-hint",
      "data-move-hint": !0
    }, [t.value.move, x(" → /"), s.value])]), i("input", {
      ref: n,
      type: "file",
      multiple: !0,
      style: {
        display: "none"
      },
      onChange: w
    }, null), i(sn, A({
      modelValue: o.value
    }, {
      "onUpdate:modelValue": (p) => o.value = p
    }, {
      raw: l.value,
      initialDir: r.value,
      onConfirm: (p, b) => e.upload(p, b)
    }), null)]);
  }
}), Ht = /* @__PURE__ */ H({
  name: "GadEditor",
  props: {
    path: {
      type: String,
      default: ""
    },
    modelValue: {
      type: String,
      required: !0
    },
    language: {
      type: String,
      default: void 0
    },
    dark: {
      type: Boolean,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    fontSize: {
      type: Number,
      default: 13
    },
    /** Custom CodeMirror language extension (host-registered file type); replaces
     * the built-in language derived from `path`/`language`. */
    customExtension: {
      type: Function,
      default: void 0
    },
    diagnose: {
      type: Function,
      default: void 0
    },
    breakpoints: {
      type: Array,
      default: () => []
    },
    /** Shows the breakpoint gutter (default true); read when mounted. */
    breakpointGutter: {
      type: Boolean,
      default: !0
    },
    debugLine: {
      type: Number,
      default: 0
    },
    debugColumn: {
      type: Number,
      default: 1
    },
    getLocals: {
      type: Function,
      default: void 0
    },
    /** Navigation request: scroll to `gotoLine`; bump `gotoSeq` to re-trigger. */
    gotoLine: {
      type: Number,
      default: 0
    },
    gotoSeq: {
      type: Number,
      default: 0
    },
    /** Right-click on a breakpoint line: (line) => void (e.g. edit condition). */
    onBreakpointContext: {
      type: Function,
      default: void 0
    }
  },
  emits: {
    "update:modelValue": (e) => !0,
    "update:breakpoints": (e) => !0,
    ready: (e) => !0
  },
  setup(e, {
    emit: t
  }) {
    const n = f();
    let a = null, o = !1;
    const l = () => e.language ?? fa(e.path);
    return ke(() => {
      a = new wl({
        parent: n.value,
        doc: e.modelValue,
        language: l(),
        dark: e.dark,
        readonly: e.readonly,
        fontSize: e.fontSize,
        diagnose: e.diagnose,
        getLocals: e.getLocals,
        customExtension: e.customExtension,
        onChange: (r) => {
          o = !0, t("update:modelValue", r), o = !1;
        },
        onBreakpointsChange: (r) => t("update:breakpoints", r),
        onBreakpointContext: (r) => {
          var c;
          return (c = e.onBreakpointContext) == null ? void 0 : c.call(e, r);
        },
        breakpoints: e.breakpointGutter
      }), e.breakpoints.length && a.setBreakpoints(e.breakpoints), e.debugLine && a.setDebugLine(e.debugLine, e.debugColumn), t("ready", a);
    }), fe(() => a == null ? void 0 : a.destroy()), Y(() => e.modelValue, (r) => {
      a && !o && r !== a.getValue() && a.setValue(r);
    }), Y([() => e.path, () => e.language, () => e.customExtension], () => a == null ? void 0 : a.setLanguage(l(), e.diagnose, e.customExtension)), Y(() => e.dark, (r) => a == null ? void 0 : a.setDark(r)), Y(() => e.readonly, (r) => a == null ? void 0 : a.setReadonly(r)), Y(() => e.fontSize, (r) => a == null ? void 0 : a.setFontSize(r)), Y(() => e.breakpoints, (r) => a == null ? void 0 : a.setBreakpoints(r ?? [])), Y([() => e.debugLine, () => e.debugColumn], ([r, c]) => a == null ? void 0 : a.setDebugLine(r ?? 0, c ?? 1)), Y(() => e.gotoSeq, () => {
      e.gotoLine && (a == null || a.gotoLine(e.gotoLine));
    }), () => i("div", {
      ref: n,
      class: "gad-editor"
    }, null);
  }
}), ra = (e) => e.slice(e.lastIndexOf("/") + 1), pn = (e, t) => e.length > t ? e.slice(0, t - 1) + "…" : e, vn = /* @__PURE__ */ H({
  name: "PanelEditor",
  setup() {
    const e = N(q), t = N(O, P(() => Q)), n = () => !!e.openPath.value, a = (o, l, r, c = {}) => i(y, {
      size: "small",
      variant: "text",
      icon: o,
      title: l,
      disabled: c.disabled,
      color: c.color,
      onClick: r
    }, null);
    return () => {
      var o;
      return i("div", {
        class: "pnl"
      }, [e.tabs.value.length > 0 && i("div", {
        class: "editor-tabs"
      }, [e.tabs.value.map((l, r) => {
        const c = e.isDirty(l.path);
        return i("div", {
          key: l.path,
          class: ["editor-tab", {
            "editor-tab--active": r === e.active.value,
            "editor-tab--dirty": c
          }],
          title: ra(l.path) + (c ? " • modified" : ""),
          onClick: () => e.activateTab(r),
          onMousedown: (u) => {
            u.button === 1 && (u.preventDefault(), e.closeTab(r));
          }
        }, [i("span", {
          class: "editor-tab-name"
        }, [pn(ra(l.path), e.tabNameMax.value)]), i("span", {
          class: ["editor-tab-close", {
            "editor-tab-close--dirty": c
          }],
          title: t.value.close,
          onClick: (u) => {
            u.stopPropagation(), e.closeTab(r);
          }
        }, null)]);
      })]), i("div", {
        class: "pnl-toolbar"
      }, [e.canEdit.value && i(Se, null, [a("mdi-content-save-outline", t.value.save, () => e.save(), {
        disabled: !n() || e.isImage.value
      }), a("mdi-auto-fix", t.value.format, () => e.format(), {
        disabled: !n() || e.isImage.value
      })]), a("mdi-refresh", t.value.reloadFromDisk, () => e.reload(), {
        disabled: !n()
      }), e.canEdit.value && i(Se, null, [a("mdi-undo", t.value.undo, () => e.undo(), {
        disabled: !n() || e.isImage.value
      }), a("mdi-redo", t.value.redo, () => e.redo(), {
        disabled: !n() || e.isImage.value
      })]), e.canRun.value && i(na, {
        vertical: !0,
        class: "mx-1"
      }, null), e.canRun.value && a("mdi-play", t.value.run, () => e.runActive(), {
        disabled: !n(),
        color: "success"
      }), e.canDebug.value && a(e.session.value ? "mdi-restart" : "mdi-bug", e.session.value ? t.value.restart : t.value.debug, () => e.debugActive(), {
        disabled: !n(),
        color: "warning"
      }), e.canRun.value && i(Ga, {
        location: "bottom start"
      }, {
        activator: ({
          props: l
        }) => i(y, A({
          size: "small",
          variant: "text",
          class: "text-none",
          appendIcon: "mdi-chevron-down",
          disabled: !e.canRun.value
        }, l), {
          default: () => [e.runLabel.value]
        }),
        default: () => i(Pa, {
          density: "compact",
          minWidth: "220"
        }, {
          default: () => [i(qe, {
            title: t.value.currentFile,
            active: e.activeProfile.value === null,
            onClick: () => e.activeProfile.value = null
          }, null), e.runProfiles.value.length > 0 && i(nn, null, {
            default: () => [t.value.profiles]
          }), e.runProfiles.value.map((l) => i(qe, {
            key: l.name,
            title: l.name,
            subtitle: l.path + (l.args.length ? " " + l.args.join(" ") : ""),
            active: e.activeProfile.value === l.name,
            onClick: () => e.activeProfile.value = l.name
          }, {
            append: () => i(y, {
              size: "x-small",
              variant: "text",
              icon: "mdi-delete-outline",
              title: t.value.deleteProfile,
              onClick: (r) => {
                r.stopPropagation(), e.deleteProfile(l.name);
              }
            }, null)
          })), i(qe, {
            title: t.value.newProfile,
            prependIcon: "mdi-plus",
            onClick: () => e.profileDialog.value = !0
          }, null)]
        })
      }), e.stopped.value && i(Se, null, [i(na, {
        vertical: !0,
        class: "mx-1"
      }, null), a("mdi-play-outline", t.value.continueRun, () => e.debugCmd("continue"), {
        disabled: e.busy.value
      }), a("mdi-debug-step-over", t.value.stepOver, () => e.debugCmd("next"), {
        disabled: e.busy.value
      }), a("mdi-debug-step-into", t.value.stepIn, () => e.debugCmd("stepIn"), {
        disabled: e.busy.value
      }), a("mdi-debug-step-out", t.value.stepOut, () => e.debugCmd("stepOut"), {
        disabled: e.busy.value
      })]), ((o = e.snap.value) == null ? void 0 : o.state) === "stopped" && i("span", {
        class: "text-caption ml-2"
      }, [x("stopped ("), e.snap.value.reason, x(") @ "), e.snap.value.line, x(":"), e.snap.value.column])]), i("div", {
        class: "pnl-editor"
      }, [n() && e.isImage.value ? (
        // an image: shown whole, its aspect ratio kept
        i("div", {
          class: "gad-ide__image"
        }, [e.imageUrl(e.openPath.value) ? i("img", {
          src: e.imageUrl(e.openPath.value),
          alt: e.openPath.value
        }, null) : i("span", {
          class: "text-medium-emphasis"
        }, [t.value.noImagePreview])])
      ) : n() ? i(Ht, A({
        key: e.openPath.value + (e.canDebug.value ? ":debug" : ""),
        modelValue: e.source.value
      }, {
        "onUpdate:modelValue": (l) => e.source.value = l
      }, {
        breakpoints: e.breakpoints.value,
        breakpointGutter: e.canDebug.value
      }, {
        "onUpdate:breakpoints": (l) => e.breakpoints.value = l
      }, {
        path: e.openPath.value,
        dark: e.dark.value,
        readonly: e.readonly.value || !e.canEdit.value,
        fontSize: e.fontSize.value,
        customExtension: e.fileTypes.extensionFor(e.openPath.value),
        diagnose: e.diagnose,
        debugLine: e.debugLine.value,
        debugColumn: e.debugColumn.value,
        getLocals: e.getLocals,
        gotoLine: e.gotoTarget.value.line,
        gotoSeq: e.gotoTarget.value.seq,
        onBreakpointContext: (l) => e.openBpCondition(e.openPath.value, l),
        onReady: (l) => e.registerEditor(l)
      }), null) : i("div", {
        class: "pa-4 text-medium-emphasis"
      }, [t.value.selectOrCreate])]), i("div", {
        class: "editor-statusbar"
      }, [i("span", {
        class: "editor-statusbar-path",
        title: e.openPath.value
      }, [e.openPath.value || t.value.noFile]), i("span", {
        class: "editor-statusbar-font"
      }, [i("button", {
        class: "fs-btn",
        title: t.value.decreaseFont,
        onClick: () => e.decFont()
      }, [x("A-")]), i("span", {
        class: "fs-val"
      }, [e.fontSize.value, x("px")]), i("button", {
        class: "fs-btn",
        title: t.value.increaseFont,
        onClick: () => e.incFont()
      }, [x("A+")])])])]);
    };
  }
}), fn = /* @__PURE__ */ H({
  name: "PanelCallStack",
  setup() {
    const e = N(q);
    return () => {
      var t, n, a;
      return i("div", {
        class: "pnl"
      }, [i("div", {
        class: "pnl-body"
      }, [i("ul", {
        class: "pnl-list"
      }, [(((t = e.snap.value) == null ? void 0 : t.frames) ?? []).map((o, l) => i("li", {
        key: l
      }, [o.name, x(" "), i("span", {
        class: "text-medium-emphasis"
      }, [x("@ "), o.line, x(":"), o.column])])), !((a = (n = e.snap.value) == null ? void 0 : n.frames) != null && a.length) && i("li", {
        class: "text-medium-emphasis"
      }, [x("(not paused)")])])])]);
    };
  }
}), ka = /* @__PURE__ */ H({
  name: "InspectorNode",
  props: {
    inspect: {
      type: Function,
      required: !0
    },
    label: {
      type: String,
      required: !0
    },
    expr: {
      type: String,
      required: !0
    },
    type: {
      type: String,
      default: ""
    },
    value: {
      type: String,
      default: ""
    },
    expandable: {
      type: Boolean,
      default: !1
    },
    depth: {
      type: Number,
      default: 0
    },
    root: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    const t = f(!1), n = f(!1), a = f(null), o = f(e.type), l = f(e.value), r = f(e.expandable);
    async function c() {
      n.value = !0;
      const s = await e.inspect(e.expr);
      if (n.value = !1, !s) {
        a.value = [];
        return;
      }
      o.value = s.type, l.value = s.value, r.value = s.expandable, a.value = s.entries ?? [];
    }
    async function u() {
      r.value && (a.value === null && await c(), t.value = !t.value);
    }
    return ke(() => {
      e.root && c();
    }), () => i("div", {
      class: "ins-node"
    }, [i("div", {
      class: "ins-row",
      style: {
        paddingLeft: e.depth * 14 + "px"
      },
      onClick: u
    }, [i("span", {
      class: "ins-twist"
    }, [r.value ? t.value ? "▾" : "▸" : "·"]), i("span", {
      class: "ins-key"
    }, [e.label]), i("span", {
      class: "ins-type"
    }, [o.value]), i("span", {
      class: "ins-val"
    }, [l.value]), n.value && i("span", {
      class: "ins-load"
    }, [x("…")])]), t.value && a.value ? a.value.map((s) => i(ka, {
      key: s.accessor,
      inspect: e.inspect,
      label: s.key,
      expr: e.expr + s.accessor,
      type: s.type,
      value: s.value,
      expandable: s.expandable,
      depth: e.depth + 1
    }, null)) : null]);
  }
}), hn = /* @__PURE__ */ H({
  name: "PanelLocals",
  setup() {
    const e = N(q), t = N(O, P(() => Q)), n = f(!1), a = f(""), o = f(""), l = (r, c) => {
      r.trim() && (a.value = r, o.value = c, n.value = !0);
    };
    return () => {
      var r, c, u;
      return i("div", {
        class: "pnl"
      }, [i("div", {
        class: "pnl-body"
      }, [i("div", {
        class: "d-flex align-center",
        style: {
          gap: "4px"
        }
      }, [i(K, A({
        modelValue: e.evalExpr.value
      }, {
        "onUpdate:modelValue": (s) => e.evalExpr.value = s
      }, {
        label: t.value.evaluate,
        density: "compact",
        variant: "outlined",
        hideDetails: !0,
        onKeyup: (s) => s.key === "Enter" && e.doEval()
      }), null), i(y, {
        size: "small",
        variant: "tonal",
        disabled: !e.stopped.value,
        onClick: () => e.doEval()
      }, {
        default: () => [x("Eval")]
      }), i(y, {
        size: "x-small",
        variant: "text",
        icon: "mdi-file-tree-outline",
        title: t.value.inspectValue,
        disabled: !e.evalExpr.value.trim(),
        onClick: () => l(e.evalExpr.value, e.evalExpr.value)
      }, null)]), e.evalOut.value && i("pre", {
        class: "pnl-out"
      }, [e.evalOut.value]), i("div", {
        class: "text-caption text-medium-emphasis mt-2 mb-1"
      }, [t.value.locals.toUpperCase()]), i("ul", {
        class: "pnl-list"
      }, [(((r = e.snap.value) == null ? void 0 : r.locals) ?? []).map((s, m) => i("li", {
        key: m,
        class: "pnl-local"
      }, [i("span", {
        class: "pnl-ellipsis"
      }, [s.name, x(" = "), s.value, x(" "), i("span", {
        class: "text-medium-emphasis"
      }, [x("("), s.type, x(")")])]), i(y, {
        size: "x-small",
        variant: "text",
        icon: "mdi-file-tree-outline",
        title: t.value.inspectValue,
        onClick: () => l(s.name, s.name)
      }, null)])), !((u = (c = e.snap.value) == null ? void 0 : c.locals) != null && u.length) && i("li", {
        class: "text-medium-emphasis"
      }, [x("(none)")])])]), i(ce, A({
        modelValue: n.value
      }, {
        "onUpdate:modelValue": (s) => n.value = s
      }, {
        maxWidth: "720",
        scrollable: !0
      }), {
        default: () => [i(de, null, {
          default: () => [i(ue, {
            class: "text-subtitle-1"
          }, {
            default: () => [x("Inspect — "), o.value]
          }), i(se, {
            style: {
              maxHeight: "60vh",
              overflow: "auto"
            }
          }, {
            default: () => [n.value && i(ka, {
              key: a.value,
              inspect: e.inspectFn,
              label: o.value,
              expr: a.value,
              root: !0
            }, null)]
          }), i(re, null, {
            default: () => [i(Ie, null, null), i(y, {
              onClick: () => n.value = !1
            }, {
              default: () => [t.value.close]
            })]
          })]
        })]
      })]);
    };
  }
}), Cn = /* @__PURE__ */ H({
  name: "PanelOutput",
  setup() {
    const e = N(q), t = N(O, P(() => Q));
    return () => {
      var a;
      const n = e.runRes.value;
      return i("div", {
        class: "pnl"
      }, [i("div", {
        class: "pnl-body"
      }, [n && i(Se, null, [n.stdout && i("pre", {
        class: "pnl-out"
      }, [n.stdout]), n.stderr && i("pre", {
        class: "pnl-out pnl-out--err"
      }, [n.stderr]), n.ok && n.result && i("div", {
        class: "pnl-return"
      }, [x("↩ "), n.result]), (n.diagnostics ?? []).map((o, l) => i("div", {
        key: l,
        class: "pnl-diag"
      }, [o.line, x(":"), o.column, x(" "), o.message]))]), e.dbgOutput.value && i("pre", {
        class: "pnl-out"
      }, [e.dbgOutput.value]), (((a = e.snap.value) == null ? void 0 : a.diagnostics) ?? []).map((o, l) => i("div", {
        key: "s" + l,
        class: "pnl-diag"
      }, [o.line, x(":"), o.column, x(" "), o.message])), !n && !e.dbgOutput.value && i("div", {
        class: "text-medium-emphasis"
      }, [t.value.runToSeeOutput])])]);
    };
  }
});
function Sn(e) {
  const t = e.replace(/^\/+/, ""), n = t.lastIndexOf("/");
  return n === -1 ? "" : t.slice(0, n);
}
function kt(e, t) {
  const n = e.replace(/\/+$/, "") + "/" + t.replace(/^\/+/, ""), a = /^([a-z][a-z0-9+.-]*:\/\/|\/\/|\/)/i.exec(n), o = a ? a[1] : "", l = [];
  for (const r of n.slice(o.length).split("/"))
    r === "" || r === "." || (r === ".." ? l.pop() : l.push(r));
  return o + l.join("/");
}
function xn(e, t, n) {
  return !e || e.startsWith("#") || e.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(e) ? null : e.startsWith("/") ? kt(t, e) : kt(n, e);
}
function lt(e, t, n) {
  if (!e || typeof DOMParser > "u") return e;
  const a = n ? n(t) : "doc", o = Sn(t), l = o ? kt(a, o) : a, r = new DOMParser().parseFromString(e, "text/html");
  for (const c of ["src", "href"])
    r.querySelectorAll(`[${c}]`).forEach((u) => {
      const s = xn(u.getAttribute(c) ?? "", a, l);
      s !== null && u.setAttribute(c, s);
    });
  return r.body.innerHTML;
}
function yn(e) {
  return e.endsWith(".gadx") ? "gadx" : e.endsWith(".gadt") ? "gadTemplate" : "gad";
}
const bn = {
  gad: "DOCS",
  html: "HTML",
  markdown: "MARKDOWN",
  image: "IMAGE",
  none: "PREVIEW"
}, Pn = /* @__PURE__ */ H({
  name: "PanelDocs",
  setup() {
    const e = N(q), t = N(O, P(() => Q)), n = f(""), a = f(""), o = f(!1);
    let l;
    async function r() {
      if (!(e.docKind.value !== "gad" || !e.openPath.value)) {
        o.value = !0;
        try {
          const s = await e.api.docGen(e.source.value, yn(e.openPath.value), "render-html");
          n.value = s.ok ? s.html ?? "" : "", a.value = s.ok ? "" : s.error ?? "";
        } catch (s) {
          n.value = "", a.value = s instanceof Error ? s.message : String(s);
        } finally {
          o.value = !1;
        }
      }
    }
    const c = async () => {
      await e.refreshDoc(), await r();
    };
    ke(c), fe(() => clearTimeout(l)), Y(() => e.openPath.value, c), Y(() => e.source.value, () => {
      e.docKind.value === "gad" && (clearTimeout(l), l = setTimeout(r, 500));
    });
    const u = (s) => {
      var C;
      const m = (C = s.target.closest("[data-src-pos]")) == null ? void 0 : C.getAttribute("data-src-pos");
      if (!m) return;
      const [h] = m.split(",").map(Number);
      h && e.goto(h);
    };
    return () => i("div", {
      class: "pnl"
    }, [i("div", {
      class: "pnl-head"
    }, [i("span", {
      class: "text-caption font-weight-medium"
    }, [bn[e.docKind.value]]), i(y, {
      size: "x-small",
      variant: "text",
      icon: "mdi-refresh",
      title: t.value.refresh,
      loading: o.value,
      onClick: c
    }, null)]), e.docKind.value === "html" ? i("iframe", {
      class: "pnl-body gad-ide__preview-frame",
      sandbox: "",
      srcdoc: e.docHtml.value,
      title: e.openPath.value
    }, null) : e.docKind.value === "image" ? i("div", {
      class: "pnl-body gad-ide__image"
    }, [e.imageUrl(e.openPath.value) ? i("img", {
      src: e.imageUrl(e.openPath.value),
      alt: e.openPath.value
    }, null) : i("span", {
      class: "text-medium-emphasis"
    }, [t.value.noImagePreview])]) : e.docKind.value === "gad" ? i("div", {
      class: "pnl-body gad-ide__doc",
      "data-ide-doc-gen": !0,
      onClick: u
    }, [a.value ? i("pre", {
      class: "text-error text-caption",
      style: {
        whiteSpace: "pre-wrap"
      }
    }, [a.value]) : n.value ? i("div", {
      class: "gp-doc-rendered",
      innerHTML: lt(n.value, e.openPath.value)
    }, null) : i("span", {
      class: "text-medium-emphasis"
    }, [t.value.noDocumentation])]) : i("div", {
      class: "pnl-body gad-ide__doc",
      innerHTML: lt(e.docHtml.value, e.openPath.value)
    }, null)]);
  }
}), Gn = {
  class: { icon: "mdi-alpha-c-circle", color: "#3592c4" },
  mixin: { icon: "mdi-alpha-m-circle", color: "#26a69a" },
  type: { icon: "mdi-alpha-t-circle", color: "#9876aa" },
  interface: { icon: "mdi-alpha-i-circle", color: "#62b543" },
  enum: { icon: "mdi-alpha-e-circle", color: "#e5932c" },
  func: { icon: "mdi-alpha-f-circle", color: "#c75450" },
  met: { icon: "mdi-alpha-f-circle-outline", color: "#c75450" },
  method: { icon: "mdi-alpha-m-circle-outline", color: "#c75450" },
  new: { icon: "mdi-alpha-n-circle-outline", color: "#c75450" },
  property: { icon: "mdi-alpha-p-circle-outline", color: "#b08b2c" },
  field: { icon: "mdi-alpha-f-box-outline", color: "#e5932c" },
  const: { icon: "mdi-alpha-c-box-outline", color: "#9876aa" },
  var: { icon: "mdi-alpha-v-box-outline", color: "#3592c4" },
  value: { icon: "mdi-circle-small", color: "#e5932c" },
  overload: { icon: "mdi-function-variant", color: "#c75450" }
};
function Zn(e) {
  return Gn[e] ?? { icon: "mdi-tag-outline", color: "currentColor" };
}
const An = H({
  name: "StructureTree",
  props: {
    symbols: { type: Array, default: () => [] },
    /** Called with the declaration clicked. */
    onNavigate: { type: Function, default: void 0 },
    /** What it says when there is nothing. */
    emptyText: { type: String, default: "No declarations." }
  },
  setup(e) {
    const t = Ce({}), n = (a, o, l) => {
      const r = a.children ?? [], c = !t[o], { icon: u, color: s } = Zn(a.kind), m = ie(
        "div",
        {
          class: "gad-structure__row",
          title: `${a.kind} ${a.name}${a.detail ? " " + a.detail : ""} — ${a.line}:${a.column}`,
          style: {
            display: "flex",
            alignItems: "center",
            gap: "4px",
            cursor: "pointer",
            padding: `1px 6px 1px ${6 + l * 14}px`,
            whiteSpace: "nowrap",
            fontSize: "13px"
          },
          onClick: () => {
            var h;
            return (h = e.onNavigate) == null ? void 0 : h.call(e, a);
          }
        },
        [
          ie(
            "span",
            {
              style: { width: "16px", display: "inline-flex", justifyContent: "center", flex: "0 0 16px" },
              onClick: (h) => {
                r.length && (h.stopPropagation(), t[o] = c);
              }
            },
            r.length > 0 ? [ie($, { size: "16" }, () => c ? "mdi-chevron-down" : "mdi-chevron-right")] : []
          ),
          ie($, { size: "16", style: { color: s } }, () => u),
          ie("span", a.name),
          a.detail ? ie("span", { class: "text-medium-emphasis", style: { overflow: "hidden", textOverflow: "ellipsis" } }, a.detail) : null
        ]
      );
      return ie("div", { key: o }, [m, ...c ? r.map((h, C) => n(h, `${o}/${C}:${h.name}`, l + 1)) : []]);
    };
    return () => ie(
      "div",
      { class: "gad-structure", style: { overflow: "auto", paddingBlock: "4px" } },
      e.symbols.length === 0 ? [ie("div", { class: "text-medium-emphasis", style: { padding: "8px", fontSize: "13px" } }, e.emptyText)] : e.symbols.map((a, o) => n(a, `${o}:${a.name}`, 0))
    );
  }
}), Mn = /* @__PURE__ */ H({
  name: "PanelStructure",
  setup() {
    const e = N(q), t = N(O, P(() => Q)), n = f([]), a = f("");
    let o;
    async function l() {
      const c = e.api.symbols;
      if (!c || !e.openPath.value) {
        n.value = [];
        return;
      }
      try {
        n.value = await c(e.source.value, e.openPath.value), a.value = "";
      } catch (u) {
        a.value = u instanceof Error ? u.message : String(u);
      }
    }
    const r = () => {
      clearTimeout(o), o = setTimeout(l, 400);
    };
    return ke(l), fe(() => clearTimeout(o)), Y(() => e.openPath.value, l), Y(() => e.source.value, r), () => i("div", {
      class: "pnl"
    }, [i("div", {
      class: "pnl-head"
    }, [i("span", {
      class: "text-caption font-weight-medium"
    }, [t.value.structure.toUpperCase()]), i(y, {
      size: "x-small",
      variant: "text",
      icon: "mdi-refresh",
      title: t.value.refresh,
      onClick: l
    }, null)]), i("div", {
      class: "pnl-body",
      style: {
        padding: 0
      }
    }, [e.api.symbols ? i(An, {
      symbols: n.value,
      emptyText: a.value || t.value.noDeclarations,
      onNavigate: (c) => e.goto(c.line)
    }, null) : i("div", {
      class: "text-medium-emphasis",
      style: {
        padding: "8px"
      }
    }, [t.value.noStructure])])]);
  }
}), kn = /* @__PURE__ */ H({
  name: "PanelBreakpoints",
  setup() {
    const e = N(q), t = N(O, P(() => Q)), n = f("current"), a = (o, l) => {
      const r = e.bpMetaFor(o)[l] || {};
      return i("div", {
        key: o + ":" + l,
        class: ["bp-row", {
          "bp-row--off": r.disabled
        }]
      }, [i("span", {
        class: "bp-entry",
        title: t.value.goToLine,
        onClick: () => e.gotoFileLine(o, l)
      }, [i($, {
        size: "14",
        color: "error",
        class: "mr-1"
      }, {
        default: () => [x("mdi-circle")]
      }), n.value === "all" ? o + ":" + l : "line " + l, r.condition ? i("em", {
        class: "bp-cond"
      }, [x(" if "), r.condition]) : null]), i("span", {
        class: "bp-actions"
      }, [i(y, {
        size: "x-small",
        variant: "text",
        icon: "mdi-pencil-outline",
        title: t.value.editCondition,
        onClick: () => e.openBpCondition(o, l)
      }, null), i(y, {
        size: "x-small",
        variant: "text",
        icon: "mdi-close",
        title: t.value.remove,
        onClick: () => e.removeBreakpoint(o, l)
      }, null)])]);
    };
    return () => {
      const o = e.openPath.value, l = e.allBreakpoints();
      return i("div", {
        class: "pnl"
      }, [i(Aa, A({
        modelValue: n.value
      }, {
        "onUpdate:modelValue": (r) => n.value = r
      }, {
        density: "compact"
      }), {
        default: () => [i(Ae, {
          value: "current"
        }, {
          default: () => [t.value.currentFile]
        }), i(Ae, {
          value: "all"
        }, {
          default: () => [t.value.all]
        })]
      }), i("div", {
        class: "pnl-body"
      }, [n.value === "current" ? o ? e.bpFor(o).length ? e.bpFor(o).map((r) => a(o, r)) : i("div", {
        class: "text-medium-emphasis"
      }, [x("No breakpoints in "), o.split("/").pop(), x(".")]) : i("div", {
        class: "text-medium-emphasis"
      }, [t.value.noFileOpen]) : Object.keys(l).length ? Object.entries(l).flatMap(([r, c]) => c.map((u) => a(r, u))) : i("div", {
        class: "text-medium-emphasis"
      }, [t.value.noBreakpoints])])]);
    };
  }
}), Bn = /* @__PURE__ */ H({
  name: "BreakpointConditionDialog",
  props: {
    modelValue: {
      type: Boolean,
      required: !0
    },
    line: {
      type: Number,
      default: 0
    },
    initial: {
      type: Object,
      default: () => ({})
    }
  },
  emits: {
    "update:modelValue": (e) => !0,
    save: (e) => !0
  },
  setup(e, {
    emit: t
  }) {
    const n = N(O, P(() => Q)), a = f(e.initial.condition ?? ""), o = f(!!e.initial.disabled);
    Y(() => e.modelValue, (r) => {
      r && (a.value = e.initial.condition ?? "", o.value = !!e.initial.disabled);
    });
    function l() {
      t("save", {
        condition: a.value.trim() || void 0,
        disabled: o.value
      }), t("update:modelValue", !1);
    }
    return () => i(ce, A({
      modelValue: e.modelValue
    }, {
      "onUpdate:modelValue": (r) => t("update:modelValue", r)
    }, {
      maxWidth: "440"
    }), {
      default: () => [i(de, null, {
        default: () => [i(ue, null, {
          default: () => [x("Breakpoint · line "), e.line]
        }), i(se, null, {
          default: () => [i(K, A({
            modelValue: a.value
          }, {
            "onUpdate:modelValue": (r) => a.value = r
          }, {
            label: n.value.condition,
            hint: n.value.conditionHint,
            persistentHint: !0,
            density: "compact",
            variant: "outlined",
            autofocus: !0,
            onKeyup: (r) => r.key === "Enter" && l()
          }), null), i(Ze, A({
            modelValue: o.value
          }, {
            "onUpdate:modelValue": (r) => o.value = !!r
          }, {
            label: n.value.disabled,
            density: "compact",
            hideDetails: !0,
            class: "mt-2"
          }), null)]
        }), i(re, null, {
          default: () => [i(Ie, null, null), i(y, {
            onClick: () => t("update:modelValue", !1)
          }, {
            default: () => [n.value.cancel]
          }), i(y, {
            color: "primary",
            onClick: l
          }, {
            default: () => [n.value.save]
          })]
        })]
      })]
    });
  }
});
function jn(e) {
  return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !ua(e);
}
const Gt = [["array-item-in-new-line", "arrayItemNewLine"], ["dict-item-in-new-line", "dictItemNewLine"], ["call-params-in-new-line", "callParamsNewLine"]], Dn = /* @__PURE__ */ H({
  name: "SettingsDialog",
  props: {
    modelValue: {
      type: Boolean,
      required: !0
    },
    config: {
      type: Object,
      required: !0
    },
    panels: {
      type: Array,
      default: () => []
    },
    onTogglePanel: {
      type: Function,
      required: !0
    },
    /** the tabs shown (panels, formatter, transpile, template); none: all */
    tabs: {
      type: Array,
      default: () => []
    }
  },
  emits: {
    "update:modelValue": (e) => !0,
    save: (e) => !0
  },
  setup(e, {
    emit: t
  }) {
    const n = N(O, P(() => Q)), a = (p) => !e.tabs.length || e.tabs.includes(p), o = f(e.tabs[0] ?? "panels"), l = (p) => e.config[p] || {}, r = l("fmt"), c = l("transpile"), u = l("template"), s = Ce(Object.fromEntries(Gt.map(([p]) => [p, r[p] === !0]))), m = f(r.format === !0), h = f(String(r["max-columns"] ?? "")), C = f(r.backup === !0), M = f(String(c.writeFunc ?? "")), W = f(String(c.rawStrFuncStart ?? "")), D = f(String(c.rawStrFuncEnd ?? "")), Z = f(String(u.start_delimiter ?? "")), B = f(String(u.end_delimiter ?? ""));
    function E() {
      const p = {
        ...r
      };
      for (const [te] of Gt)
        s[te] ? p[te] = !0 : delete p[te];
      m.value ? p.format = !0 : delete p.format;
      const b = parseInt(h.value, 10);
      Number.isFinite(b) && b > 0 ? p["max-columns"] = b : delete p["max-columns"], C.value ? p.backup = !0 : delete p.backup;
      const G = {
        ...c
      }, V = (te, le, U) => {
        U.trim() === "" ? delete te[le] : te[le] = U;
      };
      V(G, "writeFunc", M.value), V(G, "rawStrFuncStart", W.value), V(G, "rawStrFuncEnd", D.value);
      const R = {
        ...u
      };
      Z.value === "" ? delete R.start_delimiter : R.start_delimiter = Z.value, B.value === "" ? delete R.end_delimiter : R.end_delimiter = B.value;
      const F = {
        ...e.config,
        fmt: p
      };
      Object.keys(G).length > 0 ? F.transpile = G : delete F.transpile, Object.keys(R).length > 0 ? F.template = R : delete F.template, t("save", F), t("update:modelValue", !1);
    }
    const w = (p) => ({
      modelValue: p.value,
      "onUpdate:modelValue": (b) => p.value = b
    });
    return () => {
      let p;
      return i(ce, A({
        modelValue: e.modelValue
      }, {
        "onUpdate:modelValue": (b) => t("update:modelValue", b)
      }, {
        maxWidth: "560"
      }), {
        default: () => [i(de, null, {
          default: () => [i(ue, null, {
            default: () => [n.value.settings]
          }), i(Aa, A({
            modelValue: o.value
          }, {
            "onUpdate:modelValue": (b) => o.value = b
          }), {
            default: () => [a("panels") && i(Ae, {
              value: "panels"
            }, {
              default: () => [n.value.panels]
            }), a("formatter") && i(Ae, {
              value: "formatter"
            }, {
              default: () => [n.value.formatter]
            }), a("transpile") && i(Ae, {
              value: "transpile"
            }, {
              default: () => [n.value.transpile]
            }), a("template") && i(Ae, {
              value: "template"
            }, {
              default: () => [n.value.template]
            })]
          }), i(se, null, {
            default: () => [i(dn, A({
              modelValue: o.value
            }, {
              "onUpdate:modelValue": (b) => o.value = b
            }), {
              default: () => [i(_e, {
                value: "panels"
              }, jn(p = e.panels.map((b) => i(Ze, A({
                key: b.id,
                modelValue: b.visible
              }, {
                "onUpdate:modelValue": (G) => e.onTogglePanel(b.id, !!G)
              }, {
                label: b.label,
                density: "compact",
                hideDetails: !0
              }), null))) ? p : {
                default: () => [p]
              }), i(_e, {
                value: "formatter"
              }, {
                default: () => [i(Ze, A({
                  modelValue: m.value
                }, {
                  "onUpdate:modelValue": (b) => m.value = !!b
                }, {
                  label: n.value.forceMultiline,
                  density: "compact",
                  hideDetails: !0
                }), null), i(K, A({
                  modelValue: h.value
                }, {
                  "onUpdate:modelValue": (b) => h.value = b
                }, {
                  label: n.value.maxColumns,
                  type: "number",
                  density: "compact",
                  hideDetails: !0
                }), null), Gt.map(([b, G]) => i(Ze, A({
                  key: b,
                  modelValue: s[b]
                }, {
                  "onUpdate:modelValue": (V) => s[b] = !!V
                }, {
                  label: n.value[G],
                  density: "compact",
                  hideDetails: !0
                }), null)), i(Ze, A({
                  modelValue: C.value
                }, {
                  "onUpdate:modelValue": (b) => C.value = !!b
                }, {
                  label: n.value.keepBackup,
                  density: "compact",
                  hideDetails: !0
                }), null)]
              }), i(_e, {
                value: "transpile"
              }, {
                default: () => [i(K, A(w(M), {
                  label: "writeFunc",
                  density: "compact",
                  variant: "outlined",
                  hideDetails: !0,
                  class: "mb-2"
                }), null), i(K, A(w(W), {
                  label: "rawStrFuncStart",
                  density: "compact",
                  variant: "outlined",
                  hideDetails: !0,
                  class: "mb-2"
                }), null), i(K, A(w(D), {
                  label: "rawStrFuncEnd",
                  density: "compact",
                  variant: "outlined",
                  hideDetails: !0
                }), null)]
              }), i(_e, {
                value: "template"
              }, {
                default: () => [i(K, A(w(Z), {
                  label: "start_delimiter",
                  density: "compact",
                  variant: "outlined",
                  hideDetails: !0,
                  class: "mb-2"
                }), null), i(K, A(w(B), {
                  label: "end_delimiter",
                  density: "compact",
                  variant: "outlined",
                  hideDetails: !0
                }), null)]
              })]
            })]
          }), i(re, null, {
            default: () => [i(Ie, null, null), i(y, {
              onClick: () => t("update:modelValue", !1)
            }, {
              default: () => [n.value.cancel]
            }), i(y, {
              color: "primary",
              onClick: E
            }, {
              default: () => [n.value.save]
            })]
          })]
        })]
      });
    };
  }
}), zn = /* @__PURE__ */ H({
  name: "RunProfileDialog",
  props: {
    modelValue: {
      type: Boolean,
      required: !0
    },
    /** Default file path for a new profile (the open file). */
    defaultPath: {
      type: String,
      default: ""
    }
  },
  emits: {
    "update:modelValue": (e) => !0,
    create: (e) => !0
  },
  setup(e, {
    emit: t
  }) {
    const n = N(O, P(() => Q)), a = f(""), o = f(e.defaultPath), l = f([]), r = f(""), c = () => /\.gadx$/i.test(o.value);
    Y(() => e.modelValue, (s) => {
      s && (o.value = e.defaultPath, a.value || (a.value = e.defaultPath.split("/").pop() ?? "profile"));
    });
    function u() {
      const s = {
        name: a.value.trim() || (o.value.split("/").pop() ?? "profile"),
        path: o.value,
        args: [...l.value]
      };
      c() && r.value && (s.tagEncode = r.value), t("create", s), t("update:modelValue", !1), a.value = "", l.value = [], r.value = "";
    }
    return () => i(ce, A({
      modelValue: e.modelValue
    }, {
      "onUpdate:modelValue": (s) => t("update:modelValue", s)
    }, {
      maxWidth: "520"
    }), {
      default: () => [i(de, null, {
        default: () => [i(ue, null, {
          default: () => [n.value.newRunProfile]
        }), i(se, null, {
          default: () => [i(K, A({
            modelValue: a.value
          }, {
            "onUpdate:modelValue": (s) => a.value = s
          }, {
            label: n.value.name,
            density: "compact",
            variant: "outlined",
            class: "mb-2",
            hideDetails: !0
          }), null), i(K, A({
            modelValue: o.value
          }, {
            "onUpdate:modelValue": (s) => o.value = s
          }, {
            label: n.value.file,
            density: "compact",
            variant: "outlined",
            class: "mb-2",
            hideDetails: !0
          }), null), i(ln, A({
            modelValue: l.value
          }, {
            "onUpdate:modelValue": (s) => l.value = s
          }, {
            label: n.value.arguments,
            hint: n.value.argumentsHint,
            persistentHint: !0,
            multiple: !0,
            chips: !0,
            closableChips: !0,
            density: "compact",
            variant: "outlined"
          }), null), c() && i(Ve, A({
            modelValue: r.value
          }, {
            "onUpdate:modelValue": (s) => r.value = s ?? ""
          }, {
            items: [{
              title: n.value.renderHtml,
              value: ""
            }, {
              title: "JSON",
              value: "json"
            }, {
              title: "YAML",
              value: "yaml"
            }],
            label: n.value.gadxTagOutput,
            density: "compact",
            variant: "outlined",
            hideDetails: !0,
            class: "mt-2"
          }), null)]
        }), i(re, null, {
          default: () => [i(Ie, null, null), i(y, {
            onClick: () => t("update:modelValue", !1)
          }, {
            default: () => [n.value.cancel]
          }), i(y, {
            color: "primary",
            disabled: !o.value.trim(),
            onClick: u
          }, {
            default: () => [n.value.create]
          })]
        })]
      })]
    });
  }
}), Hn = /* @__PURE__ */ H({
  name: "PromptDialog",
  props: {
    request: {
      type: Object,
      default: null
    }
  },
  emits: {
    done: () => !0
  },
  setup(e, {
    emit: t
  }) {
    const n = N(O, P(() => Q)), a = f("");
    Y(() => e.request, (l) => {
      l && (a.value = l.initial);
    });
    const o = (l) => {
      var r;
      (r = e.request) == null || r.resolve(l ? a.value.trim() : null), t("done");
    };
    return () => i(ce, A({
      modelValue: !!e.request
    }, {
      "onUpdate:modelValue": (l) => {
        l || o(!1);
      }
    }, {
      maxWidth: "420"
    }), {
      default: () => [i(de, null, {
        default: () => [i(ue, null, {
          default: () => {
            var l;
            return [(l = e.request) == null ? void 0 : l.title];
          }
        }), i(se, null, {
          default: () => {
            var l;
            return [i(K, A({
              modelValue: a.value
            }, {
              "onUpdate:modelValue": (r) => a.value = r
            }, {
              label: (l = e.request) == null ? void 0 : l.label,
              density: "compact",
              variant: "outlined",
              autofocus: !0,
              hideDetails: !0,
              onKeyup: (r) => r.key === "Enter" && o(!0)
            }), null)];
          }
        }), i(re, null, {
          default: () => [i(Ie, null, null), i(y, {
            onClick: () => o(!1)
          }, {
            default: () => [n.value.cancel]
          }), i(y, {
            color: "primary",
            onClick: () => o(!0)
          }, {
            default: () => [n.value.ok]
          })]
        })]
      })]
    });
  }
}), En = /* @__PURE__ */ H({
  name: "ConfirmDialog",
  props: {
    request: {
      type: Object,
      default: null
    }
  },
  emits: {
    done: () => !0
  },
  setup(e, {
    emit: t
  }) {
    const n = N(O, P(() => Q)), a = (o) => {
      var l;
      (l = e.request) == null || l.resolve(o), t("done");
    };
    return () => i(ce, A({
      modelValue: !!e.request
    }, {
      "onUpdate:modelValue": (o) => {
        o || a(!1);
      }
    }, {
      maxWidth: "420"
    }), {
      default: () => [i(de, null, {
        default: () => [i(ue, null, {
          default: () => {
            var o;
            return [(o = e.request) == null ? void 0 : o.title];
          }
        }), i(se, {
          style: "white-space: pre-line"
        }, {
          default: () => {
            var o;
            return [(o = e.request) == null ? void 0 : o.message];
          }
        }), i(re, null, {
          default: () => [i(Ie, null, null), i(y, {
            onClick: () => a(!1)
          }, {
            default: () => [n.value.cancel]
          }), i(y, {
            color: "primary",
            onClick: () => a(!0)
          }, {
            default: () => [n.value.ok]
          })]
        })]
      })]
    });
  }
}), Nn = /* @__PURE__ */ H({
  name: "UrlImportDialog",
  props: {
    modelValue: {
      type: Boolean,
      required: !0
    },
    /** Download progress percent (0–100), or -1 for indeterminate. */
    progress: {
      type: Number,
      default: 0
    }
  },
  emits: {
    "update:modelValue": (e) => !0,
    import: (e, t, n) => !0
  },
  setup(e, {
    emit: t
  }) {
    const n = N(q), a = N(O, P(() => Q)), o = f(""), l = f(!0), r = f(!1), c = f(""), u = f(""), s = f(!1), m = P(() => /\.(zip|tar|tar\.gz|tgz)(\?|#|$)/i.test(o.value));
    async function h() {
      if (o.value.trim()) {
        r.value = !0, c.value = "";
        try {
          await t("import", o.value.trim(), m.value && l.value && n.canExtract.value, u.value), t("update:modelValue", !1), o.value = "";
        } catch (C) {
          c.value = String(C);
        } finally {
          r.value = !1;
        }
      }
    }
    return () => i(ce, A({
      modelValue: e.modelValue
    }, {
      "onUpdate:modelValue": (C) => t("update:modelValue", C)
    }, {
      maxWidth: "520"
    }), {
      default: () => [i(de, null, {
        default: () => [i(ue, null, {
          default: () => [a.value.importFromUrl]
        }), i(se, null, {
          default: () => [i(K, A({
            modelValue: o.value
          }, {
            "onUpdate:modelValue": (C) => o.value = C
          }, {
            label: a.value.url,
            placeholder: "https://example.com/file.gad",
            density: "compact",
            variant: "outlined",
            autofocus: !0,
            hideDetails: !0,
            onKeyup: (C) => C.key === "Enter" && h()
          }), null), m.value && n.canExtract.value && i(Za, A({
            modelValue: l.value
          }, {
            "onUpdate:modelValue": (C) => l.value = !!C
          }, {
            label: a.value.extractArchive,
            density: "compact",
            hideDetails: !0,
            class: "mt-2",
            color: "primary"
          }), null), i("div", {
            class: "d-flex align-center mt-2",
            style: {
              gap: "4px"
            }
          }, [i(K, {
            modelValue: u.value || "/ (root)",
            label: a.value.targetFolder,
            density: "compact",
            variant: "outlined",
            readonly: !0,
            hideDetails: !0,
            onClick: () => s.value = !s.value
          }, null), i(y, {
            size: "small",
            variant: "text",
            icon: "mdi-folder-search-outline",
            title: a.value.chooseFolder,
            onClick: () => s.value = !s.value
          }, null)]), s.value && i("div", {
            class: "dirtree-box mt-1"
          }, [i(zt, {
            root: n.tree.value,
            selected: u.value,
            onSelect: (C) => {
              u.value = C, s.value = !1;
            }
          }, null)]), r.value && i("div", {
            class: "mt-3"
          }, [i(on, {
            modelValue: e.progress < 0 ? void 0 : e.progress,
            indeterminate: e.progress < 0,
            color: "primary",
            height: "6",
            rounded: !0
          }, null), e.progress >= 0 && i("div", {
            class: "text-caption text-center mt-1"
          }, [e.progress, x("%")])]), c.value && i("div", {
            class: "pnl-diag mt-2"
          }, [c.value])]
        }), i(re, null, {
          default: () => [i(Ie, null, null), i(y, {
            onClick: () => t("update:modelValue", !1)
          }, {
            default: () => [a.value.cancel]
          }), i(y, {
            color: "primary",
            loading: r.value,
            disabled: !o.value.trim(),
            onClick: h
          }, {
            default: () => [a.value.importAction]
          })]
        })]
      })]
    });
  }
}), Wn = /* @__PURE__ */ H({
  name: "MoveDialog",
  setup() {
    const e = N(q), t = N(O, P(() => Q)), n = f("");
    Y(() => e.moveReq.value, (o) => {
      o && (n.value = o.path.includes("/") ? o.path.slice(0, o.path.lastIndexOf("/")) : "");
    });
    const a = (o) => {
      var l;
      return (l = e.moveReq.value) == null ? void 0 : l.resolve(o);
    };
    return () => i(ce, A({
      modelValue: !!e.moveReq.value
    }, {
      "onUpdate:modelValue": (o) => !o && a(null)
    }, {
      maxWidth: "480"
    }), {
      default: () => [i(de, null, {
        default: () => [i(ue, null, {
          default: () => {
            var o;
            return [x("Move "), (o = e.moveReq.value) == null ? void 0 : o.path];
          }
        }), i(se, null, {
          default: () => [i("div", {
            class: "text-caption mb-1"
          }, [x("To the folder: "), n.value || "/ (root)"]), i("div", {
            class: "dirtree-box"
          }, [i(zt, {
            root: e.tree.value,
            selected: n.value,
            onSelect: (o) => n.value = o
          }, null)])]
        }), i(re, null, {
          default: () => [i(Ie, null, null), i(y, {
            variant: "text",
            onClick: () => a(null)
          }, {
            default: () => [t.value.cancel]
          }), i(y, {
            color: "primary",
            variant: "flat",
            onClick: () => a(n.value)
          }, {
            default: () => [t.value.move]
          })]
        })]
      })]
    });
  }
}), wn = Symbol("gad-ide-extra-panels"), Ba = Symbol("gad-ide-extra-panel-expand");
function Rn(e) {
  return /* @__PURE__ */ H({
    name: "PanelExtra_" + e.id.replace(/\W/g, "_"),
    props: {
      // dockview's: { params, api, containerApi }
      params: {
        type: Object,
        required: !0
      }
    },
    setup(t) {
      const n = f(!1), a = () => n.value = t.params.api.isMaximized();
      let o;
      return ke(() => {
        a(), o = t.params.containerApi.onDidMaximizedGroupChange(a);
      }), fe(() => o == null ? void 0 : o.dispose()), We(Ba, {
        maximized: n,
        toggle: () => {
          t.params.api.isMaximized() ? t.params.api.exitMaximized() : t.params.api.maximize(), a();
        },
        expandTitle: e.expandTitle ?? "Expand",
        collapseTitle: e.collapseTitle ?? "Restore"
      }), () => i("div", {
        class: "gad-ide__extra",
        "data-extra-panel": e.id
      }, [i("div", {
        class: "gad-ide__extra-body"
      }, [ie(e.component, e.props ?? {})]), !e.headerExpand && !e.tabExpand && i(Vn, {
        class: "gad-ide__extra-expand",
        variant: "tonal"
      }, null)]);
    }
  });
}
const Vn = /* @__PURE__ */ H({
  name: "ExpandButton",
  props: {
    variant: {
      type: String,
      default: "text"
    }
  },
  setup(e) {
    const t = N(Ba, null);
    return () => t && i(y, {
      size: "x-small",
      variant: e.variant,
      icon: t.maximized.value ? "mdi-arrow-collapse" : "mdi-arrow-expand",
      title: t.maximized.value ? t.collapseTitle : t.expandTitle,
      "data-extra-expand": t.maximized.value ? "collapse" : "expand",
      onClick: t.toggle
    }, null);
  }
});
function Tn(e, t) {
  return /* @__PURE__ */ H({
    name: "PanelTab",
    props: {
      // dockview's: { params, api, containerApi }
      params: {
        type: Object,
        required: !0
      }
    },
    setup(n) {
      const a = n.params.api, o = f(a.title ?? ""), l = f(a.isMaximized()), r = [a.onDidTitleChange((s) => o.value = s.title), n.params.containerApi.onDidMaximizedGroupChange(() => l.value = a.isMaximized())];
      fe(() => r.forEach((s) => s.dispose()));
      const c = (s) => ({
        onPointerdown: (m) => m.preventDefault(),
        onClick: (m) => {
          m.preventDefault(), m.stopPropagation(), s();
        }
      }), u = () => {
        a.isMaximized() ? a.exitMaximized() : a.maximize(), l.value = a.isMaximized();
      };
      return () => i("div", {
        class: "dv-default-tab",
        "data-tab": a.id
      }, [i("div", {
        class: "dv-default-tab-content"
      }, [o.value]), e.has(a.id) && i("div", A({
        class: "dv-default-tab-action gad-ide__tab-expand",
        title: l.value ? t().restore : t().expand,
        "data-tab-expand": a.id,
        "data-maximized": l.value ? "true" : "false"
      }, c(u)), [i($, {
        size: "14",
        icon: l.value ? "mdi-arrow-collapse" : "mdi-arrow-expand"
      }, null)]), i("div", A({
        class: "dv-default-tab-action",
        "data-tab-close": a.id
      }, c(() => a.close())), [i($, {
        size: "14",
        icon: "mdi-close"
      }, null)])]);
    }
  });
}
function Ln(e, t) {
  let n;
  for (const a of e)
    (a === "" ? n === void 0 : t === a || t.startsWith(a + "/")) && (n === void 0 || a.length > n.length) && (n = a);
  return n;
}
function ja(e) {
  const t = $e([""]), n = f(null);
  e.api.gitRepos && e.api.gitRepos().then((c) => {
    c.length && (t.value = c);
  }).catch(() => {
  }), Y(() => e.openPath.value, () => {
    n.value = null;
  });
  const a = P(() => n.value !== null && t.value.includes(n.value) ? n.value : Ln(t.value, e.openPath.value) ?? t.value[0] ?? ""), o = P(() => e.api.gitFor ? e.api.gitFor(a.value) : e.api.git);
  return { repos: t, repo: a, choose: (c) => {
    n.value = c;
  }, api: o, rel: (c) => {
    const u = a.value;
    return u ? c.startsWith(u + "/") ? c.slice(u.length + 1) : "" : c;
  }, abs: (c) => a.value ? a.value + "/" + c : c };
}
const Da = /* @__PURE__ */ H({
  name: "RepoSelect",
  props: {
    git: {
      type: Object,
      required: !0
    },
    label: {
      type: String,
      default: "Repository"
    },
    workspace: {
      type: String,
      default: "The workspace"
    }
  },
  setup(e) {
    return () => e.git.repos.value.length > 1 ? i(Ve, A({
      class: "gad-ide__repo-select",
      density: "compact",
      variant: "outlined",
      hideDetails: !0,
      prependInnerIcon: "mdi-source-repository",
      style: "max-width: 260px; min-width: 160px",
      title: e.label,
      "aria-label": e.label,
      "data-repo-select": "",
      items: e.git.repos.value.map((t) => ({
        title: t || e.workspace,
        value: t
      })),
      modelValue: e.git.repo.value
    }, {
      "onUpdate:modelValue": (t) => e.git.choose(t)
    }), null) : null;
  }
}), Yn = /* @__PURE__ */ H({
  name: "PanelChanges",
  setup() {
    var o;
    const e = N(q), t = N(O, P(() => Q)), n = ((o = e.workspace.actions) == null ? void 0 : o.edit) ?? !0, a = ja(e);
    return () => i(Hi, {
      key: a.repo.value,
      api: a.api.value,
      dark: e.dark.value,
      readonly: !n || e.readonly.value,
      canCommit: !!e.workspace.gitCommit && n && !e.readonly.value,
      writes: e.writes.value,
      messages: t.value,
      onSaved: (l) => void e.refreshFile(a.abs(l))
    }, {
      actions: () => [i(Da, {
        git: a,
        label: t.value.repository,
        workspace: t.value.workspaceRepository
      }, null)]
    });
  }
}), Fn = /* @__PURE__ */ H({
  name: "PanelGit",
  setup() {
    const e = N(q), t = N(O, P(() => Q)), n = ja(e), a = N(ya, P(() => ""));
    return () => i(Ei, {
      key: n.repo.value,
      api: n.api.value,
      dark: e.dark.value,
      openPath: n.rel(e.openPath.value),
      messages: t.value,
      commit: a.value,
      onChanged: () => void e.filesChanged()
    }, {
      actions: () => [i(Da, {
        git: n,
        label: t.value.repository,
        workspace: t.value.workspaceRepository
      }, null)]
    });
  }
});
function Un(e, t) {
  return e === "right" ? t ? "mdi-chevron-right" : "mdi-chevron-left" : e === "left" ? t ? "mdi-chevron-left" : "mdi-chevron-right" : t ? "mdi-chevron-down" : "mdi-chevron-up";
}
function Ho(e) {
  return {
    id: e.id,
    label: e.label,
    icon: e.icon ?? "mdi-view-split-horizontal",
    side: e.strip ?? e.placement ?? "bottom",
    align: e.buttonAlign ?? "left",
    badge: e.badge,
    expand: e.expand ?? !0
  };
}
function Jn(e, t) {
  const n = { left: [], right: [], bottom: { start: [], end: [] } };
  for (const a of e)
    a.temporary && !t(a.id) || (a.side === "bottom" ? (a.align === "right" ? n.bottom.end : n.bottom.start).push(a) : n[a.side].push(a));
  return n;
}
function za(e) {
  return e == null || e === "" || e === 0 ? "" : String(e);
}
function Xn(e, t) {
  const n = Math.max(t - e.filter((r) => r.primary).length, 0), a = [], o = [];
  let l = 0;
  for (const r of e)
    r.primary ? a.push(r) : l < n ? (a.push(r), l++) : o.push(r);
  return o.length === 1 && a.push(o.pop()), { shown: a, more: o };
}
const Ha = { expand: "Expand", restore: "Restore", close: "Close", float: "Float" }, Qn = /* @__PURE__ */ H({
  name: "DockStrips",
  props: {
    /** the buttons, in their order (StripButton) */
    buttons: {
      type: Array,
      default: () => []
    },
    /** whether the panel id is open */
    isOpen: {
      type: Function,
      required: !0
    },
    /** the panel expanded over the others (its id), if any */
    maximized: {
      type: String,
      default: ""
    },
    titles: {
      type: Object,
      default: void 0
    },
    /** a button clicked: open the panel (show), or close it */
    onToggle: {
      type: Function,
      required: !0
    },
    /** the expand/restore of an open panel clicked */
    onExpand: {
      type: Function,
      default: void 0
    },
    /** the close of a temporary panel clicked: by default, onToggle(id, false) */
    onClose: {
      type: Function,
      default: void 0
    }
  },
  setup(e, {
    slots: t
  }) {
    const n = P(() => ({
      ...Ha,
      ...e.titles
    })), a = P(() => Jn(e.buttons, e.isOpen)), o = (l, r) => {
      const c = e.isOpen(l.id), u = e.maximized === l.id, s = za(l.badge);
      return i("span", {
        key: l.id,
        class: ["gad-ide__strip-item", {
          "gad-ide__strip-item--temporary": l.temporary
        }]
      }, [i("button", {
        type: "button",
        class: ["gad-ide__strip-btn", {
          "gad-ide__strip-btn--open": c
        }],
        title: l.label,
        disabled: l.disabled,
        "data-extra-open": l.id,
        "data-open": c ? "true" : "false",
        onClick: () => e.onToggle(l.id, !c)
      }, [i($, {
        size: "16",
        icon: l.icon
      }, null), i("span", {
        class: "gad-ide__strip-label"
      }, [l.label]), s && i("span", {
        class: "gad-ide__strip-badge",
        "data-strip-badge": l.id
      }, [s]), i($, {
        size: "14",
        icon: Un(r, c)
      }, null)]), c && (l.expand ?? !0) && e.onExpand && i("button", {
        type: "button",
        class: "gad-ide__strip-btn gad-ide__strip-expand",
        title: u ? n.value.restore : n.value.expand,
        "data-strip-expand": l.id,
        "data-maximized": u ? "true" : "false",
        onClick: () => e.onExpand(l.id)
      }, [i($, {
        size: "14",
        icon: u ? "mdi-arrow-collapse" : "mdi-arrow-expand"
      }, null)]), c && l.temporary && i("button", {
        type: "button",
        class: "gad-ide__strip-btn gad-ide__strip-expand",
        title: n.value.close,
        "data-strip-close": l.id,
        onClick: () => e.onClose ? e.onClose(l.id) : e.onToggle(l.id, !1)
      }, [i($, {
        size: "14",
        icon: "mdi-close"
      }, null)])]);
    };
    return () => {
      var c;
      const l = a.value, r = l.bottom.start.length + l.bottom.end.length > 0;
      return i("div", {
        class: "gad-dock"
      }, [i("div", {
        class: "gad-ide__main"
      }, [l.left.length > 0 && i("div", {
        class: "gad-ide__strip gad-ide__strip--side gad-ide__strip--left",
        "data-ide-strip-left": !0
      }, [l.left.map((u) => o(u, "left"))]), i("div", {
        class: "gad-ide__dock"
      }, [(c = t.default) == null ? void 0 : c.call(t)]), l.right.length > 0 && i("div", {
        class: "gad-ide__strip gad-ide__strip--side gad-ide__strip--right",
        "data-ide-strip-right": !0
      }, [l.right.map((u) => o(u, "right"))])]), r && i("div", {
        class: "gad-ide__strip",
        "data-ide-strip": !0
      }, [l.bottom.start.map((u) => o(u, "bottom")), i("span", {
        class: "gad-ide__header-spacer"
      }, null), l.bottom.end.map((u) => o(u, "bottom"))])]);
    };
  }
});
function On(e) {
  return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !ua(e);
}
function _n(e, t, n, a) {
  return /* @__PURE__ */ H({
    name: "DockGroupActions",
    props: {
      // dockview's: IDockviewHeaderActionsProps
      params: {
        type: Object,
        required: !0
      }
    },
    setup(o) {
      const l = f(!1), r = () => {
        var m;
        return l.value = !!((m = o.params.activePanel) != null && m.api.isMaximized());
      };
      r();
      const c = o.params.containerApi.onDidMaximizedGroupChange(r);
      fe(() => c.dispose());
      const u = {
        onPointerdown: (m) => m.stopPropagation()
      }, s = (m) => {
        const h = {
          key: m.id,
          size: "x-small",
          variant: m.primary ? "tonal" : "text",
          density: "comfortable",
          color: m.primary ? "primary" : void 0,
          icon: m.icon,
          title: m.title,
          disabled: m.disabled,
          "data-panel-action": m.id,
          onClick: m.onClick,
          ...u
        }, C = za(m.badge);
        return C ? i(y, h, {
          default: () => [i($, {
            icon: m.icon
          }, null), i("span", {
            class: "gad-dock__action-badge"
          }, [C])]
        }) : i(y, h, null);
      };
      return () => {
        var D;
        const m = o.params.activePanel;
        if (!m) return null;
        const {
          shown: h,
          more: C
        } = Xn(e(m.id) ?? [], a), M = n(), W = ((D = o.params.location) == null ? void 0 : D.type) === "floating";
        return i("div", {
          class: "gad-dock__actions",
          "data-group-actions": m.id
        }, [h.map(s), C.length > 0 && i(Ga, {
          location: "bottom end"
        }, {
          activator: ({
            props: Z
          }) => i(y, A(Z, {
            size: "x-small",
            variant: "text",
            density: "comfortable",
            icon: "mdi-dots-vertical",
            "data-panel-actions-more": !0
          }, u), null),
          default: () => {
            let Z;
            return i(Pa, {
              density: "compact"
            }, On(Z = C.map((B) => i(qe, {
              key: B.id,
              prependIcon: B.icon,
              title: B.title,
              disabled: B.disabled,
              "data-panel-action": B.id,
              onClick: B.onClick
            }, null))) ? Z : {
              default: () => [Z]
            });
          }
        }), t.maximize && i(y, A({
          size: "x-small",
          variant: "text",
          density: "comfortable",
          icon: l.value ? "mdi-arrow-collapse" : "mdi-arrow-expand",
          title: l.value ? M.restore : M.expand,
          "data-group-expand": m.id,
          "data-maximized": l.value ? "true" : "false"
        }, u, {
          onClick: () => {
            m.api.isMaximized() ? m.api.exitMaximized() : m.api.maximize(), r();
          }
        }), null), t.float && !W && i(y, A({
          size: "x-small",
          variant: "text",
          density: "comfortable",
          icon: "mdi-dock-window",
          title: M.float,
          "data-group-float": m.id
        }, u, {
          onClick: () => o.params.containerApi.addFloatingGroup(m)
        }), null), t.close && i(y, A({
          size: "x-small",
          variant: "text",
          density: "comfortable",
          icon: "mdi-close",
          title: M.close,
          "data-group-close": m.id
        }, u, {
          onClick: () => m.api.close()
        }), null)]);
      };
    }
  });
}
const Kn = /* @__PURE__ */ H({
  name: "DockShell",
  props: {
    /** the dockview's components, by name */
    components: {
      type: Object,
      required: !0
    },
    /** the state the strips read (createDockState) */
    state: {
      type: Object,
      required: !0
    },
    dark: {
      type: Boolean,
      default: !1
    },
    /** the tab of the panels: dockview's when not given */
    tabComponent: {
      type: Object,
      default: void 0
    },
    /** the actions of the panel id (in its group's header while active) */
    panelActions: {
      type: Function,
      default: void 0
    },
    /** the common actions of every group: none by default */
    groupActions: {
      type: Object,
      default: void 0
    },
    /** how many of a panel's actions are in its header; the others in a menu */
    inlineActions: {
      type: Number,
      default: 3
    },
    titles: {
      type: Object,
      default: void 0
    },
    onReady: {
      type: Function,
      default: void 0
    }
  },
  setup(e) {
    const t = P(() => ({
      ...Ha,
      ...e.titles
    })), n = e.groupActions ?? {}, a = e.panelActions || n.maximize || n.float || n.close ? _n((c) => {
      var u;
      return (u = e.panelActions) == null ? void 0 : u.call(e, c);
    }, n, () => t.value, e.inlineActions) : void 0;
    let o = [];
    function l(c) {
      var u;
      e.state.api.value = c.api, (u = e.onReady) == null || u.call(e, c), e.state.sync(), o = [c.api.onDidMaximizedGroupChange(() => e.state.sync()), c.api.onDidLayoutChange(() => e.state.sync())];
    }
    fe(() => o.forEach((c) => c.dispose()));
    const r = P(() => e.dark ? bl : Pl);
    return () => i(Gl, {
      style: {
        height: "100%"
      },
      theme: r.value,
      components: e.components,
      defaultTabComponent: e.tabComponent,
      rightHeaderActionsComponent: a,
      onReady: l
    }, null);
  }
});
function qn() {
  const e = $e(null), t = Ce(/* @__PURE__ */ new Set()), n = f("");
  function a() {
    var r;
    const l = e.value;
    if (l) {
      t.clear();
      for (const c of l.panels) t.add(c.id);
      n.value = ((r = l.panels.find((c) => c.api.isMaximized())) == null ? void 0 : r.id) ?? "";
    }
  }
  function o(l) {
    var c;
    const r = (c = e.value) == null ? void 0 : c.getPanel(l);
    r && (r.api.isMaximized() ? r.api.exitMaximized() : r.api.maximize(), a());
  }
  return { api: e, visible: t, maximized: n, isOpen: (l) => t.has(l), sync: a, toggleMaximized: o };
}
const Zt = [
  // the left column: the Explorer above the Structure, at the editor's left
  // — each by the other when it is open
  {
    id: "explorer",
    label: "Explorer",
    word: "explorer",
    add: (e) => e.addPanel({
      id: "explorer",
      component: "explorer",
      title: "Explorer",
      ...e.getPanel("structure") ? {
        position: {
          referencePanel: "structure",
          direction: "above"
        }
      } : e.getPanel("editor") ? {
        position: {
          referencePanel: "editor",
          direction: "left"
        }
      } : {}
    })
  },
  // the editor: right of the left column; closed and open again, by what
  // there is (left of the Preview, else above the panels below)
  {
    id: "editor",
    label: "Editor",
    word: "editor",
    add: (e) => e.addPanel({
      id: "editor",
      component: "editor",
      title: "Editor",
      ...e.getPanel("explorer") ? {
        position: {
          referencePanel: "explorer",
          direction: "right"
        }
      } : e.getPanel("structure") ? {
        position: {
          referencePanel: "structure",
          direction: "right"
        }
      } : e.getPanel("docs") ? {
        position: {
          referencePanel: "docs",
          direction: "left"
        }
      } : e.panels.length ? {
        position: {
          direction: "above"
        }
      } : {}
    })
  },
  {
    id: "structure",
    label: "Structure",
    word: "structure",
    add: (e) => e.addPanel({
      id: "structure",
      component: "structure",
      title: "Structure",
      position: e.getPanel("explorer") ? {
        referencePanel: "explorer",
        direction: "below"
      } : {
        referencePanel: "editor",
        direction: "left"
      }
    })
  },
  {
    id: "docs",
    label: "Preview",
    word: "preview",
    add: (e) => e.addPanel({
      id: "docs",
      component: "docs",
      title: "Preview",
      position: {
        referencePanel: "editor",
        direction: "right"
      }
    })
  },
  {
    id: "output",
    label: "Output",
    word: "output",
    add: (e) => e.addPanel({
      id: "output",
      component: "output",
      title: "Output",
      position: {
        referencePanel: "editor",
        direction: "below"
      }
    })
  },
  {
    id: "callstack",
    label: "Call Stack",
    word: "callStack",
    add: (e) => e.addPanel({
      id: "callstack",
      component: "callstack",
      title: "Call Stack",
      position: {
        referencePanel: "output",
        direction: "within"
      }
    })
  },
  {
    id: "locals",
    label: "Locals",
    word: "locals",
    add: (e) => e.addPanel({
      id: "locals",
      component: "locals",
      title: "Locals",
      position: {
        referencePanel: "output",
        direction: "within"
      }
    })
  },
  {
    id: "breakpoints",
    label: "Breakpoints",
    word: "breakpoints",
    add: (e) => e.addPanel({
      id: "breakpoints",
      component: "breakpoints",
      title: "Breakpoints",
      position: {
        referencePanel: "output",
        direction: "within"
      }
    })
  }
], $n = {
  explorer: mn,
  editor: vn,
  docs: Pn,
  structure: Mn,
  callstack: fn,
  locals: hn,
  breakpoints: kn,
  output: Cn
}, Eo = /* @__PURE__ */ H({
  name: "GadIde",
  props: {
    api: {
      type: Object,
      required: !0
    },
    workspace: {
      type: Object,
      required: !0
    },
    dark: {
      type: Boolean,
      default: !1
    },
    onReset: {
      type: Function,
      default: void 0
    },
    /** Handle files uploaded (Explorer button or drag-drop). When absent, files
     * are written to the workspace via the api. */
    onUpload: {
      type: Function,
      default: void 0
    },
    layoutConfig: {
      type: Object,
      default: null
    },
    config: {
      type: Object,
      default: () => ({})
    },
    runProfiles: {
      type: Array,
      default: () => []
    },
    /** Gates the run/debug actions (v-model). Defaults to "debug" (all enabled). */
    runMode: {
      type: String,
      default: "debug"
    },
    /** Read-only workspace (v-model): disables create/delete/upload/import. */
    readonly: {
      type: Boolean,
      default: !1
    },
    /** Auto-save: false = manual (dirty tabs are marked); true = save on every
     * edit; a positive number = save all dirty tabs every N milliseconds. */
    autosave: {
      type: [Boolean, Number],
      default: !1
    },
    /** Max characters of a tab's file name before it is truncated (default 25). */
    tabNameMax: {
      type: Number,
      default: 25
    },
    /** Editor font size in pixels (v-model; default 13). */
    fontSize: {
      type: Number,
      default: 13
    },
    /** Extra file-type handlers (icon + editor language/plugin) for the Explorer
     * icons and editor highlighting — merged over the built-ins. */
    fileTypes: {
      type: Array,
      default: () => []
    },
    /** The panels the IDE has, by id (explorer, editor, docs, output,
     * callstack, locals, breakpoints) — default all. One left out is not built,
     * is taken out of a restored layout and is not offered in the Settings: an
     * IDE that runs no code needs no Output nor debugger panels. */
    panels: {
      type: Array,
      default: void 0
    },
    /** Panels of the host app (ExtraPanel): rendered in the layout like the
     * IDE's own — below the editor by default —, in the Settings' toggles,
     * each with an expand/collapse button, and a button in the Editor's
     * toolbar that opens it (toolbarButton). */
    extraPanels: {
      type: Array,
      default: () => []
    },
    /** Panels of the host (or the IDE's: "changes", "git") open in the
     * default layout, in this order — with panels [], an IDE of them alone
     * (only Git and Changes: a repository's). */
    openPanels: {
      type: Array,
      default: () => []
    },
    /** A commit (its hash) of the repository shown when it opens: the Git
     * panel open on it (its message, its files) — a link to a commit. */
    gitCommit: {
      type: String,
      default: ""
    },
    /** The Settings' tabs shown (panels, formatter, transpile, template) —
     * those of the context; none: all. */
    settingsTabs: {
      type: Array,
      default: () => []
    },
    /** Buttons of the host app in the IDE's header, at its right after the
     * panels' (Changes): their icon, their title (and label, when given),
     * what their click does — a host's "back into the page", say. */
    headerActions: {
      type: Array,
      default: () => []
    },
    /** The texts of the Changes and Git panels (IdeMessages), translated:
     * any left out is English. */
    messages: {
      type: Object,
      default: void 0
    }
  },
  emits: {
    "update:layoutConfig": (e) => !0,
    "update:config": (e) => !0,
    "update:runProfiles": (e) => !0,
    "update:runMode": (e) => !0,
    "update:readonly": (e) => !0,
    "update:fontSize": (e) => !0
  },
  setup(e, {
    emit: t
  }) {
    const n = P(() => e.dark), a = Al(() => e.messages), o = an(e.api, e.workspace, n, {
      onReset: e.onReset,
      onUpload: e.onUpload,
      getRunProfiles: () => e.runProfiles,
      getRunMode: () => e.runMode,
      emitRunProfiles: (g) => t("update:runProfiles", g),
      getReadonly: () => e.readonly,
      getAutosave: () => e.autosave,
      getTabNameMax: () => e.tabNameMax,
      initialFontSize: e.fontSize,
      onFontSize: (g) => t("update:fontSize", g),
      fileTypes: e.fileTypes,
      getWords: () => a.value
    });
    We(q, o), We(O, a), We(ya, P(() => e.gitCommit)), Y(() => e.fontSize, (g) => {
      g !== o.fontSize.value && o.setFontSize(g);
    });
    let l = null, r = null, c = !1, u = "";
    const s = qn(), m = s.visible, C = [...e.workspace.git && e.api.git ? [
      // Changes: its button in the left strip, below the Structure
      {
        id: "changes",
        label: a.value.changes,
        icon: "mdi-file-compare",
        component: Yn,
        toolbarButton: !0,
        strip: "left",
        tabExpand: !0
      },
      {
        id: "git",
        label: a.value.git,
        icon: "mdi-source-branch",
        component: Fn,
        toolbarButton: !0,
        tabExpand: !0
      }
    ] : [], ...e.extraPanels], M = /* @__PURE__ */ new Set(["editor", "explorer", "structure", "docs", ...C.filter((g) => g.tabExpand).map((g) => g.id)]), W = Tn(M, () => ({
      expand: a.value.expand,
      restore: a.value.restore
    })), D = P(() => C.map((g) => ({
      id: g.id,
      label: g.label,
      add: (v) => {
        var Le;
        const k = g.placement ?? "bottom", j = C.find((De) => De.id !== g.id && (De.placement ?? "bottom") === k && v.getPanel(De.id)), J = k === "right" ? "right" : k === "left" ? "left" : "below", _ = C.indexOf(g) < C.indexOf(j) ? "left" : "right", ye = j ? {
          referencePanel: j.id,
          direction: k === "bottom" ? _ : "within"
        } : v.panels.length ? {
          direction: J
        } : void 0;
        v.addPanel({
          id: g.id,
          component: g.id,
          title: g.label,
          ...ye ? {
            position: ye
          } : {}
        }), !j && k === "bottom" && ((Le = v.getPanel(g.id)) == null || Le.api.setSize({
          height: le(v)
        }));
      }
    }))), Z = {
      ...$n
    };
    for (const g of C) Z[g.id] = Rn(g);
    const B = (g) => g.word ? a.value[g.word] : g.label, E = P(() => [...(e.panels ? Zt.filter((g) => e.panels.includes(g.id)) : Zt).map((g) => ({
      ...g,
      label: B(g)
    })), ...D.value]), w = (g) => E.value.some((v) => v.id === g);
    function p(g, v) {
      try {
        v.add(g);
      } catch {
        g.addPanel({
          id: v.id,
          component: v.id,
          title: v.label
        });
      }
      const k = g.getPanel(v.id);
      k && k.title !== v.label && k.api.setTitle(v.label);
    }
    function b(g) {
      for (const v of E.value) v.id !== "docs" && v.id !== "structure" && !D.value.some((k) => k.id === v.id) && p(g, v);
      for (const v of e.openPanels) {
        const k = D.value.find((j) => j.id === v);
        k && !g.getPanel(v) && p(g, k);
      }
    }
    function G(g) {
      for (const v of [...g.panels]) w(v.id) || g.removePanel(v);
    }
    const V = s.sync;
    function R(g) {
      for (const v of Zt) {
        const k = g.getPanel(v.id);
        k && k.title !== B(v) && k.api.setTitle(B(v));
      }
    }
    Y(a, () => l && R(l));
    function F(g) {
      l = g.api;
      const v = e.layoutConfig;
      try {
        v && v.grid ? (l.fromJSON(v), G(l), R(l), l.panels.length || b(l)) : b(l);
      } catch {
        l.clear(), b(l);
      }
      if (e.gitCommit && !l.getPanel("git")) {
        const j = D.value.find((J) => J.id === "git");
        j && p(l, j);
      }
      V(), u = JSON.stringify(l.toJSON());
      const k = l.onDidLayoutChange(() => {
        if (!l || c) return;
        const j = l.toJSON(), J = JSON.stringify(j);
        J !== u && (u = J, t("update:layoutConfig", j));
      });
      r = {
        dispose: () => k.dispose()
      };
    }
    Y(() => e.layoutConfig, (g) => {
      if (!(!l || !g || JSON.stringify(g) === u)) {
        c = !0;
        try {
          l.fromJSON(g), G(l), R(l), u = JSON.stringify(l.toJSON());
        } catch {
        } finally {
          c = !1, V();
        }
      }
    });
    const te = "gad-ide.bottom.height";
    function le(g) {
      let v = 0;
      try {
        v = Number(localStorage.getItem(te)) || 0;
      } catch {
      }
      const k = Math.max(160, g.height - 120);
      return Math.min(k, Math.max(160, v || Math.round(g.height / 3)));
    }
    const U = "gad-ide.preview.width";
    function nt(g) {
      let v = 0;
      try {
        v = Number(localStorage.getItem(U)) || 0;
      } catch {
      }
      return Math.min(Math.max(240, g.width - 300), Math.max(240, v || Math.round(g.width / 3)));
    }
    const ae = "gad-ide.left.width";
    function ot(g) {
      var j, J;
      if (!l) return;
      const v = E.value.find((_) => _.id === g);
      if (!v || l.getPanel(g)) return;
      const k = !l.getPanel(g === "explorer" ? "structure" : "explorer");
      if (p(l, v), k) {
        let _ = 0;
        try {
          _ = Number(localStorage.getItem(ae)) || 0;
        } catch {
        }
        (j = l.getPanel(g)) == null || j.api.setSize({
          width: Math.min(Math.max(160, l.width - 300), Math.max(160, _ || 260))
        });
      }
      (J = l.getPanel(g)) == null || J.api.setActive();
    }
    function dt(g) {
      var j, J;
      if (g === "docs" || g === "explorer" || g === "structure") {
        const _ = (j = l == null ? void 0 : l.getPanel(g)) == null ? void 0 : j.api.width, ye = g === "docs" ? U : ae;
        if (_) try {
          localStorage.setItem(ye, String(Math.round(_)));
        } catch {
        }
        return;
      }
      const v = C.find((_) => _.id === g), k = (J = l == null ? void 0 : l.getPanel(g)) == null ? void 0 : J.api.height;
      if (!(!v || (v.placement ?? "bottom") !== "bottom" || !k))
        try {
          localStorage.setItem(te, String(Math.round(k)));
        } catch {
        }
    }
    function Be(g, v) {
      if (l)
        if (v) {
          const k = E.value.find((j) => j.id === g);
          k && !l.getPanel(g) && p(l, k);
        } else {
          const k = l.getPanel(g);
          k && (dt(g), l.removePanel(k));
        }
    }
    const ne = {
      buttons: P(() => C.filter((g) => g.toolbarButton).map((g) => ({
        id: g.id,
        label: g.label,
        icon: g.icon ?? "mdi-view-split-horizontal",
        align: g.buttonAlign ?? "left",
        bottom: (g.placement ?? "bottom") === "bottom",
        strip: g.strip ?? "bottom"
      }))),
      open: (g) => {
        var k;
        if (!l) return;
        const v = E.value.find((j) => j.id === g);
        v && !l.getPanel(g) && p(l, v), (k = l.getPanel(g)) == null || k.api.setActive();
      }
    };
    We(wn, ne);
    const Te = (g, v, k = !1) => i(y, {
      key: g.id,
      size: "small",
      variant: m.has(g.id) ? "tonal" : "text",
      prependIcon: g.icon,
      class: "text-none",
      disabled: k,
      "data-extra-open": g.id,
      onClick: v
    }, {
      default: () => [g.label]
    }), je = P(() => {
      const g = (j, J) => ({
        ...j,
        side: J,
        expand: !M.has(j.id)
      }), v = [{
        id: "editor",
        label: a.value.editor,
        icon: "mdi-file-document-edit-outline"
      }, {
        id: "explorer",
        label: a.value.explorer,
        icon: "mdi-file-tree-outline"
      }, {
        id: "structure",
        label: a.value.structure,
        icon: "mdi-file-tree"
      }].filter((j) => w(j.id)), k = ne.buttons.value;
      return [...v.map((j) => g(j, "left")), ...k.filter((j) => j.bottom && j.strip === "left").map((j) => g(j, "left")), ...w("docs") ? [{
        ...g({
          id: "docs",
          label: a.value.preview,
          icon: "mdi-file-eye-outline"
        }, "right"),
        disabled: !o.openPath.value && !m.has("docs")
      }] : [], ...k.filter((j) => j.bottom && j.strip === "bottom").map((j) => ({
        ...j,
        side: "bottom",
        expand: !M.has(j.id)
      }))];
    });
    function rt(g, v) {
      v ? g === "explorer" || g === "structure" ? ot(g) : g === "docs" ? o.requestDocs() : ne.open(g) : Be(g, !1);
    }
    const st = P(() => E.value.map((g) => ({
      id: g.id,
      label: g.label,
      visible: m.has(g.id)
    })));
    Y(() => o.docRequest.value, () => {
      var v, k;
      const g = E.value.find((j) => j.id === "docs");
      l && g && !l.getPanel("docs") && (p(l, g), (v = l.getPanel("docs")) == null || v.api.setSize({
        width: nt(l)
      })), (k = l == null ? void 0 : l.getPanel("docs")) == null || k.api.setActive();
    });
    function ge(g) {
      t("update:config", g);
    }
    return ke(() => void o.init()), fe(() => r == null ? void 0 : r.dispose()), () => {
      var g;
      return i("div", {
        class: "gad-ide"
      }, [i("div", {
        class: "gad-ide__header",
        "data-ide-header": !0
      }, [ne.buttons.value.filter((v) => !v.bottom && v.align === "left").map((v) => Te(v, () => ne.open(v.id))), i(y, {
        size: "small",
        variant: "text",
        prependIcon: "mdi-cog-outline",
        class: "text-none",
        "data-ide-settings": !0,
        onClick: () => o.settingsOpen.value = !0
      }, {
        default: () => [a.value.settings]
      }), i("span", {
        class: "gad-ide__header-spacer"
      }, null), ne.buttons.value.filter((v) => !v.bottom && v.align === "right").map((v) => Te(v, () => ne.open(v.id))), e.headerActions.map((v) => (
        // with a label, its text beside the icon; else an icon button
        // (no children: a default slot, even empty, hides the icon)
        v.label ? i(y, {
          key: "action-" + v.id,
          size: "small",
          variant: "text",
          class: "text-none",
          prependIcon: v.icon,
          title: v.title ?? v.label,
          "data-ide-action": v.id,
          onClick: v.onClick
        }, {
          default: () => [v.label]
        }) : i(y, {
          key: "action-" + v.id,
          size: "small",
          variant: "text",
          density: "comfortable",
          icon: v.icon,
          title: v.title,
          "data-ide-action": v.id,
          onClick: v.onClick
        }, null)
      ))]), i(Qn, {
        buttons: je.value,
        isOpen: s.isOpen,
        maximized: s.maximized.value,
        titles: {
          expand: a.value.expand,
          restore: a.value.restore
        },
        onToggle: rt,
        onExpand: s.toggleMaximized
      }, {
        default: () => [i(Kn, {
          state: s,
          dark: e.dark,
          components: Z,
          tabComponent: W,
          onReady: F
        }, null)]
      }), i(Dn, A({
        modelValue: o.settingsOpen.value
      }, {
        "onUpdate:modelValue": (v) => o.settingsOpen.value = v
      }, {
        config: e.config,
        panels: st.value,
        onTogglePanel: Be,
        tabs: e.settingsTabs,
        onSave: ge
      }), null), i(zn, A({
        modelValue: o.profileDialog.value
      }, {
        "onUpdate:modelValue": (v) => o.profileDialog.value = v
      }, {
        defaultPath: o.openPath.value,
        onCreate: o.addProfile
      }), null), i(Bn, A({
        modelValue: !!o.bpDialog.value
      }, {
        "onUpdate:modelValue": (v) => {
          v || (o.bpDialog.value = null);
        }
      }, {
        line: ((g = o.bpDialog.value) == null ? void 0 : g.line) ?? 0,
        initial: o.bpDialog.value ? o.bpMetaFor(o.bpDialog.value.path)[o.bpDialog.value.line] ?? {} : {},
        onSave: (v) => {
          o.bpDialog.value && o.setBpMeta(o.bpDialog.value.path, o.bpDialog.value.line, v);
        }
      }), null), i(Hn, {
        request: o.promptReq.value,
        onDone: () => o.promptReq.value = null
      }, null), i(Wn, null, null), i(En, {
        request: o.confirmReq.value,
        onDone: () => o.confirmReq.value = null
      }, null), i(Nn, A({
        modelValue: o.urlDialog.value
      }, {
        "onUpdate:modelValue": (v) => o.urlDialog.value = v
      }, {
        progress: o.uploadProgress.value,
        onImport: (v, k, j) => o.uploadUrl(v, k, j)
      }), null)]);
    };
  }
});
Prism.languages.json = {
  property: {
    pattern: /(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?=\s*:)/,
    lookbehind: !0,
    greedy: !0
  },
  string: {
    pattern: /(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?!\s*:)/,
    lookbehind: !0,
    greedy: !0
  },
  comment: {
    pattern: /\/\/.*|\/\*[\s\S]*?(?:\*\/|$)/,
    greedy: !0
  },
  number: /-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/i,
  punctuation: /[{}[\],]/,
  operator: /:/,
  boolean: /\b(?:false|true)\b/,
  null: {
    pattern: /\bnull\b/,
    alias: "keyword"
  }
};
Prism.languages.webmanifest = Prism.languages.json;
(function(e) {
  var t = /[*&][^\s[\]{},]+/, n = /!(?:<[\w\-%#;/?:@&=+$,.!~*'()[\]]+>|(?:[a-zA-Z\d-]*!)?[\w\-%#;/?:@&=+$.~*'()]+)?/, a = "(?:" + n.source + "(?:[ 	]+" + t.source + ")?|" + t.source + "(?:[ 	]+" + n.source + ")?)", o = /(?:[^\s\x00-\x08\x0e-\x1f!"#%&'*,\-:>?@[\]`{|}\x7f-\x84\x86-\x9f\ud800-\udfff\ufffe\uffff]|[?:-]<PLAIN>)(?:[ \t]*(?:(?![#:])<PLAIN>|:<PLAIN>))*/.source.replace(/<PLAIN>/g, function() {
    return /[^\s\x00-\x08\x0e-\x1f,[\]{}\x7f-\x84\x86-\x9f\ud800-\udfff\ufffe\uffff]/.source;
  }), l = /"(?:[^"\\\r\n]|\\.)*"|'(?:[^'\\\r\n]|\\.)*'/.source;
  function r(c, u) {
    u = (u || "").replace(/m/g, "") + "m";
    var s = /([:\-,[{]\s*(?:\s<<prop>>[ \t]+)?)(?:<<value>>)(?=[ \t]*(?:$|,|\]|\}|(?:[\r\n]\s*)?#))/.source.replace(/<<prop>>/g, function() {
      return a;
    }).replace(/<<value>>/g, function() {
      return c;
    });
    return RegExp(s, u);
  }
  e.languages.yaml = {
    scalar: {
      pattern: RegExp(/([\-:]\s*(?:\s<<prop>>[ \t]+)?[|>])[ \t]*(?:((?:\r?\n|\r)[ \t]+)\S[^\r\n]*(?:\2[^\r\n]+)*)/.source.replace(/<<prop>>/g, function() {
        return a;
      })),
      lookbehind: !0,
      alias: "string"
    },
    comment: /#.*/,
    key: {
      pattern: RegExp(/((?:^|[:\-,[{\r\n?])[ \t]*(?:<<prop>>[ \t]+)?)<<key>>(?=\s*:\s)/.source.replace(/<<prop>>/g, function() {
        return a;
      }).replace(/<<key>>/g, function() {
        return "(?:" + o + "|" + l + ")";
      })),
      lookbehind: !0,
      greedy: !0,
      alias: "atrule"
    },
    directive: {
      pattern: /(^[ \t]*)%.+/m,
      lookbehind: !0,
      alias: "important"
    },
    datetime: {
      pattern: r(/\d{4}-\d\d?-\d\d?(?:[tT]|[ \t]+)\d\d?:\d{2}:\d{2}(?:\.\d*)?(?:[ \t]*(?:Z|[-+]\d\d?(?::\d{2})?))?|\d{4}-\d{2}-\d{2}|\d\d?:\d{2}(?::\d{2}(?:\.\d*)?)?/.source),
      lookbehind: !0,
      alias: "number"
    },
    boolean: {
      pattern: r(/false|true/.source, "i"),
      lookbehind: !0,
      alias: "important"
    },
    null: {
      pattern: r(/null|~/.source, "i"),
      lookbehind: !0,
      alias: "important"
    },
    string: {
      pattern: r(l),
      lookbehind: !0,
      greedy: !0
    },
    number: {
      pattern: r(/[+-]?(?:0x[\da-f]+|0o[0-7]+|(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|\.inf|\.nan)/.source, "i"),
      lookbehind: !0
    },
    tag: n,
    important: t,
    punctuation: /---|[:[\]{}\-,|>?]|\.\.\./
  }, e.languages.yml = e.languages.yaml;
})(Prism);
(function(e) {
  var t = /(?:\\.|[^\\\n\r]|(?:\n|\r\n?)(?![\r\n]))/.source;
  function n(m) {
    return m = m.replace(/<inner>/g, function() {
      return t;
    }), RegExp(/((?:^|[^\\])(?:\\{2})*)/.source + "(?:" + m + ")");
  }
  var a = /(?:\\.|``(?:[^`\r\n]|`(?!`))+``|`[^`\r\n]+`|[^\\|\r\n`])+/.source, o = /\|?__(?:\|__)+\|?(?:(?:\n|\r\n?)|(?![\s\S]))/.source.replace(/__/g, function() {
    return a;
  }), l = /\|?[ \t]*:?-{3,}:?[ \t]*(?:\|[ \t]*:?-{3,}:?[ \t]*)+\|?(?:\n|\r\n?)/.source;
  e.languages.markdown = e.languages.extend("markup", {}), e.languages.insertBefore("markdown", "prolog", {
    "front-matter-block": {
      pattern: /(^(?:\s*[\r\n])?)---(?!.)[\s\S]*?[\r\n]---(?!.)/,
      lookbehind: !0,
      greedy: !0,
      inside: {
        punctuation: /^---|---$/,
        "front-matter": {
          pattern: /\S+(?:\s+\S+)*/,
          alias: ["yaml", "language-yaml"],
          inside: e.languages.yaml
        }
      }
    },
    blockquote: {
      // > ...
      pattern: /^>(?:[\t ]*>)*/m,
      alias: "punctuation"
    },
    table: {
      pattern: RegExp("^" + o + l + "(?:" + o + ")*", "m"),
      inside: {
        "table-data-rows": {
          pattern: RegExp("^(" + o + l + ")(?:" + o + ")*$"),
          lookbehind: !0,
          inside: {
            "table-data": {
              pattern: RegExp(a),
              inside: e.languages.markdown
            },
            punctuation: /\|/
          }
        },
        "table-line": {
          pattern: RegExp("^(" + o + ")" + l + "$"),
          lookbehind: !0,
          inside: {
            punctuation: /\||:?-{3,}:?/
          }
        },
        "table-header-row": {
          pattern: RegExp("^" + o + "$"),
          inside: {
            "table-header": {
              pattern: RegExp(a),
              alias: "important",
              inside: e.languages.markdown
            },
            punctuation: /\|/
          }
        }
      }
    },
    code: [
      {
        // Prefixed by 4 spaces or 1 tab and preceded by an empty line
        pattern: /((?:^|\n)[ \t]*\n|(?:^|\r\n?)[ \t]*\r\n?)(?: {4}|\t).+(?:(?:\n|\r\n?)(?: {4}|\t).+)*/,
        lookbehind: !0,
        alias: "keyword"
      },
      {
        // ```optional language
        // code block
        // ```
        pattern: /^```[\s\S]*?^```$/m,
        greedy: !0,
        inside: {
          "code-block": {
            pattern: /^(```.*(?:\n|\r\n?))[\s\S]+?(?=(?:\n|\r\n?)^```$)/m,
            lookbehind: !0
          },
          "code-language": {
            pattern: /^(```).+/,
            lookbehind: !0
          },
          punctuation: /```/
        }
      }
    ],
    title: [
      {
        // title 1
        // =======
        // title 2
        // -------
        pattern: /\S.*(?:\n|\r\n?)(?:==+|--+)(?=[ \t]*$)/m,
        alias: "important",
        inside: {
          punctuation: /==+$|--+$/
        }
      },
      {
        // # title 1
        // ###### title 6
        pattern: /(^\s*)#.+/m,
        lookbehind: !0,
        alias: "important",
        inside: {
          punctuation: /^#+|#+$/
        }
      }
    ],
    hr: {
      // ***
      // ---
      // * * *
      // -----------
      pattern: /(^\s*)([*-])(?:[\t ]*\2){2,}(?=\s*$)/m,
      lookbehind: !0,
      alias: "punctuation"
    },
    list: {
      // * item
      // + item
      // - item
      // 1. item
      pattern: /(^\s*)(?:[*+-]|\d+\.)(?=[\t ].)/m,
      lookbehind: !0,
      alias: "punctuation"
    },
    "url-reference": {
      // [id]: http://example.com "Optional title"
      // [id]: http://example.com 'Optional title'
      // [id]: http://example.com (Optional title)
      // [id]: <http://example.com> "Optional title"
      pattern: /!?\[[^\]]+\]:[\t ]+(?:\S+|<(?:\\.|[^>\\])+>)(?:[\t ]+(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\)))?/,
      inside: {
        variable: {
          pattern: /^(!?\[)[^\]]+/,
          lookbehind: !0
        },
        string: /(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\))$/,
        punctuation: /^[\[\]!:]|[<>]/
      },
      alias: "url"
    },
    bold: {
      // **strong**
      // __strong__
      // allow one nested instance of italic text using the same delimiter
      pattern: n(/\b__(?:(?!_)<inner>|_(?:(?!_)<inner>)+_)+__\b|\*\*(?:(?!\*)<inner>|\*(?:(?!\*)<inner>)+\*)+\*\*/.source),
      lookbehind: !0,
      greedy: !0,
      inside: {
        content: {
          pattern: /(^..)[\s\S]+(?=..$)/,
          lookbehind: !0,
          inside: {}
          // see below
        },
        punctuation: /\*\*|__/
      }
    },
    italic: {
      // *em*
      // _em_
      // allow one nested instance of bold text using the same delimiter
      pattern: n(/\b_(?:(?!_)<inner>|__(?:(?!_)<inner>)+__)+_\b|\*(?:(?!\*)<inner>|\*\*(?:(?!\*)<inner>)+\*\*)+\*/.source),
      lookbehind: !0,
      greedy: !0,
      inside: {
        content: {
          pattern: /(^.)[\s\S]+(?=.$)/,
          lookbehind: !0,
          inside: {}
          // see below
        },
        punctuation: /[*_]/
      }
    },
    strike: {
      // ~~strike through~~
      // ~strike~
      // eslint-disable-next-line regexp/strict
      pattern: n(/(~~?)(?:(?!~)<inner>)+\2/.source),
      lookbehind: !0,
      greedy: !0,
      inside: {
        content: {
          pattern: /(^~~?)[\s\S]+(?=\1$)/,
          lookbehind: !0,
          inside: {}
          // see below
        },
        punctuation: /~~?/
      }
    },
    "code-snippet": {
      // `code`
      // ``code``
      pattern: /(^|[^\\`])(?:``[^`\r\n]+(?:`[^`\r\n]+)*``(?!`)|`[^`\r\n]+`(?!`))/,
      lookbehind: !0,
      greedy: !0,
      alias: ["code", "keyword"]
    },
    url: {
      // [example](http://example.com "Optional title")
      // [example][id]
      // [example] [id]
      pattern: n(/!?\[(?:(?!\])<inner>)+\](?:\([^\s)]+(?:[\t ]+"(?:\\.|[^"\\])*")?\)|[ \t]?\[(?:(?!\])<inner>)+\])/.source),
      lookbehind: !0,
      greedy: !0,
      inside: {
        operator: /^!/,
        content: {
          pattern: /(^\[)[^\]]+(?=\])/,
          lookbehind: !0,
          inside: {}
          // see below
        },
        variable: {
          pattern: /(^\][ \t]?\[)[^\]]+(?=\]$)/,
          lookbehind: !0
        },
        url: {
          pattern: /(^\]\()[^\s)]+/,
          lookbehind: !0
        },
        string: {
          pattern: /(^[ \t]+)"(?:\\.|[^"\\])*"(?=\)$)/,
          lookbehind: !0
        }
      }
    }
  }), ["url", "bold", "italic", "strike"].forEach(function(m) {
    ["url", "bold", "italic", "strike", "code-snippet"].forEach(function(h) {
      m !== h && (e.languages.markdown[m].inside.content.inside[h] = e.languages.markdown[h]);
    });
  }), e.hooks.add("after-tokenize", function(m) {
    if (m.language !== "markdown" && m.language !== "md")
      return;
    function h(C) {
      if (!(!C || typeof C == "string"))
        for (var M = 0, W = C.length; M < W; M++) {
          var D = C[M];
          if (D.type !== "code") {
            h(D.content);
            continue;
          }
          var Z = D.content[1], B = D.content[3];
          if (Z && B && Z.type === "code-language" && B.type === "code-block" && typeof Z.content == "string") {
            var E = Z.content.replace(/\b#/g, "sharp").replace(/\b\+\+/g, "pp");
            E = (/[a-z][\w-]*/i.exec(E) || [""])[0].toLowerCase();
            var w = "language-" + E;
            B.alias ? typeof B.alias == "string" ? B.alias = [B.alias, w] : B.alias.push(w) : B.alias = [w];
          }
        }
    }
    h(m.tokens);
  }), e.hooks.add("wrap", function(m) {
    if (m.type === "code-block") {
      for (var h = "", C = 0, M = m.classes.length; C < M; C++) {
        var W = m.classes[C], D = /language-(.+)/.exec(W);
        if (D) {
          h = D[1];
          break;
        }
      }
      var Z = e.languages[h];
      if (Z)
        m.content = e.highlight(s(m.content), Z, h);
      else if (h && h !== "none" && e.plugins.autoloader) {
        var B = "md-" + (/* @__PURE__ */ new Date()).valueOf() + "-" + Math.floor(Math.random() * 1e16);
        m.attributes.id = B, e.plugins.autoloader.loadLanguages(h, function() {
          var E = document.getElementById(B);
          E && (E.innerHTML = e.highlight(E.textContent, e.languages[h], h));
        });
      }
    }
  });
  var r = RegExp(e.languages.markup.tag.pattern.source, "gi"), c = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"'
  }, u = String.fromCodePoint || String.fromCharCode;
  function s(m) {
    var h = m.replace(r, "");
    return h = h.replace(/&(\w{1,8}|#x?[\da-f]{1,8});/gi, function(C, M) {
      if (M = M.toLowerCase(), M[0] === "#") {
        var W;
        return M[1] === "x" ? W = parseInt(M.slice(2), 16) : W = Number(M.slice(1)), u(W);
      } else {
        var D = c[M];
        return D || C;
      }
    }), h;
  }
  e.languages.md = e.languages.markdown;
})(Prism);
const eo = [{
  title: "Render Markdown",
  value: "render-md"
}, {
  title: "Markdown",
  value: "md"
}, {
  title: "Render HTML",
  value: "render-html"
}, {
  title: "HTML",
  value: "html"
}, {
  title: "Encode JSON",
  value: "json"
}, {
  title: "Encode YAML",
  value: "yaml"
}];
function to(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const ao = (e) => e.replace(/\s*\{data-src-pos="\d+,\d+"\}/g, "");
function Ke(e, t) {
  const n = xe.languages[t];
  return n ? xe.highlight(e, n, t) : to(e);
}
const Ea = /* @__PURE__ */ H({
  name: "DocPanel",
  props: {
    doc: {
      type: Function,
      required: !0
    },
    source: {
      type: Function,
      required: !0
    },
    sourceType: {
      type: String,
      default: ""
    },
    // The open file's workspace path, used to resolve doc-comment asset/link
    // references against the generated `doc/` tree (see resolveDocPaths).
    docPath: {
      type: String,
      default: ""
    },
    // Optional override for the doc root used to resolve those references, chosen
    // per source path (e.g. to serve assets from a different URI). Defaults to `doc`.
    docRootFor: {
      type: Function,
      default: void 0
    },
    // Bumped by the host on every source edit so the panel re-generates in sync.
    revision: {
      type: Number,
      default: 0
    },
    // Called with a documented symbol's source position when it is clicked.
    onNavigate: {
      type: Function,
      default: void 0
    }
  },
  setup(e, {
    slots: t
  }) {
    const n = f("render-md"), a = f(null), o = f(!1);
    let l = 0, r;
    async function c() {
      const s = ++l;
      o.value = !0;
      try {
        const m = await e.doc(e.source(), e.sourceType, n.value);
        s === l && (a.value = m);
      } finally {
        s === l && (o.value = !1);
      }
    }
    Y([n, () => e.sourceType], c, {
      immediate: !0
    }), Y(() => e.revision, () => {
      clearTimeout(r), r = setTimeout(c, 250);
    });
    function u() {
      const s = a.value;
      if (!s) return i("p", {
        class: "gp-muted"
      }, [x("Generating documentation…")]);
      if (!s.ok || s.error) return i("div", {
        class: "gp-error gad-ide__diag"
      }, [s.error || "doc failed"]);
      switch (n.value) {
        case "render-md":
          return i("div", {
            class: "gp-doc-rendered",
            innerHTML: lt(Dt(s.markdown ?? ""), e.docPath, e.docRootFor)
          }, null);
        case "render-html":
          return i("div", {
            class: "gp-doc-rendered",
            innerHTML: lt(s.html ?? "", e.docPath, e.docRootFor)
          }, null);
        case "md":
          return i("pre", {
            class: "gp-doc-src language-markdown",
            innerHTML: Ke(ao(s.markdown ?? ""), "markdown")
          }, null);
        case "html":
          return i("pre", {
            class: "gp-doc-src language-markup",
            innerHTML: Ke(s.html ?? "", "markup")
          }, null);
        case "json":
          return i("pre", {
            class: "gp-doc-src language-json",
            innerHTML: Ke(s.text ?? "", "json")
          }, null);
        case "yaml":
          return i("pre", {
            class: "gp-doc-src language-yaml",
            innerHTML: Ke(s.text ?? "", "yaml")
          }, null);
        default:
          return null;
      }
    }
    return () => {
      var s;
      return i("div", {
        class: "gp-doc"
      }, [i("div", {
        class: "gp-pane-head"
      }, [i("span", {
        class: "gp-doc-title"
      }, [x("Doc")]), i("span", {
        class: "gp-actions gp-doc-actions"
      }, [i(Ve, A({
        class: "gp-doc-ctl",
        modelValue: n.value
      }, {
        "onUpdate:modelValue": (m) => n.value = m ?? "render-md"
      }, {
        items: eo,
        density: "compact",
        variant: "outlined",
        hideDetails: !0,
        disabled: o.value,
        style: {
          maxWidth: "180px"
        }
      }), null), i(y, {
        class: "gp-doc-ctl",
        size: "small",
        height: "32",
        variant: "tonal",
        loading: o.value,
        title: "Reload documentation",
        onClick: c
      }, {
        default: () => [x("↻")]
      }), (s = t.default) == null ? void 0 : s.call(t)])]), i("div", {
        class: "gp-doc-body",
        onClick: (m) => {
          if (!e.onNavigate) return;
          const h = m.target.closest("[data-src-pos]"), C = h == null ? void 0 : h.getAttribute("data-src-pos");
          if (C) {
            const [M, W] = C.split(",").map((D) => parseInt(D, 10));
            M && e.onNavigate(M, W || 1);
          }
        }
      }, [u()])]);
    };
  }
}), io = {
  gad: `/**
# Greetings

A tiny module with a documented **public API**. Open the *Doc* panel (top-right)
to see it rendered — try the Markdown, HTML and JSON/YAML views too.
**/

/// greet builds a friendly greeting; the \`greeting\` prefix defaults to "Hello".
export greet = func(name; greeting = "Hello") => greeting + ", " + name

/// squares holds n*n for each n in 1..4, kept where n > 1.
export squares = [n * n for n in [1, 2, 3, 4] if n > 1]
`,
  gadt: `{%
/**
# Greeting Template

A **mixed-mode** template: literal HTML with \`{% … %}\` code islands and
\`{%= … %}\` value output. Open the *Doc* panel to see this rendered.
**/
var (name = "Gad", items = [1, 2, 3])
%}
<h1>Hello, {%= name %}!</h1>
<ul>
{% for i in items %}  <li>item {%= i %}</li>
{% end %}</ul>
`,
  gadx: `/**
# Hello Gadx

An indentation-based HTML template; its \`@main\` component is the public entry.
Open the *Doc* panel to see this rendered.
**/
/** main renders the page. **/
@main
    h1 Hello Gadx
    ul
        @for i in [1, 2, 3]
            li item {= i }
`
}, lo = {
  gad: "gad",
  gadt: "gadt",
  gadx: "gadx"
}, no = {
  gad: "",
  gadt: "gadTemplate",
  gadx: "gadx"
}, No = /* @__PURE__ */ H({
  name: "GadPlayground",
  props: {
    runner: {
      type: Object,
      required: !0
    },
    dark: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    const t = f("gad"), n = Ce({
      ...io
    }), a = P({
      get: () => n[t.value],
      set: (B) => n[t.value] = B
    }), o = P(() => no[t.value]), l = f(!1), r = f(""), c = f(!1), u = f(0), s = f(0), m = f(0), h = f(null), C = e.runner.diagnose ? (B) => e.runner.diagnose(B, o.value) : void 0;
    async function M(B) {
      l.value = !0;
      try {
        const E = await e.runner.format(a.value, o.value);
        h.value = {
          kind: "format",
          fmt: E
        }, B && E.ok && (a.value = E.source);
      } finally {
        l.value = !1;
      }
    }
    async function W() {
      l.value = !0;
      try {
        const B = t.value === "gadx" ? r.value : "";
        h.value = {
          kind: "run",
          run: await e.runner.run(a.value, o.value, B)
        };
      } finally {
        l.value = !1;
      }
    }
    const D = et("gad-ide.playground.editor", 560, 200, 4e3), Z = et("gad-ide.playground.doc", 420, 160, 4e3);
    return () => {
      var B, E;
      return i("div", {
        class: "gp-split"
      }, [i("section", {
        class: "gp-pane",
        style: {
          flex: `0 0 ${D.size.value}px`
        }
      }, [i("div", {
        class: "gp-pane-head"
      }, [i(ba, A({
        modelValue: t.value
      }, {
        "onUpdate:modelValue": (w) => {
          w && (t.value = w);
        }
      }, {
        density: "compact",
        variant: "outlined",
        mandatory: !0
      }), {
        default: () => [i(y, {
          size: "small",
          value: "gad"
        }, {
          default: () => [x("GAD")]
        }), i(y, {
          size: "small",
          value: "gadt"
        }, {
          default: () => [x("GAD Template")]
        }), i(y, {
          size: "small",
          value: "gadx"
        }, {
          default: () => [x("GADx")]
        })]
      }), i("span", {
        class: "gp-actions"
      }, [t.value === "gadx" && i(Ve, A({
        modelValue: r.value
      }, {
        "onUpdate:modelValue": (w) => r.value = w ?? ""
      }, {
        items: [{
          title: "Render",
          value: ""
        }, {
          title: "JSON",
          value: "json"
        }, {
          title: "YAML",
          value: "yaml"
        }],
        label: "Tag",
        density: "compact",
        variant: "outlined",
        hideDetails: !0,
        style: {
          maxWidth: "120px"
        }
      }), null), i(y, {
        size: "small",
        variant: "tonal",
        loading: l.value,
        onClick: () => M(!1)
      }, {
        default: () => [x("Format")]
      }), i(y, {
        size: "small",
        variant: "tonal",
        loading: l.value,
        onClick: () => M(!0)
      }, {
        default: () => [x("Format & apply")]
      }), i(y, {
        size: "small",
        color: "primary",
        prependIcon: "mdi-play",
        loading: l.value,
        onClick: W
      }, {
        default: () => [x("Run")]
      }), e.runner.doc && i(y, {
        size: "small",
        variant: c.value ? "flat" : "tonal",
        color: c.value ? "primary" : void 0,
        onClick: () => c.value = !c.value,
        title: "Toggle the documentation panel"
      }, {
        default: () => [x("Doc")]
      })])]), i("div", {
        class: "gp-editor"
      }, [i(Ht, A({
        key: t.value,
        modelValue: a.value
      }, {
        "onUpdate:modelValue": (w) => {
          a.value = w, c.value && u.value++;
        }
      }, {
        language: lo[t.value],
        dark: e.dark,
        diagnose: C,
        gotoLine: s.value,
        gotoSeq: m.value
      }), null)])]), i(tt, {
        onStart: D.begin,
        onDrag: (w) => D.drag(w),
        onReset: D.reset
      }, null), i("section", {
        class: "gp-pane",
        style: {
          flex: "1 1 auto"
        }
      }, [i("div", {
        class: "gp-pane-head"
      }, [x("Output")]), i("div", {
        class: "gp-pane-body"
      }, [!h.value && i("p", {
        class: "text-medium-emphasis"
      }, [x("Format or run the source on the left.")]), ((B = h.value) == null ? void 0 : B.kind) === "format" && i(oo, {
        fmt: h.value.fmt
      }, null), ((E = h.value) == null ? void 0 : E.kind) === "run" && i(ro, {
        run: h.value.run
      }, null)])]), e.runner.doc && c.value && i(tt, {
        onStart: Z.begin,
        onDrag: (w) => Z.drag(w, -1),
        onReset: Z.reset
      }, null), e.runner.doc && c.value && i("section", {
        class: "gp-pane gp-pane--doc",
        style: {
          flex: `0 0 ${Z.size.value}px`
        }
      }, [i(Ea, {
        doc: e.runner.doc,
        source: () => a.value,
        sourceType: o.value,
        revision: u.value,
        onNavigate: (w) => {
          s.value = w, m.value++;
        }
      }, {
        default: () => [i(y, {
          class: "gp-doc-ctl",
          size: "small",
          height: "32",
          variant: "tonal",
          title: "Close the doc panel",
          onClick: () => c.value = !1
        }, {
          default: () => [x("✕")]
        })]
      })])]);
    };
  }
}), oo = /* @__PURE__ */ H({
  props: {
    fmt: {
      type: Object,
      required: !0
    }
  },
  setup(e) {
    return () => e.fmt.ok ? i("pre", {
      class: "gp-out"
    }, [e.fmt.source]) : i("div", null, [(e.fmt.diagnostics ?? []).map((t, n) => i("div", {
      class: "gad-ide__diag",
      key: n
    }, [t.line, x(":"), t.column, x(" "), t.message]))]);
  }
}), ro = /* @__PURE__ */ H({
  props: {
    run: {
      type: Object,
      required: !0
    }
  },
  setup(e) {
    return () => i("div", {
      class: e.run.ok ? "" : "gp-error"
    }, [e.run.stdout && i("pre", {
      class: "gp-out"
    }, [e.run.stdout]), e.run.stderr && i("pre", {
      class: "gp-out gad-ide__diag"
    }, [e.run.stderr]), e.run.ok && e.run.result && i("div", {
      class: "pnl-return"
    }, [x("↩ "), e.run.result]), (e.run.diagnostics ?? []).map((t, n) => i("div", {
      class: "gad-ide__diag",
      key: n
    }, [t.line, x(":"), t.column, x(" "), t.message]))]);
  }
}), so = {
  gad: "gad",
  gadt: "gadt",
  gadx: "gadx"
}, At = {
  gad: "",
  gadt: "gadTemplate",
  gadx: "gadx"
};
let uo = 1;
const sa = (e = "", t = "gad") => ({
  id: uo++,
  source: e,
  dialect: t,
  tagEncode: "",
  result: null,
  running: !1,
  showDoc: !1,
  docRev: 0,
  gotoLine: 0,
  gotoSeq: 0
}), co = [{
  dialect: "gad",
  source: `/**
# Squares

A documented module. Toggle the **Doc** button below to see its public API.
**/

/// squares holds n*n for each n in 1..5.
export squares = [n * n for n in [1, 2, 3, 4, 5]]
`
}, {
  dialect: "gadt",
  source: `{%
/**
# Greeting Template

A mixed-mode template. Toggle **Doc** to see this comment rendered.
**/
var (name = "Gad", items = [1, 2, 3])
%}
<h1>Hello, {%= name %}!</h1>
<ul>
{% for i in items %}  <li>item {%= i %}</li>
{% end %}</ul>
`
}, {
  dialect: "gadx",
  source: `/**
# Hello Gadx

An indentation-based HTML template; \`@main\` is its public entry.
**/
/** main renders the page. **/
@main
    h1 Hello Gadx
    ul
        @for i in [1, 2, 3]
            li item {= i }
`
}], Wo = /* @__PURE__ */ H({
  name: "GadNotebook",
  props: {
    runner: {
      type: Object,
      required: !0
    },
    dark: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    const t = f(co.map((u) => sa(u.source, u.dialect)));
    async function n(u) {
      u.running = !0;
      try {
        const s = u.dialect === "gadx" ? u.tagEncode : "";
        u.result = await e.runner.run(u.source, At[u.dialect], s);
      } catch (s) {
        u.result = {
          ok: !1,
          stdout: "",
          stderr: String(s),
          result: "",
          diagnostics: []
        };
      } finally {
        u.running = !1;
      }
    }
    const a = () => t.value.push(sa()), o = (u) => {
      t.value.length > 1 && (t.value = t.value.filter((s) => s.id !== u));
    }, l = (u) => e.runner.diagnose ? (s) => e.runner.diagnose(s, At[u.dialect]) : void 0, r = et("gad-ide.notebook.editor", 220, 80, 4e3), c = et("gad-ide.notebook.doc", 420, 160, 4e3);
    return () => i("div", {
      class: "gnb"
    }, [i("p", {
      class: "text-medium-emphasis"
    }, [x("Each cell runs independently.")]), t.value.map((u) => i("div", {
      class: "gnb-cell",
      key: u.id
    }, [i("div", {
      class: "gnb-cell-main" + (u.showDoc ? " gnb-cell-main--doc" : "")
    }, [i("div", {
      class: "gnb-editor",
      style: {
        height: `${r.size.value}px`
      }
    }, [i(Ht, A({
      key: u.id + ":" + u.dialect,
      modelValue: u.source
    }, {
      "onUpdate:modelValue": (s) => {
        u.source = s, u.showDoc && u.docRev++;
      }
    }, {
      language: so[u.dialect],
      dark: e.dark,
      diagnose: l(u),
      gotoLine: u.gotoLine,
      gotoSeq: u.gotoSeq
    }), null)]), e.runner.doc && u.showDoc && i(tt, {
      onStart: c.begin,
      onDrag: (s) => c.drag(s, -1),
      onReset: c.reset
    }, null), e.runner.doc && u.showDoc && i("div", {
      class: "gnb-doc",
      style: {
        flex: `0 0 ${c.size.value}px`,
        height: `${r.size.value}px`
      }
    }, [i(Ea, {
      doc: e.runner.doc,
      source: () => u.source,
      sourceType: At[u.dialect],
      revision: u.docRev,
      onNavigate: (s) => {
        u.gotoLine = s, u.gotoSeq++;
      }
    }, {
      default: () => [i(y, {
        class: "gp-doc-ctl",
        size: "small",
        height: "32",
        variant: "tonal",
        title: "Close the doc panel",
        onClick: () => u.showDoc = !1
      }, {
        default: () => [x("✕")]
      })]
    })])]), i(tt, {
      direction: "row",
      onStart: r.begin,
      onDrag: (s) => r.drag(s),
      onReset: r.reset
    }, null), i("div", {
      class: "gnb-bar"
    }, [i(ba, A({
      modelValue: u.dialect
    }, {
      "onUpdate:modelValue": (s) => {
        s && (u.dialect = s);
      }
    }, {
      density: "compact",
      variant: "outlined",
      mandatory: !0
    }), {
      default: () => [i(y, {
        size: "small",
        value: "gad"
      }, {
        default: () => [x("GAD")]
      }), i(y, {
        size: "small",
        value: "gadt"
      }, {
        default: () => [x("GAD Template")]
      }), i(y, {
        size: "small",
        value: "gadx"
      }, {
        default: () => [x("GADx")]
      })]
    }), u.dialect === "gadx" && i(Ve, A({
      modelValue: u.tagEncode
    }, {
      "onUpdate:modelValue": (s) => u.tagEncode = s ?? ""
    }, {
      items: [{
        title: "Render",
        value: ""
      }, {
        title: "JSON",
        value: "json"
      }, {
        title: "YAML",
        value: "yaml"
      }],
      label: "Tag",
      density: "compact",
      variant: "outlined",
      hideDetails: !0,
      style: {
        maxWidth: "120px"
      }
    }), null), i(y, {
      size: "small",
      color: "primary",
      prependIcon: "mdi-play",
      loading: u.running,
      onClick: () => n(u)
    }, {
      default: () => [x("Run")]
    }), e.runner.doc && i(y, {
      size: "small",
      variant: u.showDoc ? "flat" : "tonal",
      color: u.showDoc ? "primary" : void 0,
      title: "Toggle the documentation panel for this cell",
      onClick: () => {
        u.showDoc = !u.showDoc, u.docRev++;
      }
    }, {
      default: () => [x("Doc")]
    }), i(y, {
      size: "small",
      variant: "text",
      onClick: () => o(u.id)
    }, {
      default: () => [x("Remove")]
    })]), u.result && i("div", {
      class: "gnb-out" + (u.result.ok ? "" : " gp-error")
    }, [u.result.stdout && i("pre", {
      class: "gp-out"
    }, [u.result.stdout]), u.result.stderr && i("pre", {
      class: "gp-out gad-ide__diag"
    }, [u.result.stderr]), u.result.ok && u.result.result && i("div", {
      class: "pnl-return"
    }, [x("↩ "), u.result.result]), (u.result.diagnostics ?? []).map((s, m) => i("div", {
      class: "gad-ide__diag",
      key: m
    }, [s.line, x(":"), s.column, x(" "), s.message]))])])), i(y, {
      size: "small",
      variant: "tonal",
      prependIcon: "mdi-plus",
      onClick: a
    }, {
      default: () => [x("Add cell")]
    })]);
  }
});
async function L(e, t, n) {
  const a = await fetch(t, {
    method: e,
    headers: n ? { "Content-Type": "application/json" } : void 0,
    body: n ? JSON.stringify(n) : void 0
  }), o = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(o.error || a.statusText);
  return o;
}
function Io(e = "") {
  const t = (a) => e + a, n = qt(t("api/ide/"));
  return {
    /** the workspace's repository (Workspace.git) */
    git: n,
    /** gitFor is the repository of a folder of the workspace (one of
     * gitRepos): the Changes and Git panels on it. */
    gitFor: (a) => a ? qt(t("api/ide/"), a) : n,
    /** gitRepos are the repositories of the workspace: "" when it is in
     * one, then its folders that are one. */
    gitRepos: () => L("GET", t("api/ide/git/repos")).then((a) => a.repos || []),
    workspace: () => L("GET", t("api/ide/workspace")),
    tree: (a = !1) => L("GET", t("api/ide/tree") + (a ? "?hidden=true" : "")),
    read: (a) => L(
      "GET",
      t("api/ide/file?path=") + encodeURIComponent(a)
    ),
    /** rawUrl is the URL of the file's bytes as they are (an image to show). */
    rawUrl: (a) => t("api/ide/file?raw=1&path=") + encodeURIComponent(a),
    write: (a, o) => L("PUT", t("api/ide/file"), { path: a, content: o }),
    mkfile: (a) => L("PUT", t("api/ide/file"), { path: a, content: "" }),
    del: (a) => L("POST", t("api/ide/delete"), { path: a }),
    rename: (a, o) => L("POST", t("api/ide/rename"), { path: a, to: o }),
    mkdir: (a) => L("POST", t("api/ide/mkdir"), { path: a }),
    /** upload writes files uploaded — text, or bytes (base64) — at their paths. */
    upload: (a) => L("POST", t("api/ide/upload"), {
      files: a.map((o) => o.bytes ? { path: o.path, bytes: o.bytes } : { path: o.path, content: o.content })
    }),
    fetchUrl: (a, o) => L("POST", t("api/ide/fetch"), { url: a, path: o }),
    config: () => L("GET", t("api/ide/config")),
    saveConfig: (a) => L("PUT", t("api/ide/config"), a),
    modules: () => L("GET", t("api/ide/modules")),
    format: (a) => L("POST", t("api/ide/format"), { source: a }),
    /** symbols is the structure of source (`gad symbols`): its declarations as
     * a tree; path (or sourceType) says its dialect. */
    symbols: (a, o, l) => L("POST", t("api/ide/symbols"), { source: a, path: o, sourceType: l }),
    transpile: (a, o) => L("POST", t("api/ide/transpile"), { source: a, path: o }),
    doc: (a) => L("POST", t("api/ide/doc"), { source: a }).then((o) => o.docs || []),
    /** docGen generates documentation for source in the requested mode. */
    docGen: (a, o, l) => L("POST", t("api/ide/doc-gen"), { source: a, sourceType: o, mode: l }),
    eval: (a) => L("POST", t("api/ide/eval"), a),
    inspect: (a) => L("POST", t("api/ide/inspect"), a),
    diagnose: (a, o) => L("POST", t("api/ide/diagnose"), { source: a, sourceType: o }).then(
      (l) => l.diagnostics || []
    ),
    run: (a) => L("POST", t("api/ide/run"), a),
    dbgStart: (a) => L("POST", t("api/ide/debug/start"), a),
    dbgCmd: (a, o) => L("POST", t("api/ide/debug/command"), { session: a, command: o }),
    dbgEval: (a, o, l) => L("POST", t("api/ide/debug/eval"), {
      session: a,
      expr: o,
      repr: l
    })
  };
}
const Na = Io(), wo = Na;
async function Ro() {
  try {
    return await Na.workspace();
  } catch {
    return null;
  }
}
export {
  Lo as ChangesPanel,
  Ha as DEFAULT_DOCK_TITLES,
  _l as DEFAULT_FILE_TYPES,
  jt as DEFAULT_IDE_OWN_MESSAGES,
  Q as DEFAULT_MESSAGES,
  Yo as DiffBrowser,
  Fo as DiffMergeView,
  Ea as DocPanel,
  Kn as DockShell,
  Qn as DockStrips,
  $l as FileTypeRegistry,
  Uo as GIT_I18N_MESSAGES,
  Jo as GIT_I18N_NAMESPACE,
  Xo as GIT_MESSAGES_PT_BR,
  Ht as GadEditor,
  wl as GadEditorView,
  Eo as GadIde,
  Wo as GadNotebook,
  No as GadPlayground,
  Qo as GitPanel,
  zo as IDE_I18N_MESSAGES,
  Zl as IDE_I18N_NAMESPACE,
  Ia as IDE_OWN_MESSAGES_PT_BR,
  q as IdeControllerKey,
  ka as InspectorNode,
  Gn as KIND_ICONS,
  Oo as LANGUAGES,
  _o as ResizeHandle,
  An as StructureTree,
  za as badgeText,
  Un as chevronOf,
  an as createController,
  qn as createDockState,
  Ko as createHttpGitApi,
  Io as createHttpIdeApi,
  Jn as groupStrips,
  wo as httpIdeApi,
  Na as ideApi,
  Zn as kindIcon,
  ta as langExtension,
  fa as langOf,
  qo as languageExtensions,
  $o as languageOf,
  Ro as probeIde,
  ed as renamedTo,
  Dt as renderDocMarkdown,
  Xn as splitActions,
  td as statusColor,
  Ho as stripButtonOf,
  ad as treePath,
  id as unchangedContent,
  Al as useIdeMessages,
  ld as useStoredSize
};
