import { isVariantAvailable } from '../../lib/selection/variantSelection';
import type { Product, ProductVariant } from '../../types/product';

interface Props {
  product: Product;
  variant?: ProductVariant;
}

function stockLabel(product: Product, variant?: ProductVariant) {
  if (!product.flags.trackStock) {
    return { text: 'In stock', tone: 'text-emerald-700 bg-emerald-200' };
  }
  if (!variant || !isVariantAvailable(variant)) {
    return { text: 'Out of stock', tone: 'text-red-700 bg-red-200' };
  }
  if (variant.quantity <= 5) {
    return { text: `Only ${variant.quantity} left`, tone: 'bg-amber-700' };
  }
  return { text: 'In stock', tone: 'text-emerald-700 bg-emerald-200' };
}

/** Stock, shipping and category chips below the price. */
export function ProductBadges({ product, variant }: Props) {
  const stock = stockLabel(product, variant);

  return (
    <div className="flex flex-wrap items-center gap-3 text-[13px]">
      <span className={`font-medium rounded-full px-2  ${stock.tone}`} role="status">
        {stock.text}
      </span>
      {product.flags.freeShipping && (
        <span className="text-ink-muted">Free shipping</span>
      )}
      {product.categories.slice(0, 4).map((category) => (
        <span
          key={category.id}
          className="rounded-full bg-canvas px-3 py-1 text-[12px] text-ink-muted"
        >
          {category.name}
        </span>
      ))}
    </div>
  );
}
