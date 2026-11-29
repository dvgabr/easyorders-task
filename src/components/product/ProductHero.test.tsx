import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { productFixture } from '../../data/product.fixture';
import { mapProduct } from '../../lib/mapper/productMapper';
import { useWishlistStore } from '../../store/wishlistStore';
import { ProductHero } from './ProductHero';

const product = mapProduct(productFixture);

describe('ProductHero', () => {
  beforeEach(() => {
    useWishlistStore.setState({ ids: [] });
  });

  afterEach(cleanup);

  it('renders ProductInfo without waiting for the gallery chunk', () => {
    render(<ProductHero product={product} />);

    expect(screen.getByRole('heading', { name: productFixture.name })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add To Cart' })).toBeInTheDocument();
  });

  it('replaces the gallery fallback once the lazy chunk resolves', async () => {
    render(<ProductHero product={product} />);

    expect(
      await screen.findByRole('group', { name: 'Product image gallery' })
    ).toBeInTheDocument();
    expect(screen.queryByTestId('product-gallery-fallback')).not.toBeInTheDocument();
  });
});
