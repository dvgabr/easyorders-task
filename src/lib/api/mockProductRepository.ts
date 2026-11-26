import { productFixture } from '../../data/product.fixture';
import type { ApiProductDto } from '../../types/api';
import type { ProductQuery, ProductRepository } from './productRepository';

/** Local implementation for demos and tests. */
export class MockProductRepository implements ProductRepository {
  async getProduct(_query: ProductQuery): Promise<ApiProductDto> {
    return structuredClone(productFixture);
  }
}
