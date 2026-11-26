import { useQuery } from '@tanstack/react-query';
import { config } from '../config';
import { useProductRepository } from '../lib/api/productRepositoryContext';
import { mapProduct } from '../lib/mapper/productMapper';

/** Query hook: knows about caching, not about where the product comes from. */
export function useProduct(slug: string = config.productSlug) {
  const repository = useProductRepository();

  return useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      const dto = await repository.getProduct({ slug, join: ['reviews'] });
      return mapProduct(dto);
    },
    staleTime: 1000 * 60 * 5,
  });
}
