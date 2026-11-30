import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { productFixture } from '../../data/product.fixture';
import { mapProduct } from '../../lib/mapper/productMapper';
import { ProductBadges } from './ProductBadges';

const product = mapProduct(productFixture);
const variant = product.variants[0];

describe('ProductBadges', () => {
  afterEach(cleanup);

  it('shows low stock and category chips', () => {
    render(<ProductBadges product={product} variant={variant} />);

    expect(screen.getByRole('status')).toHaveTextContent(`Only ${variant.quantity} left`);
    expect(screen.getAllByText('Mules')).toHaveLength(2);
    expect(screen.getByText('women heels')).toBeInTheDocument();
  });

  it('reports out of stock even when stock tracking is disabled', () => {
    render(
      <ProductBadges
        product={{ ...product, flags: { ...product.flags, trackStock: false } }}
        variant={{ ...variant, quantity: 0, available: true }}
      />
    );

    expect(screen.getByRole('status')).toHaveTextContent('Out of stock');
  });

  it('shows free shipping and a generic in-stock label when stock is not tracked', () => {
    render(
      <ProductBadges
        product={{ ...product, flags: { ...product.flags, trackStock: false, freeShipping: true } }}
        variant={{ ...variant, quantity: 20 }}
      />
    );

    expect(screen.getByRole('status')).toHaveTextContent('In stock');
    expect(screen.getByText('Free shipping')).toBeInTheDocument();
  });
});
