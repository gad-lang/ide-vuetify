import { type Ref, type ShallowRef } from "vue";
import type { DockviewApi } from "dockview-vue";
/** DockState is what the strips see of a dockview: the panels open, the one
 * expanded over the others, and how to expand one and bring it back. */
export interface DockState {
    api: ShallowRef<DockviewApi | null>;
    /** the ids of the panels in the layout */
    visible: Set<string>;
    /** the panel expanded over the others (dockview's maximize), if any */
    maximized: Ref<string>;
    isOpen: (id: string) => boolean;
    /** reads the panels open and the maximized one from the dockview */
    sync: () => void;
    /** expands the panel id over the others, or brings it back */
    toggleMaximized: (id: string) => void;
}
export declare function createDockState(): DockState;
