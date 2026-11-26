import type { ApiProductDto } from '../../types/api';

export interface ProductQuery {
  slug: string;
  join?: readonly string[];
}

/** Port implemented by every data source (HTTP, fixture, future cache). */
export interface ProductRepository {
  getProduct(query: ProductQuery): Promise<ApiProductDto>;
}

export class ProductRequestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ProductRequestError';
  }
}

export function isApiProduct(value: unknown): value is ApiProductDto {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Partial<ApiProductDto>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.slug === 'string' &&
    typeof candidate.price === 'number'
  );
}
