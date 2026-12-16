import { type PropType } from "vue";
import "./dock.css";
import { type DockTitles, type StripButton } from "./types";
declare const _default: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    /** the buttons, in their order (StripButton) */
    buttons: {
        type: PropType<StripButton[]>;
        default: () => never[];
    };
    /** whether the panel id is open */
    isOpen: {
        type: PropType<(id: string) => boolean>;
        required: true;
    };
    /** the panel expanded over the others (its id), if any */
    maximized: {
        type: StringConstructor;
        default: string;
    };
    titles: {
        type: PropType<Partial<DockTitles>>;
        default: undefined;
    };
    /** a button clicked: open the panel (show), or close it */
    onToggle: {
        type: PropType<(id: string, show: boolean) => void>;
        required: true;
    };
    /** the expand/restore of an open panel clicked */
    onExpand: {
        type: PropType<(id: string) => void>;
        default: undefined;
    };
    /** the close of a temporary panel clicked: by default, onToggle(id, false) */
    onClose: {
        type: PropType<(id: string) => void>;
        default: undefined;
    };
}>, () => import("vue/jsx-runtime").JSX.Element, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    /** the buttons, in their order (StripButton) */
    buttons: {
        type: PropType<StripButton[]>;
        default: () => never[];
    };
    /** whether the panel id is open */
    isOpen: {
        type: PropType<(id: string) => boolean>;
        required: true;
    };
    /** the panel expanded over the others (its id), if any */
    maximized: {
        type: StringConstructor;
        default: string;
    };
    titles: {
        type: PropType<Partial<DockTitles>>;
        default: undefined;
    };
    /** a button clicked: open the panel (show), or close it */
    onToggle: {
        type: PropType<(id: string, show: boolean) => void>;
        required: true;
    };
    /** the expand/restore of an open panel clicked */
    onExpand: {
        type: PropType<(id: string) => void>;
        default: undefined;
    };
    /** the close of a temporary panel clicked: by default, onToggle(id, false) */
    onClose: {
        type: PropType<(id: string) => void>;
        default: undefined;
    };
}>> & Readonly<{}>, {
    onClose: (id: string) => void;
    buttons: StripButton[];
    maximized: string;
    titles: Partial<DockTitles>;
    onExpand: (id: string) => void;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
export default _default;
