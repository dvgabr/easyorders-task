import { formatMoney } from '../../lib/format/money';
import type { RelatedProduct } from '../../types/product';

interface Props {
  product: RelatedProduct;
  isCompared?: boolean;
  onToggleCompare?: (product: RelatedProduct) => void;
}

/** Recommendation card layout from the Figma related-products row. */
export function ProductCard({ product, isCompared = false, onToggleCompare }: Props) {
  return (
    <article className="group relative w-full min-w-0">
      <div className="relative aspect-[212/284] w-full overflow-hidden rounded-lg bg-canvas">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {onToggleCompare && (
          <button
            type="button"
            onClick={() => onToggleCompare(product)}
            aria-pressed={isCompared}
            aria-label={`${isCompared ? 'Remove' : 'Add'} ${product.name} ${isCompared ? 'from' : 'to'} comparison`}
            className={`absolute right-2 top-2 rounded-md px-2 py-1 text-[11px] font-medium shadow-sm transition ${
              isCompared ? 'bg-ink text-white' : 'bg-white/90 text-ink hover:bg-white'
            }`}
          >
            {isCompared ? 'Comparing' : 'Compare'}
          </button>
        )}
      </div>

      <div className="mt-[16px] flex flex-col gap-[8px]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          {product.brand && (
            <p className="text-[16px] font-semibold leading-[1.4] tracking-[-0.2px] text-ink-strong">
              {product.brand}
            </p>
          )}
          <p className="text-[18px] font-semibold leading-[1.4] tracking-[-0.2px] text-ink sm:text-[20px]">
            {formatMoney(product.price)}
          </p>
        </div>
        <h4 className="text-[14px] leading-[1.2] text-ink-subtle sm:text-[16px]">
          {product.name}
        </h4>
        {(product.rating !== undefined || product.soldCount !== undefined) && (
          <div className="flex items-center gap-[8px] text-[14px] leading-[1.6] sm:text-[16px]">
            {product.rating !== undefined && (
              <div className="flex items-center gap-[8px] text-[#0b0f0e]">
                <img src="/figma/review-star.svg" width={24} height={24} alt="" aria-hidden />
                <span>{product.rating.toFixed(1).replace('.', ',')}</span>
              </div>
            )}
            {product.rating !== undefined && product.soldCount !== undefined && (
              <img src="/figma/dot.svg" width={4} height={4} alt="" aria-hidden />
            )}
            {product.soldCount !== undefined && (
              <span className="text-ink-muted">{product.soldCount.toLocaleString()} Sold</span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
