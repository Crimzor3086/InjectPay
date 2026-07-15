import { create } from "zustand";

export interface AppState {
  sidebarOpen: boolean;
  theme: "dark";
}

export interface AppActions {
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export type AppStore = AppState & AppActions;

export const useAppStore = create<AppStore>()((set) => ({
  // State
  sidebarOpen: false,
  theme: "dark",

  // Actions
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
}));