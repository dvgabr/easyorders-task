import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { productFixture } from '../data/product.fixture';
import { mapProduct } from '../lib/mapper/productMapper';
import { useVariantSelection } from './useVariantSelection';

const product = mapProduct(productFixture);

describe('useVariantSelection', () => {
  it('starts from the first purchasable combination and exposes its variant', () => {
    const { result } = renderHook(() => useVariantSelection(product));

    expect(result.current.selection).toEqual({ color: 'brown', size: '38' });
    expect(result.current.selectedVariant?.id).toBe(
      'f059a8ed-c0d3-47ec-a287-2646db73f625'
    );
  });

  it('recomputes availability and image selection when an option changes', () => {
    const { result } = renderHook(() => useVariantSelection(product));

    expect(result.current.canSelect('size', '42')).toBe(false);

    act(() => result.current.selectOption('color', 'black'));

    expect(result.current.selection).toEqual({ color: 'black', size: '38' });
    expect(result.current.canSelect('size', '42')).toBe(true);
    expect(result.current.selectedImageUrl).toContain('1735836957769748053.webp');
  });

  it('resets the selection when a different product is rendered', () => {
    const { result, rerender } = renderHook(({ currentProduct }) => useVariantSelection(currentProduct), {
      initialProps: { currentProduct: product },
    });

    act(() => result.current.selectOption('size', '40'));
    expect(result.current.selection).toEqual({ color: 'brown', size: '40' });

    const otherProduct = { ...product, id: 'another-product', variations: [], variants: [] };
    rerender({ currentProduct: otherProduct });

    expect(result.current.selection).toEqual({});
    expect(result.current.selectedVariant).toBeUndefined();
  });
});
