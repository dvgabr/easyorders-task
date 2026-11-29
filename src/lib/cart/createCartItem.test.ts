import { describe, expect, it } from 'vitest';
import { productFixture } from '../../data/product.fixture';
import { mapProduct } from '../mapper/productMapper';
import { createCartItem } from './createCartItem';

const product = mapProduct(productFixture);
const selection = { color: 'brown', size: '40' };

describe('createCartItem', () => {
  it('uses the selected image when the variant changes the gallery', () => {
    const item = createCartItem({
      product,
      variant: product.variants[1],
      selection,
      imageUrl: '/selected-variant.png',
      quantity: 2,
    });

    expect(item).toMatchObject({
      productId: product.id,
      variantId: product.variants[1].id,
      imageUrl: '/selected-variant.png',
      options: selection,
      quantity: 2,
    });
  });

  it('carries the purchase price into the cart', () => {
    const variant = {
      ...product.variants[1],
      price: { amount: 250, compareAt: 300, currency: product.price.currency },
    };

    const item = createCartItem({ product, variant, selection, quantity: 1 });

    expect(item).toMatchObject({
      price: 250,
      compareAt: 300,
      currency: product.price.currency,
    });
  });

  it('inherits the product sale price for a matching variant base price', () => {
    const item = createCartItem({ product, variant: product.variants[1], selection, quantity: 1 });

    expect(item.price).toBe(product.price.amount);
    expect(item.compareAt).toBe(product.price.compareAt);
    expect(item.imageUrl).toBe(product.images[0].url);
  });
});
