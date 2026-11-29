import { ProductShowcase } from './ProductShowcase';
import { trackEvent } from '../../lib/analytics/trackEvent';
import { useCompareStore } from '../../store/compareStore';
import type { RelatedProduct } from '../../types/product';

interface Props {
  products: RelatedProduct[];
  title: string
}

/** Both recommendation rows share the same comparison behaviour. */
export function ProductRecommendations({ products, title }: Props) {
  const compareItems = useCompareStore((state) => state.items);
  const toggleCompare = useCompareStore((state) => state.toggle);

  const handleCompare = (item: RelatedProduct) => {
    toggleCompare(item);
    trackEvent('product_compared', {
      productId: item.id,
      name: item.name,
      selected: !compareItems.some((candidate) => candidate.id === item.id),
    });
  };

  const comparedIds = compareItems.map((item) => item.id);

  return (
    <>
      <ProductShowcase
        title={title}
        products={products}
        comparedIds={comparedIds}
        onToggleCompare={handleCompare}
      />
     
    </>
  );
}
