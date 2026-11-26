import type { ApiProductDto } from '../../types/api';
import {
  ProductRequestError,
  isApiProduct,
  type ProductQuery,
  type ProductRepository,
} from './productRepository';

export class HttpProductRepository implements ProductRepository {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async getProduct({ slug, join = [] }: ProductQuery): Promise<ApiProductDto> {
    const url = new URL(
      `${this.baseUrl.replace(/\/$/, '')}/products/slug/clear-theme/${encodeURIComponent(slug)}`
    );
    if (join.length > 0) url.searchParams.set('join', join.join(','));

    let response: Response;
    try {
      response = await fetch(url, { headers: { Accept: 'application/json' } });
    } catch {
      throw new ProductRequestError('Could not reach the product service.');
    }

    if (!response.ok) {
      throw new ProductRequestError(`Product request failed (${response.status}).`);
    }

    let body: unknown;
    try {
      body = await response.json();
    } catch {
      throw new ProductRequestError('The product response was not valid JSON.');
    }

    if (!isApiProduct(body)) {
      throw new ProductRequestError('The product response has an unexpected shape.');
    }

    return body;
  }
}
