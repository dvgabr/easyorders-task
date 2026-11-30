import { ProductView } from '../components/product/ProductView';
import { ProductPageError, ProductPageSkeleton } from '../components/shared/ProductPageStates';
import { config } from '../config';
import { useProduct } from '../hooks/useProduct';

export function ProductPage() {
  const slug = new URLSearchParams(window.location.search).get('slug')?.trim() || config.productSlug;
  const { data: product, isPending, isError, error, refetch } = useProduct(slug);

  return (
    <>
      {isPending ? (
        <ProductPageSkeleton />
      ) : isError || !product ? (
        <ProductPageError
          message={error instanceof Error ? error.message : undefined}
          onRetry={() => void refetch()}
        />
      ) : (
        <ProductView product={product} />
      )}
      <aside
        role="note"
        className="fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-lg bg-gray-900 px-4 py-3 text-center text-sm text-white shadow-lg"
      >
        You can access another product by adding <code>?slug={'{slug}'}</code> to the URL.
      </aside>
    </>
  );
}
