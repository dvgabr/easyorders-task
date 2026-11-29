import { describe, expect, it } from 'vitest';
import { productFixture } from '../../data/product.fixture';
import { mapProduct } from '../mapper/productMapper';
import {
  createDefaultSelection,
  findVariant,
  getPurchasePrice,
  getSelectedImageUrl,
  hasCompleteSelection,
  isOptionAvailable,
  isVariantAvailable,
} from './variantSelection';

const product = mapProduct(productFixture);
const stockedProduct = {
  ...product,
  variants: product.variants.map((variant) => ({
    ...variant,
    quantity: 5,
    available: true,
  })),
};

describe('variant selection', () => {
  it('defaults to the first purchasable combination', () => {
    expect(createDefaultSelection(stockedProduct)).toEqual({ color: 'brown', size: '38' });
  });

  it('skips a zero-stock first option when choosing the default', () => {
    const firstVariantOutOfStock = mapProduct({
      ...productFixture,
      variants: productFixture.variants?.map((variant, index) =>
        index === 0 ? { ...variant, quantity: 0 } : variant
      ) ?? null,
    });

    expect(createDefaultSelection(firstVariantOutOfStock)).toEqual({
      color: 'brown',
      size: '40',
    });
  });

  it('requires every variation before a selection is complete', () => {
    expect(hasCompleteSelection(product, { color: 'brown' })).toBe(false);
    expect(hasCompleteSelection(product, createDefaultSelection(product))).toBe(true);
  });

  it('finds the matching variant and its colour image', () => {
    const selection = createDefaultSelection(stockedProduct);
    expect(findVariant(stockedProduct, selection)?.id).toBe(
      'f059a8ed-c0d3-47ec-a287-2646db73f625'
    );
    expect(getSelectedImageUrl(stockedProduct, selection)).toContain('1735836944747077894.webp');
  });

  it('blocks options that have no purchasable variant', () => {
    const stockProduct = {
      ...stockedProduct,
      flags: { ...stockedProduct.flags, blockOutOfStock: true },
      variants: stockedProduct.variants.map((variant, index) =>
        index === 0 ? { ...variant, quantity: 0, available: false } : variant
      ),
    };

    expect(isOptionAvailable(stockProduct, {}, 'size', '38')).toBe(true);
    expect(
      isOptionAvailable(stockProduct, { color: 'brown' }, 'size', '38')
    ).toBe(false);
  });

  it('disables zero-quantity variants even when stock flags allow orders', () => {
    expect(product.flags.trackStock).toBe(true);
    expect(product.flags.blockOutOfStock).toBe(false);

    const brown42 = product.variants.find(
      (variant) => variant.options.color === 'brown' && variant.options.size === '42'
    );
    const black42 = product.variants.find(
      (variant) => variant.options.color === 'black' && variant.options.size === '42'
    );

    expect(isVariantAvailable(brown42!)).toBe(false);
    expect(isVariantAvailable({ ...brown42!, available: true, quantity: 0 })).toBe(false);
    expect(isOptionAvailable(product, { color: 'brown' }, 'size', '42')).toBe(false);
    expect(isOptionAvailable(product, { color: 'black' }, 'size', '42')).toBe(true);
    expect(isVariantAvailable(black42!)).toBe(true);
  });

  it('inherits the product sale price when the variant price matches the product base', () => {
    expect(getPurchasePrice(product, product.variants[0])).toEqual(product.price);
  });

  it('uses a distinct variant price as the selected option price', () => {
    const variant = {
      ...product.variants[0],
      price: { amount: 250, currency: product.price.currency },
    };

    expect(getPurchasePrice(product, variant).amount).toBe(250);
  });

  it('lets a variant sale price win over the product price', () => {
    const variant = {
      ...product.variants[0],
      price: { amount: 180, compareAt: 200, currency: product.price.currency },
    };

    expect(getPurchasePrice(product, variant)).toEqual(variant.price);
  });
});
