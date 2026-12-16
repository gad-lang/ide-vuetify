// The dock: the strips of fixed buttons (DockStrips) and the dockview with the
// actions in its groups' headers (DockShell) — the GadIde's, for any app.
export { default as DockStrips } from "./DockStrips";
export { default as DockShell, type GroupActions } from "./DockShell";
export { createDockState, type DockState } from "./state";
export { badgeText, chevronOf, groupStrips, splitActions, stripButtonOf, type StripGroups } from "./strips";
export { DEFAULT_DOCK_TITLES, type DockPanel, type DockTitles, type PanelAction, type StripButton, type StripSide } from "./types";
