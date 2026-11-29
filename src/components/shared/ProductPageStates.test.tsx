import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ProductPageError, ProductPageSkeleton } from './ProductPageStates';

describe('ProductPageStates', () => {
  afterEach(cleanup);

  it('marks the loading skeleton as busy', () => {
    const { container } = render(<ProductPageSkeleton />);

    expect(container.firstChild).toHaveAttribute('aria-busy', 'true');
  });

  it('shows the error message and retries', () => {
    const onRetry = vi.fn();
    render(<ProductPageError message="Offline" onRetry={onRetry} />);

    expect(screen.getByRole('heading', { name: "We couldn't load this product" })).toBeInTheDocument();
    expect(screen.getByText('Offline')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });
});
