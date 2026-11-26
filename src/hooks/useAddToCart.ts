import { useCallback } from 'react';
import { createCartItem } from '../lib/cart/createCartItem';
import { useCartStore } from '../store/cartStore';
import type { Product, ProductVariant, Selection } from '../types/product';

/** Bridges the product view to the cart without leaking store internals into UI. */
export function useAddToCart(
  product: Product,
  variant: ProductVariant | undefined,
  selection: Selection,
  imageUrl?: string
) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  return useCallback(
    (quantity: number, revealCart = false) => {
      addItem(createCartItem({ product, variant, selection, imageUrl, quantity }));
      if (revealCart) openCart();
    },
    [addItem, openCart, product, variant, selection, imageUrl]
  );
}
