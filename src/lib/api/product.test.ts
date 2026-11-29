import { afterEach, describe, expect, it, vi } from 'vitest';
import { config } from '../../config';
import { productFixture } from '../../data/product.fixture';
import { getProduct } from './product';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('getProduct', () => {
  it('returns a typed product DTO from the slug endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => productFixture,
    });
    vi.stubGlobal('fetch', fetchMock);

    await expect(getProduct('Sneakers12')).resolves.toEqual(productFixture);
    expect(fetchMock).toHaveBeenCalledWith(
      `${config.apiBaseUrl}/products/slug/clear-theme/Sneakers12?join=reviews`
    );
  });

  it('turns a failed response into a query error', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({}) })
    );

    await expect(getProduct('missing-product')).rejects.toThrow(
      'Failed to load product missing-product (500)'
    );
  });

  it('uses the default slug when none is supplied', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => productFixture,
    });
    vi.stubGlobal('fetch', fetchMock);

    await getProduct('');

    expect(fetchMock).toHaveBeenCalledWith(
      `${config.apiBaseUrl}/products/slug/clear-theme/Sneakers12?join=reviews`
    );
  });
});
