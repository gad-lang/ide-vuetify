// DockShell — a dockview (resizable, movable, tabbable panels) that keeps a
// DockState (the panels open, the maximized one) for the strips around it,
// and draws in the header of each group the actions of its active panel
// (PanelAction) and the common ones: expand/restore, float, close.
import { computed, defineComponent, onBeforeUnmount, ref, type PropType } from "vue";
import { DockviewVue, themeDark, themeLight } from "dockview-vue";
import type { DockviewApi, DockviewReadyEvent, IDockviewPanel, VueComponent } from "dockview-vue";
import { VBtn, VIcon, VList, VListItem, VMenu } from "../vuetify";
import { badgeText, splitActions } from "./strips";
import type { DockState } from "./state";
import "./dock.css";
import { DEFAULT_DOCK_TITLES, type DockTitles, type PanelAction } from "./types";

/** The common actions of every group, after its active panel's. */
export interface GroupActions {
  maximize?: boolean;
  float?: boolean;
  close?: boolean;
}

// actionsFor is the component of the right of a group's header: the active
// panel's actions (panelActions), those that do not fit in a menu, then the
// common ones.
function actionsFor(
  panelActions: (id: string) => PanelAction[] | undefined,
  common: GroupActions,
  titles: () => DockTitles,
  inline: number,
) {
  return defineComponent({
    name: "DockGroupActions",
    props: {
      // dockview's: IDockviewHeaderActionsProps
      params: {
        type: Object as PropType<{ activePanel?: IDockviewPanel; containerApi: DockviewApi; location?: { type: string } }>,
        required: true,
      },
    },
    setup(props) {
      const maximized = ref(false);
      const sync = () => (maximized.value = !!props.params.activePanel?.api.isMaximized());
      sync();
      const off = props.params.containerApi.onDidMaximizedGroupChange(sync);
      onBeforeUnmount(() => off.dispose());
      // not a drag of the header, not its activation
      const stop = { onPointerdown: (e: Event) => e.stopPropagation() };
      // an action's button: its icon (no children without a badge: a default
      // slot, even empty, hides the icon)
      const btn = (a: PanelAction) => {
        const p = { key: a.id, size: "x-small", variant: a.primary ? "tonal" : "text", density: "comfortable", color: a.primary ? "primary" : undefined,
          icon: a.icon, title: a.title, disabled: a.disabled, "data-panel-action": a.id, onClick: a.onClick, ...stop };
        const badge = badgeText(a.badge);
        return badge ? (
          <VBtn {...p}>
            <VIcon icon={a.icon} />
            <span class="gad-dock__action-badge">{badge}</span>
          </VBtn>
        ) : <VBtn {...p} />;
      };
      return () => {
        const p = props.params.activePanel;
        if (!p) return null;
        const { shown, more } = splitActions(panelActions(p.id) ?? [], inline);
        const t = titles();
        const floating = props.params.location?.type === "floating";
        return (
          <div class="gad-dock__actions" data-group-actions={p.id}>
            {shown.map(btn)}
            {more.length > 0 && (
              <VMenu location="bottom end">
                {{
                  activator: ({ props: a }: { props: Record<string, unknown> }) => (
                    <VBtn {...a} size="x-small" variant="text" density="comfortable" icon="mdi-dots-vertical" data-panel-actions-more {...stop} />
                  ),
                  default: () => (
                    <VList density="compact">
                      {more.map((a) => (
                        <VListItem key={a.id} prependIcon={a.icon} title={a.title} disabled={a.disabled}
                          data-panel-action={a.id} onClick={a.onClick} />
                      ))}
                    </VList>
                  ),
                }}
              </VMenu>
            )}
            {common.maximize && (
              <VBtn size="x-small" variant="text" density="comfortable"
                icon={maximized.value ? "mdi-arrow-collapse" : "mdi-arrow-expand"}
                title={maximized.value ? t.restore : t.expand} data-group-expand={p.id}
                data-maximized={maximized.value ? "true" : "false"} {...stop}
                onClick={() => { if (p.api.isMaximized()) p.api.exitMaximized(); else p.api.maximize(); sync(); }} />
            )}
            {common.float && !floating && (
              <VBtn size="x-small" variant="text" density="comfortable" icon="mdi-dock-window" title={t.float}
                data-group-float={p.id} {...stop} onClick={() => props.params.containerApi.addFloatingGroup(p)} />
            )}
            {common.close && (
              <VBtn size="x-small" variant="text" density="comfortable" icon="mdi-close" title={t.close}
                data-group-close={p.id} {...stop} onClick={() => p.api.close()} />
            )}
          </div>
        );
      };
    },
  });
}

export default defineComponent({
  name: "DockShell",
  props: {
    /** the dockview's components, by name */
    components: { type: Object as PropType<Record<string, VueComponent>>, required: true },
    /** the state the strips read (createDockState) */
    state: { type: Object as PropType<DockState>, required: true },
    dark: { type: Boolean, default: false },
    /** the tab of the panels: dockview's when not given */
    tabComponent: { type: Object as PropType<VueComponent>, default: undefined },
    /** the actions of the panel id (in its group's header while active) */
    panelActions: { type: Function as PropType<(id: string) => PanelAction[] | undefined>, default: undefined },
    /** the common actions of every group: none by default */
    groupActions: { type: Object as PropType<GroupActions>, default: undefined },
    /** how many of a panel's actions are in its header; the others in a menu */
    inlineActions: { type: Number, default: 3 },
    titles: { type: Object as PropType<Partial<DockTitles>>, default: undefined },
    onReady: { type: Function as PropType<(e: DockviewReadyEvent) => void>, default: undefined },
  },
  setup(props) {
    const titles = computed(() => ({ ...DEFAULT_DOCK_TITLES, ...props.titles }));
    const common = props.groupActions ?? {};
    // the header's actions: only when there is any (an IDE of no actions, as
    // it was)
    const headerActions =
      props.panelActions || common.maximize || common.float || common.close
        ? actionsFor((id) => props.panelActions?.(id), common, () => titles.value, props.inlineActions)
        : undefined;

    let offs: { dispose(): void }[] = [];
    function ready(e: DockviewReadyEvent) {
      props.state.api.value = e.api;
      props.onReady?.(e);
      props.state.sync();
      offs = [e.api.onDidMaximizedGroupChange(() => props.state.sync()), e.api.onDidLayoutChange(() => props.state.sync())];
    }
    onBeforeUnmount(() => offs.forEach((o) => o.dispose()));

    // dockview v7 themes via a `theme` option object (not a CSS ancestor class);
    // the default is themeAbyss (dark), so it must be set and kept in sync.
    const theme = computed(() => (props.dark ? themeDark : themeLight));
    return () => (
      <DockviewVue style={{ height: "100%" }} theme={theme.value} components={props.components}
        defaultTabComponent={props.tabComponent}
        rightHeaderActionsComponent={headerActions as unknown as VueComponent | undefined}
        onReady={ready} />
    );
  },
});
