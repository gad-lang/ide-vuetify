import { type PropType } from "vue";
import type { DockviewReadyEvent, VueComponent } from "dockview-vue";
import type { DockState } from "./state";
import "./dock.css";
import { type DockTitles, type PanelAction } from "./types";
/** The common actions of every group, after its active panel's. */
export interface GroupActions {
    maximize?: boolean;
    float?: boolean;
    close?: boolean;
}
declare const _default: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    /** the dockview's components, by name */
    components: {
        type: PropType<Record<string, VueComponent>>;
        required: true;
    };
    /** the state the strips read (createDockState) */
    state: {
        type: PropType<DockState>;
        required: true;
    };
    dark: {
        type: BooleanConstructor;
        default: boolean;
    };
    /** the tab of the panels: dockview's when not given */
    tabComponent: {
        type: PropType<VueComponent>;
        default: undefined;
    };
    /** the actions of the panel id (in its group's header while active) */
    panelActions: {
        type: PropType<(id: string) => PanelAction[] | undefined>;
        default: undefined;
    };
    /** the common actions of every group: none by default */
    groupActions: {
        type: PropType<GroupActions>;
        default: undefined;
    };
    /** how many of a panel's actions are in its header; the others in a menu */
    inlineActions: {
        type: NumberConstructor;
        default: number;
    };
    titles: {
        type: PropType<Partial<DockTitles>>;
        default: undefined;
    };
    onReady: {
        type: PropType<(e: DockviewReadyEvent) => void>;
        default: undefined;
    };
}>, () => import("vue/jsx-runtime").JSX.Element, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    /** the dockview's components, by name */
    components: {
        type: PropType<Record<string, VueComponent>>;
        required: true;
    };
    /** the state the strips read (createDockState) */
    state: {
        type: PropType<DockState>;
        required: true;
    };
    dark: {
        type: BooleanConstructor;
        default: boolean;
    };
    /** the tab of the panels: dockview's when not given */
    tabComponent: {
        type: PropType<VueComponent>;
        default: undefined;
    };
    /** the actions of the panel id (in its group's header while active) */
    panelActions: {
        type: PropType<(id: string) => PanelAction[] | undefined>;
        default: undefined;
    };
    /** the common actions of every group: none by default */
    groupActions: {
        type: PropType<GroupActions>;
        default: undefined;
    };
    /** how many of a panel's actions are in its header; the others in a menu */
    inlineActions: {
        type: NumberConstructor;
        default: number;
    };
    titles: {
        type: PropType<Partial<DockTitles>>;
        default: undefined;
    };
    onReady: {
        type: PropType<(e: DockviewReadyEvent) => void>;
        default: undefined;
    };
}>> & Readonly<{}>, {
    dark: boolean;
    onReady: (e: DockviewReadyEvent) => void;
    titles: Partial<DockTitles>;
    tabComponent: VueComponent;
    panelActions: (id: string) => PanelAction[] | undefined;
    groupActions: GroupActions;
    inlineActions: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
export default _default;
