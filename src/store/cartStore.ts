import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist } from 'zustand/middleware';
import type { CartItem, NewCartItem } from '../types/cart';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: NewCartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

const sameCombination = (item: CartItem, incoming: NewCartItem) =>
  item.productId === incoming.productId &&
  item.variantId === incoming.variantId &&
  JSON.stringify(item.options) === JSON.stringify(incoming.options);

export const useCartStore = create<CartState>()(
  persist(
    immer((set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((candidate) =>
            sameCombination(candidate, item)
          );
          if (existing) {
            existing.quantity += item.quantity;
          } else {
            state.items.push({
              ...item,
              id: `${item.productId}-${item.variantId ?? 'default'}-${Date.now()}`,
            });
          }
        }),

      removeItem: (id) =>
        set((state) => {
          state.items = state.items.filter((item) => item.id !== id);
        }),

      updateQuantity: (id, quantity) =>
        set((state) => {
          if (quantity < 1) {
            state.items = state.items.filter((item) => item.id !== id);
            return;
          }
          const item = state.items.find((candidate) => candidate.id === id);
          if (item) item.quantity = quantity;
        }),

      toggleCart: () =>
        set((state) => {
          state.isOpen = !state.isOpen;
        }),
      openCart: () =>
        set((state) => {
          state.isOpen = true;
        }),
      closeCart: () =>
        set((state) => {
          state.isOpen = false;
        }),
      clearCart: () =>
        set((state) => {
          state.items = [];
        }),

      totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    })),
    { name: 'cart-storage' }
  )
);
