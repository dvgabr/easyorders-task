import { createContext, useContext } from 'react';
import type { ProductRepository } from './productRepository';

export const ProductRepositoryContext = createContext<ProductRepository | null>(null);

export function useProductRepository(): ProductRepository {
  const repository = useContext(ProductRepositoryContext);
  if (!repository) {
    throw new Error('ProductRepositoryProvider is missing.');
  }
  return repository;
}
