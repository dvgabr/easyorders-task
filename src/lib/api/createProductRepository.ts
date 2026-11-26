import { config } from '../../config';
import { HttpProductRepository } from './httpProductRepository';
import { MockProductRepository } from './mockProductRepository';
import type { ProductRepository } from './productRepository';

/** Composition root for the data source. */
export function createProductRepository(): ProductRepository {
  return config.useMock
    ? new MockProductRepository()
    : new HttpProductRepository(config.apiBaseUrl);
}
