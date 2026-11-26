import { useCallback } from 'react';
import { createCartItem } from '../lib/cart/createCartItem';
import { useCartStore } from '../store/cartStore';
import type { Product, ProductVariant, Selection } from '../types/product';

/**
 * Adds the current selection to the cart and reveals the cart drawer.
 * Keeping the drawer reveal here guarantees every add has visible feedback.
 */
export function useAddToCart(
  product: Product,
  variant: ProductVariant | undefined,
  selection: Selection,
  imageUrl?: string
) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  return useCallback(
    (quantity: number) => {
      addItem(createCartItem({ product, variant, selection, imageUrl, quantity }));
      openCart();
    },
    [addItem, openCart, product, variant, selection, imageUrl]
  );
}
