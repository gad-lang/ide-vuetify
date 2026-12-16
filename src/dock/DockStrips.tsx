// DockStrips — the strips of fixed buttons around a dock: at the left, the
// right and the bottom, a button each panel (its icon, its label, a chevron)
// that opens it and closes it; open, an expand/restore beside it (and a
// close, for a temporary one). The strips know nothing of what is in the
// middle (the default slot): a dockview (DockShell), or a host of one panel
// per side — the same strips in both.
import { computed, defineComponent, type PropType } from "vue";
import { VIcon } from "../vuetify";
import { badgeText, chevronOf, groupStrips } from "./strips";
import "./dock.css";
import { DEFAULT_DOCK_TITLES, type DockTitles, type StripButton, type StripSide } from "./types";

export default defineComponent({
  name: "DockStrips",
  props: {
    /** the buttons, in their order (StripButton) */
    buttons: { type: Array as PropType<StripButton[]>, default: () => [] },
    /** whether the panel id is open */
    isOpen: { type: Function as PropType<(id: string) => boolean>, required: true },
    /** the panel expanded over the others (its id), if any */
    maximized: { type: String, default: "" },
    titles: { type: Object as PropType<Partial<DockTitles>>, default: undefined },
    /** a button clicked: open the panel (show), or close it */
    onToggle: { type: Function as PropType<(id: string, show: boolean) => void>, required: true },
    /** the expand/restore of an open panel clicked */
    onExpand: { type: Function as PropType<(id: string) => void>, default: undefined },
    /** the close of a temporary panel clicked: by default, onToggle(id, false) */
    onClose: { type: Function as PropType<(id: string) => void>, default: undefined },
  },
  setup(props, { slots }) {
    const titles = computed(() => ({ ...DEFAULT_DOCK_TITLES, ...props.titles }));
    const groups = computed(() => groupStrips(props.buttons, props.isOpen));

    const button = (b: StripButton, side: StripSide) => {
      const open = props.isOpen(b.id);
      const max = props.maximized === b.id;
      const badge = badgeText(b.badge);
      return (
        <span key={b.id} class={["gad-ide__strip-item", { "gad-ide__strip-item--temporary": b.temporary }]}>
          <button
            type="button"
            class={["gad-ide__strip-btn", { "gad-ide__strip-btn--open": open }]}
            title={b.label}
            disabled={b.disabled}
            data-extra-open={b.id}
            data-open={open ? "true" : "false"}
            onClick={() => props.onToggle(b.id, !open)}
          >
            <VIcon size="16" icon={b.icon} />
            <span class="gad-ide__strip-label">{b.label}</span>
            {badge && <span class="gad-ide__strip-badge" data-strip-badge={b.id}>{badge}</span>}
            <VIcon size="14" icon={chevronOf(side, open)} />
          </button>
          {open && (b.expand ?? true) && props.onExpand && (
            <button
              type="button"
              class="gad-ide__strip-btn gad-ide__strip-expand"
              title={max ? titles.value.restore : titles.value.expand}
              data-strip-expand={b.id}
              data-maximized={max ? "true" : "false"}
              onClick={() => props.onExpand!(b.id)}
            >
              <VIcon size="14" icon={max ? "mdi-arrow-collapse" : "mdi-arrow-expand"} />
            </button>
          )}
          {open && b.temporary && (
            <button
              type="button"
              class="gad-ide__strip-btn gad-ide__strip-expand"
              title={titles.value.close}
              data-strip-close={b.id}
              onClick={() => (props.onClose ? props.onClose(b.id) : props.onToggle(b.id, false))}
            >
              <VIcon size="14" icon="mdi-close" />
            </button>
          )}
        </span>
      );
    };

    return () => {
      const g = groups.value;
      const bottom = g.bottom.start.length + g.bottom.end.length > 0;
      return (
        <div class="gad-dock">
          <div class="gad-ide__main">
            {g.left.length > 0 && (
              <div class="gad-ide__strip gad-ide__strip--side gad-ide__strip--left" data-ide-strip-left>
                {g.left.map((b) => button(b, "left"))}
              </div>
            )}
            {/* the middle: any app's (a vnode of its Vue: no type of ours) */}
            <div class="gad-ide__dock">{slots.default?.() as any}</div>
            {g.right.length > 0 && (
              <div class="gad-ide__strip gad-ide__strip--side gad-ide__strip--right" data-ide-strip-right>
                {g.right.map((b) => button(b, "right"))}
              </div>
            )}
          </div>
          {bottom && (
            <div class="gad-ide__strip" data-ide-strip>
              {g.bottom.start.map((b) => button(b, "bottom"))}
              <span class="gad-ide__header-spacer" />
              {g.bottom.end.map((b) => button(b, "bottom"))}
            </div>
          )}
        </div>
      );
    };
  },
});
