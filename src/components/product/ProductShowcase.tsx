import { ProductCard } from '../shared/ProductCard';
import { trackEvent } from '../../lib/analytics/trackEvent';
import type { RelatedProduct } from '../../types/product';

interface Props {
  title: string;
  products: RelatedProduct[];
  comparedIds?: string[];
  onToggleCompare?: (product: RelatedProduct) => void;
}

/** Figma section header + five-column recommendation row. */
export function ProductShowcase({ title, products, comparedIds = [], onToggleCompare }: Props) {
  if (products.length === 0) return null;

  return (
    <section className="mt-16 flex flex-col gap-6" aria-labelledby={`section-${title.replace(/\s+/g, '-')}`}>
      <div className="flex items-end justify-between gap-4">
        <h2
          id={`section-${title.replace(/\s+/g, '-')}`}
          className="text-[22px] font-semibold leading-[1.2] text-ink sm:text-[28px]"
        >
          {title}
        </h2>
        <button
          type="button"
          onClick={() => trackEvent('product_compared', { action: 'view_all', section: title })}
          className="text-[14px] hover:opacity-75 cursor-pointer font-medium leading-[1.2] text-ink-muted underline underline-offset-[3px] sm:text-[16px]"
        >
          View All
        </button>
      </div>

      <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8.75">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isCompared={comparedIds.includes(product.id)}
            onToggleCompare={onToggleCompare}
          />
        ))}
      </div>
    </section>
  );
}
