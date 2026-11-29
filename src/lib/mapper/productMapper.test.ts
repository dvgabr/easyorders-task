import { describe, expect, it } from 'vitest';
import { config } from '../../config';
import { productFixture } from '../../data/product.fixture';
import { mapProduct } from './productMapper';

describe('mapProduct', () => {
  const product = mapProduct(productFixture);

  it('maps the wire DTO into domain pricing', () => {
    expect(product.id).toBe(productFixture.id);
    expect(product.slug).toBe('Sneakers12');
    expect(product.price).toEqual({ amount: 160, compareAt: 190, currency: config.currency });
  });

  it('builds a gallery from the thumb, images and colour swatches', () => {
    expect(product.images).toHaveLength(5);
    expect(product.images[0].url).toBe(productFixture.thumb);
    expect(product.images.at(-1)?.url).toContain('1735836966489475540.jpg');
  });

  it('maps variations and keeps image URLs only for image variations', () => {
    expect(product.variations.map((variation) => variation.name)).toEqual([
      'color',
      'size',
    ]);
    expect(product.variations[0].options[0].imageUrl).toContain('1735836944747077894.webp');
    expect(product.variations[1].options[0].imageUrl).toBeUndefined();
  });

  it('resolves variant option ids to names', () => {
    expect(product.variants).toHaveLength(9);
    expect(product.variants[0].options).toEqual({ color: 'brown', size: '38' });
    expect(product.variants.at(-1)?.options).toEqual({ color: 'biege', size: '42' });
  });

  it('marks zero-quantity variants unavailable even when orders are not blocked', () => {
    expect(productFixture.track_stock).toBe(true);
    expect(productFixture.disable_orders_for_no_stock).toBe(false);

    const outOfStock = product.variants.filter((variant) => variant.quantity === 0);
    expect(outOfStock.map((variant) => variant.options)).toEqual([
      { color: 'brown', size: '42' },
      { color: 'biege', size: '42' },
    ]);
    expect(outOfStock.every((variant) => variant.available === false)).toBe(true);
    expect(
      product.variants.filter((variant) => variant.quantity > 0).every((variant) => variant.available)
    ).toBe(true);
  });

  it('makes variants with positive quantity available', () => {
    const stocked = mapProduct({
      ...productFixture,
      variants: productFixture.variants?.map((variant) => ({ ...variant, quantity: 2 })) ?? null,
    });

    expect(stocked.variants.every((variant) => variant.available)).toBe(true);
  });

  it('does not invent data the API did not return', () => {
    expect(product.reviews).toBeUndefined();
    expect(product.relatedProducts).toBeUndefined();
    expect(product.rating).toBeUndefined();
  });
});
