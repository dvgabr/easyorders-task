import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist } from 'zustand/middleware';
import type { RelatedProduct } from '../types/product';

const MAX_ITEMS = 3;

interface CompareState {
  items: RelatedProduct[];
  isOpen: boolean;
  toggle: (product: RelatedProduct) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  has: (id: string) => boolean;
}

export const useCompareStore = create<CompareState>()(
  persist(
    immer((set, get) => ({
      items: [],
      isOpen: false,

      toggle: (product) =>
        set((state) => {
          const index = state.items.findIndex((item) => item.id === product.id);
          if (index >= 0) {
            state.items.splice(index, 1);
            return;
          }
          if (state.items.length >= MAX_ITEMS) state.items.shift();
          state.items.push(product);
        }),

      remove: (id) =>
        set((state) => {
          const index = state.items.findIndex((item) => item.id === id);
          if (index >= 0) state.items.splice(index, 1);
        }),

      clear: () =>
        set((state) => {
          state.items = [];
          state.isOpen = false;
        }),

      open: () =>
        set((state) => {
          state.isOpen = true;
        }),

      close: () =>
        set((state) => {
          state.isOpen = false;
        }),

      has: (id) => get().items.some((item) => item.id === id),
    })),
    {
      name: 'compare-storage',
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export const COMPARE_LIMIT = MAX_ITEMS;
