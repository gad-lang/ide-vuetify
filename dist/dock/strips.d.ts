import type { DockPanel, PanelAction, StripButton, StripSide } from "./types";
/** chevronOf is the chevron of a strip button: where its panel goes when it
 * opens, back when it is open. */
export declare function chevronOf(side: StripSide, open: boolean): string;
/** stripButtonOf is the strip button of the panel p (its toolbarButton): in
 * its strip — its placement's when not given. */
export declare function stripButtonOf(p: DockPanel): StripButton;
/** The buttons of each strip, at its start and at its end. */
export interface StripGroups {
    left: StripButton[];
    right: StripButton[];
    bottom: {
        start: StripButton[];
        end: StripButton[];
    };
}
/** groupStrips puts the buttons in their strips, in their order; a temporary
 * one only while its panel is open (isOpen). */
export declare function groupStrips(buttons: StripButton[], isOpen: (id: string) => boolean): StripGroups;
/** badgeText is the text of a badge: none for an empty one or zero. */
export declare function badgeText(badge: number | string | undefined): string;
/** splitActions are the actions of a panel shown in its header (the primary
 * ones always, then the others in their order up to inline in all) and those
 * in its overflow menu. */
export declare function splitActions(actions: PanelAction[], inline: number): {
    shown: PanelAction[];
    more: PanelAction[];
};
