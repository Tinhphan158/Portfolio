import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface NavState {
  indexActiveNav: number | undefined;
  setIndexActiveNav: (index: number) => void;
}

const useNavStore = create<NavState>()(
  persist(
    (set) => ({
      indexActiveNav: undefined,
      setIndexActiveNav: (index) => set({ indexActiveNav: index }),
    }),
    {
      name: "nav-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useNavStore;
