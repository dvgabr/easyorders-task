import { useQuery } from '@tanstack/react-query';
import { mapProduct } from '../lib/mapper/productMapper';
import { getProduct } from '../lib/api/product';

/** Query hook: knows about caching, not about where the product comes from. */
export function useProduct(slug: string) {

  return useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      const dto = await getProduct(slug);
      return mapProduct(dto);
    },
    staleTime: 1000 * 60 * 5,
  });
}
