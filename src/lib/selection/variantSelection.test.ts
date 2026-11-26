import { describe, expect, it } from 'vitest';
import { productFixture } from '../../data/product.fixture';
import { mapProduct } from '../mapper/productMapper';
import {
  createDefaultSelection,
  findVariant,
  getPurchasePrice,
  getSelectedImageUrl,
  isOptionAvailable,
} from './variantSelection';

const product = mapProduct(productFixture);

describe('variant selection', () => {
  it('defaults to the first purchasable combination', () => {
    expect(createDefaultSelection(product)).toEqual({ color: 'brown', size: '38' });
  });

  it('finds the matching variant and its colour image', () => {
    const selection = createDefaultSelection(product);
    expect(findVariant(product, selection)?.id).toBe(
      'f059a8ed-c0d3-47ec-a287-2646db73f625'
    );
    expect(getSelectedImageUrl(product, selection)).toContain('1735836944747077894.webp');
  });

  it('blocks options that have no purchasable variant', () => {
    const stockProduct = {
      ...product,
      flags: { ...product.flags, blockOutOfStock: true },
      variants: product.variants.map((variant, index) =>
        index === 0 ? { ...variant, quantity: 0, available: false } : variant
      ),
    };

    expect(isOptionAvailable(stockProduct, {}, 'size', '38')).toBe(true);
    expect(
      isOptionAvailable(stockProduct, { color: 'brown' }, 'size', '38')
    ).toBe(false);
  });

  it('inherits the product sale price when a variant has none', () => {
    expect(getPurchasePrice(product, product.variants[0]).amount).toBe(160);
  });
});
