import type { DockPanel, PanelAction, StripButton, StripSide } from "./types";

/** chevronOf is the chevron of a strip button: where its panel goes when it
 * opens, back when it is open. */
export function chevronOf(side: StripSide, open: boolean): string {
  if (side === "right") return open ? "mdi-chevron-right" : "mdi-chevron-left";
  if (side === "left") return open ? "mdi-chevron-left" : "mdi-chevron-right";
  return open ? "mdi-chevron-down" : "mdi-chevron-up";
}

/** stripButtonOf is the strip button of the panel p (its toolbarButton): in
 * its strip — its placement's when not given. */
export function stripButtonOf(p: DockPanel): StripButton {
  return {
    id: p.id,
    label: p.label,
    icon: p.icon ?? "mdi-view-split-horizontal",
    side: p.strip ?? p.placement ?? "bottom",
    align: p.buttonAlign ?? "left",
    badge: p.badge,
    expand: p.expand ?? true,
  };
}

/** The buttons of each strip, at its start and at its end. */
export interface StripGroups {
  left: StripButton[];
  right: StripButton[];
  bottom: { start: StripButton[]; end: StripButton[] };
}

/** groupStrips puts the buttons in their strips, in their order; a temporary
 * one only while its panel is open (isOpen). */
export function groupStrips(buttons: StripButton[], isOpen: (id: string) => boolean): StripGroups {
  const g: StripGroups = { left: [], right: [], bottom: { start: [], end: [] } };
  for (const b of buttons) {
    if (b.temporary && !isOpen(b.id)) continue;
    if (b.side === "bottom") (b.align === "right" ? g.bottom.end : g.bottom.start).push(b);
    else g[b.side].push(b);
  }
  return g;
}

/** badgeText is the text of a badge: none for an empty one or zero. */
export function badgeText(badge: number | string | undefined): string {
  if (badge === undefined || badge === null || badge === "" || badge === 0) return "";
  return String(badge);
}

/** splitActions are the actions of a panel shown in its header (the primary
 * ones always, then the others in their order up to inline in all) and those
 * in its overflow menu. */
export function splitActions(actions: PanelAction[], inline: number): { shown: PanelAction[]; more: PanelAction[] } {
  const room = Math.max(inline - actions.filter((a) => a.primary).length, 0);
  const shown: PanelAction[] = [];
  const more: PanelAction[] = [];
  let n = 0;
  for (const a of actions) {
    if (a.primary) shown.push(a);
    else if (n < room) (shown.push(a), n++);
    else more.push(a);
  }
  // one left over: in the header rather than alone in a menu
  if (more.length === 1) shown.push(more.pop()!);
  return { shown, more };
}
