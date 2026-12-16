import type { Component } from "vue";
/** PanelAction is a button of a panel: in the header of its dockview group
 * when it is the group's active panel (DockShell), or in the title bar of
 * its side panel when there is no dockview (a compact host) — declared once,
 * shown in both. */
export interface PanelAction {
    /** its id (data-panel-action) */
    id: string;
    /** an mdi icon */
    icon: string;
    /** its title (its tooltip) */
    title: string;
    onClick: () => void;
    disabled?: boolean;
    /** a count beside its icon */
    badge?: number | string;
    /** the panel's main action (Apply): kept in sight when the others go to
     * the overflow menu */
    primary?: boolean;
}
/** The strip a panel's button is in, and the side of the strip it goes to. */
export type StripSide = "left" | "right" | "bottom";
/** DockPanel is a panel of a dock: what it renders, where it opens and the
 * button of it in a strip (DockStrips) — the same shape as the IDE's
 * ExtraPanel, so a panel written once serves a dockview (DockShell) and a
 * host of one panel per side. */
export interface DockPanel {
    /** its id: its dockview panel's and its component's (unique among them) */
    id: string;
    /** its title, its tab's and its strip button's */
    label: string;
    /** an mdi icon: its strip button's */
    icon?: string;
    /** what it renders */
    component: Component;
    /** the props it is given */
    props?: Record<string, unknown>;
    /** where it opens: below (default), right, or left */
    placement?: StripSide;
    /** the strip its button is in: by default its placement's */
    strip?: StripSide;
    /** where in its strip its button is: at the start (default) or the end */
    buttonAlign?: "left" | "right";
    /** a button of it in a strip */
    toolbarButton?: boolean;
    /** the expand/restore button beside its strip button while it is open
     * (default true) */
    expand?: boolean;
    /** a count on its strip button (the open annotations, the notes) */
    badge?: number | string;
    /** its actions (PanelAction) */
    actions?: PanelAction[];
}
/** StripButton is a button of a strip: it opens its panel, and closes it;
 * while open, an expand/restore beside it, and a close for a temporary one. */
export interface StripButton {
    id: string;
    label: string;
    icon: string;
    /** the strip it is in */
    side: StripSide;
    /** at the start of its strip (default) or the end */
    align?: "left" | "right";
    /** a count beside its label */
    badge?: number | string;
    disabled?: boolean;
    /** the expand/restore beside it while its panel is open (default true) */
    expand?: boolean;
    /** a panel open for a while (a tool's): a close beside it; its button only
     * while it is open */
    temporary?: boolean;
}
/** The titles of the strips' and the groups' buttons, translated. */
export interface DockTitles {
    expand: string;
    restore: string;
    close: string;
    float: string;
}
export declare const DEFAULT_DOCK_TITLES: DockTitles;
