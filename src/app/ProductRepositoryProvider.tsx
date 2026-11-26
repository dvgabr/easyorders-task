import type { ReactNode } from 'react';
import { ProductRepositoryContext } from '../lib/api/productRepositoryContext';
import type { ProductRepository } from '../lib/api/productRepository';

interface Props {
  repository: ProductRepository;
  children: ReactNode;
}

export function ProductRepositoryProvider({ repository, children }: Props) {
  return (
    <ProductRepositoryContext.Provider value={repository}>
      {children}
    </ProductRepositoryContext.Provider>
  );
}
