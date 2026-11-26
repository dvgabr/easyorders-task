import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

interface WishlistState {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    immer((set, get) => ({
      ids: [],
      toggle: (id) =>
        set((state) => {
          const idx = state.ids.indexOf(id);
          if (idx >= 0) state.ids.splice(idx, 1);
          else state.ids.push(id);
        }),
      has: (id) => get().ids.includes(id),
    })),
    { name: 'wishlist-storage' }
  )
);