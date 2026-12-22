import { create } from "zustand";

export type AdminTab = "pipeline" | "listings" | "new" | "media";
type AdminState = { tab: AdminTab; search: string; setTab: (tab: AdminTab) => void; setSearch: (search: string) => void };

export const useAdminStore = create<AdminState>((set) => ({
  tab: "pipeline",
  search: "",
  setTab: (tab) => set({ tab }),
  setSearch: (search) => set({ search }),
}));
