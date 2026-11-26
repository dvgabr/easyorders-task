import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { productFixture } from '../data/product.fixture';
import { createDefaultSelection, findVariant } from '../lib/selection/variantSelection';
import { mapProduct } from '../lib/mapper/productMapper';
import { useCartStore } from '../store/cartStore';
import { useAddToCart } from './useAddToCart';

const product = mapProduct(productFixture);

describe('useAddToCart', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], isOpen: false });
  });

  it('adds the selected variant and opens the cart drawer', () => {
    const selection = createDefaultSelection(product);
    const variant = findVariant(product, selection);
    const { result } = renderHook(() => useAddToCart(product, variant, selection));

    act(() => result.current(2));

    const state = useCartStore.getState();
    expect(state.isOpen).toBe(true);
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({
      productId: product.id,
      variantId: variant?.id,
      quantity: 2,
      options: selection,
    });
  });
});
