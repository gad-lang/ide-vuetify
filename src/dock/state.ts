import { reactive, ref, shallowRef, type Ref, type ShallowRef } from "vue";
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

export function createDockState(): DockState {
  const api = shallowRef<DockviewApi | null>(null);
  const visible = reactive(new Set<string>());
  const maximized = ref("");
  function sync() {
    const dv = api.value;
    if (!dv) return;
    visible.clear();
    for (const p of dv.panels) visible.add(p.id);
    maximized.value = dv.panels.find((p) => p.api.isMaximized())?.id ?? "";
  }
  function toggleMaximized(id: string) {
    const p = api.value?.getPanel(id);
    if (!p) return;
    if (p.api.isMaximized()) p.api.exitMaximized();
    else p.api.maximize();
    sync();
  }
  return { api, visible, maximized, isOpen: (id) => visible.has(id), sync, toggleMaximized };
}
