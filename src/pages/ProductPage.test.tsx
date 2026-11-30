import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { config } from '../config';
import { getProduct } from '../lib/api/product';
import { ProductPage } from './ProductPage';

vi.mock('../lib/api/product', () => ({
  getProduct: vi.fn(),
}));

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <ProductPage />
    </QueryClientProvider>
  );
}

describe('ProductPage', () => {
  beforeEach(() => {
    vi.mocked(getProduct).mockRejectedValue(new Error('Test request failure'));
  });

  afterEach(() => {
    cleanup();
    window.history.replaceState({}, '', '/');
    vi.clearAllMocks();
  });

  it('uses the slug query parameter when present', () => {
    window.history.replaceState({}, '', '/?slug=another-product');

    renderPage();

    return waitFor(() => {
      expect(getProduct).toHaveBeenCalledWith('another-product');
    });
  });

  it('falls back to the configured slug when the query parameter is empty', () => {
    window.history.replaceState({}, '', '/?slug=%20');

    renderPage();

    return waitFor(() => {
      expect(getProduct).toHaveBeenCalledWith(config.productSlug);
    });
  });

  it('shows the hint for accessing another product', () => {
    renderPage();

    expect(screen.getByRole('note')).toHaveTextContent('?slug={slug}');
  });
});
