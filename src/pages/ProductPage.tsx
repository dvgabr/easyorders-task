import { ProductView } from '../components/product/ProductView';
import { ProductPageError, ProductPageSkeleton } from '../components/shared/ProductPageStates';
import { useProduct } from '../hooks/useProduct';

/** Route-level component: only responsible for loading and error states. */
export function ProductPage() {
  const { data: product, isPending, isError, error, refetch } = useProduct();

  if (isPending) return <ProductPageSkeleton />;

  if (isError || !product) {
    return (
      <ProductPageError
        message={error instanceof Error ? error.message : undefined}
        onRetry={() => void refetch()}
      />
    );
  }

  return <ProductView product={product} />;
}
