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

  it('defaults nullable wire fields and honours a custom currency', () => {
    const mapped = mapProduct({
      ...productFixture,
      description: null,
      price: null,
      sale_price: null,
      thumb: null,
      images: null,
      variations: null,
      variants: null,
      categories: null,
      custom_currency: ' EGP ',
    });

    expect(mapped.price).toEqual({ amount: 0, currency: 'EGP' });
    expect(mapped.descriptionHtml).toBe('');
    expect(mapped.images).toEqual([]);
    expect(mapped.variations).toEqual([]);
    expect(mapped.variants).toEqual([]);
    expect(mapped.categories).toEqual([]);
  });

  it('does not add compare-at price when the sale price exceeds the base price', () => {
    const mapped = mapProduct({ ...productFixture, price: 100, sale_price: 150 });

    expect(mapped.price).toEqual({ amount: 150, currency: config.currency });
  });

  it('maps reviews and related products supplied by the endpoint', () => {
    const mapped = mapProduct({
      ...productFixture,
      rating: 4,
      sold_count: 25,
      reviews: [
        {
          id: 'r1',
          author_name: 'Shopper',
          body: 'Great fit',
          created_at: '2026-01-01',
          images: ['/review.png'],
        },
      ],
      related_products: [
        {
          ...productFixture,
          id: 'related-1',
          name: 'Related shoes',
          price: 100,
          sale_price: 80,
        },
      ],
    });

    expect(mapped.rating).toBe(4);
    expect(mapped.soldCount).toBe(25);
    expect(mapped.reviews?.[0]).toMatchObject({
      author: 'Shopper',
      text: 'Great fit',
      images: ['/review.png'],
    });
    expect(mapped.relatedProducts?.[0]).toEqual({
      id: 'related-1',
      name: 'Related shoes',
      imageUrl: productFixture.thumb,
      price: { amount: 80, compareAt: 100, currency: config.currency },
    });
  });
});
