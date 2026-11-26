import { ProductView } from '../components/product/ProductView';
import { ProductPageError, ProductPageSkeleton } from '../components/shared/ProductPageStates';
import { config } from '../config';
import { useProduct } from '../hooks/useProduct';

export function ProductPage() {
  const { data: product, isPending, isError, error, refetch } = useProduct(config.productSlug);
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
