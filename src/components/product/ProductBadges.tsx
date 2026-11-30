import { isVariantAvailable } from '../../lib/selection/variantSelection';
import type { Product, ProductVariant } from '../../types/product';

interface Props {
  product: Product;
  variant?: ProductVariant;
}

function stockLabel(product: Product, variant?: ProductVariant) {
  const allVariantsSoldOut =
    product.variants.length > 0 && product.variants.every((item) => !isVariantAvailable(item));

  if ((variant && !isVariantAvailable(variant)) || (!variant && allVariantsSoldOut)) {
    return { text: 'Out of stock', tone: 'bg-red-100 text-red-700' };
  }

  if (variant && product.flags.trackStock && variant.quantity <= 5) {
    return { text: `Only ${variant.quantity} left`, tone: 'bg-amber-100 text-amber-800' };
  }

  return { text: 'In stock', tone: 'bg-emerald-100 text-emerald-700' };
}

/** Stock, shipping and category chips below the price. */
export function ProductBadges({ product, variant }: Props) {
  const stock = stockLabel(product, variant);

  return (
    <div className="flex flex-wrap items-center gap-3 text-[13px]" aria-label="Product highlights">
      <span className={`rounded-full px-2 py-1 font-medium ${stock.tone}`} role="status">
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
