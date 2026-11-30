import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { productFixture } from '../../data/product.fixture';
import { mapProduct } from '../../lib/mapper/productMapper';
import type { ApiProductDto } from '../../types/api';
import { CartDrawer } from '../cart/CartDrawer';
import { useCartStore } from '../../store/cartStore';
import { useCompareStore } from '../../store/compareStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { ProductView } from './ProductView';

// The recorded fixture has no stock; purchase flows need a stocked copy.
const stockedFixture: ApiProductDto = {
  ...productFixture,
  variants: productFixture.variants?.map((variant) => ({ ...variant, quantity: 5 })) ?? null,
};

const renderProduct = (dto: ApiProductDto = stockedFixture) =>
  render(
    <>
      <ProductView product={mapProduct(dto)} />
      <CartDrawer />
    </>
  );

describe('ProductView', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], isOpen: false });
    useCompareStore.setState({ items: [], isOpen: false });
    useWishlistStore.setState({ ids: [] });
  });

  afterEach(cleanup);

  it('renders the API product and opens the cart when adding a variant', () => {
    const product = mapProduct(stockedFixture);
    renderProduct();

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

    const cart = screen.getByRole('dialog', { name: 'Your cart' });
    expect(within(cart).getByText(product.name)).toBeInTheDocument();
    expect(useCartStore.getState().isOpen).toBe(true);
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it('restores the stock indicator and category chips', () => {
    renderProduct();

    expect(screen.getByRole('status')).toHaveTextContent('Only 5 left');
    expect(screen.getByText('women heels')).toBeInTheDocument();
  });

  it('clamps the quantity stepper to the selected variant stock', () => {
    renderProduct();

    const stepper = screen.getByRole('spinbutton');
    const increase = screen.getByRole('button', { name: 'Increase quantity' });

    expect(stepper).toHaveAttribute('aria-valuemin', '1');
    expect(stepper).toHaveAttribute('aria-valuemax', '5');

    for (let click = 0; click < 6; click += 1) {
      fireEvent.click(increase);
    }

    expect(stepper).toHaveAttribute('aria-valuenow', '5');
    expect(increase).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Add To Cart' }));
    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it('updates the displayed price when the selected option has its own price', () => {
    renderProduct({
      ...stockedFixture,
      variants:
        stockedFixture.variants?.map((variant) =>
          variant.id === '53a8fbf4-f306-4dec-882a-8fc7aa97e5d5'
            ? { ...variant, price: 250, sale_price: 0 }
            : variant
        ) ?? null,
    });

    expect(screen.getByText(/160/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '40' }));

    expect(screen.getByText(/250/)).toBeInTheDocument();
    expect(screen.queryByText(/160/)).not.toBeInTheDocument();
  });

  it('shows a variant sale price instead of the product sale price', () => {
    renderProduct({
      ...stockedFixture,
      variants:
        stockedFixture.variants?.map((variant) =>
          variant.id === '53a8fbf4-f306-4dec-882a-8fc7aa97e5d5'
            ? { ...variant, price: 200, sale_price: 180 }
            : variant
        ) ?? null,
    });

    fireEvent.click(screen.getByRole('button', { name: '40' }));

    expect(screen.getByText(/180/)).toBeInTheDocument();
    expect(screen.getByText(/200/)).toBeInTheDocument();
    expect(screen.queryByText(/160/)).not.toBeInTheDocument();
  });

  it('blocks purchase when the selected combination has no stock', () => {
    const soldOutFixture: ApiProductDto = {
      ...productFixture,
      variants: productFixture.variants?.map((variant) => ({ ...variant, quantity: 0 })) ?? null,
    };
    renderProduct(soldOutFixture);

    const addButton = screen.getByRole('button', { name: 'Add To Cart' });
    expect(addButton).toBeDisabled();
    expect(screen.getByRole('status')).toHaveTextContent('Out of stock');
    expect(screen.getByRole('button', { name: 'Increase quantity' })).toBeDisabled();

    fireEvent.click(addButton);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('disables an option when every matching variant has zero quantity', () => {
    renderProduct(productFixture);

    expect(productFixture.track_stock).toBe(true);
    expect(productFixture.disable_orders_for_no_stock).toBe(false);

    const size42 = screen.getByRole('button', { name: '42' });
    expect(size42).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'black' }));
    expect(size42).not.toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'brown' }));

    expect(size42).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Add To Cart' })).not.toBeDisabled();
  });

  it('keeps the related products and reviews sections with display data', async () => {
    renderProduct();

    expect(
      await screen.findByRole('heading', { name: 'Related Product' })
    ).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', { name: 'Popular this week' })
    ).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', { name: 'Product Reviews' })
    ).toBeInTheDocument();
    expect(await screen.findByText('Darrell Steward')).toBeInTheDocument();
  });

  it('moves through gallery images with the arrow keys', async () => {
    renderProduct();

    const gallery = await screen.findByRole('group', { name: 'Product image gallery' });
    const mainImage = () => gallery.querySelector('img');
    const before = mainImage()?.getAttribute('src');

    fireEvent.keyDown(gallery, { key: 'ArrowRight' });

    expect(mainImage()?.getAttribute('src')).not.toBe(before);
  });

  it('eager-loads the first two gallery images and lazy-loads the rest', async () => {
    renderProduct();

    const gallery = await screen.findByRole('group', { name: 'Product image gallery' });
    const mainImage = () => gallery.querySelector('img');
    const thumbnails = screen.getAllByRole('button', { name: /^View image/ });

    expect(thumbnails).toHaveLength(5);
    expect(mainImage()).toHaveAttribute('loading', 'eager');
    expect(thumbnails[0].querySelector('img')).toHaveAttribute('loading', 'eager');
    expect(thumbnails[1].querySelector('img')).toHaveAttribute('loading', 'eager');
    thumbnails.slice(2).forEach((thumbnail) => {
      expect(thumbnail.querySelector('img')).toHaveAttribute('loading', 'lazy');
    });

    fireEvent.click(thumbnails[2]);
    expect(mainImage()).toHaveAttribute('loading', 'eager');
  });

  it('filters reviews and toggles product comparison', async () => {
    renderProduct();

    fireEvent.click(
      await screen.findByRole('button', { name: 'Filter by 5 star reviews' })
    );
    expect(
      screen.queryByText('Great quality and a comfortable fit.')
    ).not.toBeInTheDocument();

    const [compareButton] = await screen.findAllByRole('button', {
      name: /Add Wide Leg Cropped Jeans, Denim to comparison/,
    });
    fireEvent.click(compareButton);
    expect(
      await screen.findAllByRole('button', {
        name: /Remove Wide Leg Cropped Jeans, Denim from comparison/,
      })
    ).toHaveLength(1);
  });
});
