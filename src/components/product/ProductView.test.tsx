import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { productFixture } from '../../data/product.fixture';
import { mapProduct } from '../../lib/mapper/productMapper';
import { useCartStore } from '../../store/cartStore';
import { useCompareStore } from '../../store/compareStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { ProductView } from './ProductView';

const product = mapProduct(productFixture);

describe('ProductView', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], isOpen: false });
    useCompareStore.setState({ items: [], isOpen: false });
    useWishlistStore.setState({ ids: [] });
  });

  afterEach(cleanup);

  it('renders the API product and lets a shopper pick a variant', () => {
    render(<ProductView product={product} />);

    expect(
      screen.getByRole('heading', { name: productFixture.name })
    ).toBeInTheDocument();
    expect(screen.getByText(/160/)).toBeInTheDocument();
    expect(screen.getByText(/190/)).toBeInTheDocument();

    const size40 = screen.getByRole('button', { name: '40' });
    expect(size40).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(size40);
    expect(size40).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Add To Cart' }));
    expect(screen.getByText(/Added to Cart/)).toBeInTheDocument();
  });

  it('keeps the related products and reviews sections with display data', () => {
    render(<ProductView product={product} />);

    expect(screen.getByRole('heading', { name: 'Related Product' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Popular this week' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Product Reviews' })).toBeInTheDocument();
    expect(screen.getByText('Darrell Steward')).toBeInTheDocument();
  });

  it('moves through gallery images with the arrow keys', () => {
    render(<ProductView product={product} />);

    const gallery = screen.getByRole('group', { name: 'Product image gallery' });
    const mainImage = () => gallery.querySelector('img');
    const before = mainImage()?.getAttribute('src');

    fireEvent.keyDown(gallery, { key: 'ArrowRight' });

    expect(mainImage()?.getAttribute('src')).not.toBe(before);
  });

  it('filters reviews and toggles product comparison', () => {
    render(<ProductView product={product} />);

    fireEvent.click(screen.getByRole('button', { name: 'Filter by 5 star reviews' }));
    expect(
      screen.queryByText('Great quality and a comfortable fit.')
    ).not.toBeInTheDocument();

    const [compareButton] = screen.getAllByRole('button', {
      name: /Add Wide Leg Cropped Jeans, Denim to comparison/,
    });
    fireEvent.click(compareButton);
    expect(
      screen.getAllByRole('button', {
        name: /Remove Wide Leg Cropped Jeans, Denim from comparison/,
      })
    ).toHaveLength(1);
  });
});
