import { MdCompare } from 'react-icons/md';
import { formatMoney } from '../../lib/format/money';
import type { RelatedProduct } from '../../types/product';
import { FaStar } from 'react-icons/fa';

interface Props {
  product: RelatedProduct;
  isCompared?: boolean;
  onToggleCompare?: (product: RelatedProduct) => void;
}

/** Recommendation card layout from the Figma related-products row. */
export function ProductCard({ product, isCompared = false, onToggleCompare }: Props) {
  return (
    <article className="group flex h-full w-full min-w-0 flex-col">
      {/* Image Container */}
      <div className="relative aspect-212/284 w-full shrink-0 overflow-hidden rounded-lg bg-canvas">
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
            <MdCompare size={16} title={isCompared ? 'Comparing' : 'Compare'} />
          </button>
        )}
      </div>

      {/* Content Container - flex-1 allows it to fill remaining space */}
      <div className="mt-4 flex flex-1 flex-col gap-2">
        {/* Brand & Price Row */}
        <div className="flex flex-col items-baseline justify-between gap-2">
          {product.brand && (
            <a href='#' className="text-[16px] font-semibold leading-[1.4] tracking-[-0.2px] text-ink-strong">
              {product.brand}
            </a>
          )}
          <p className="text-[18px] font-semibold leading-[1.4] tracking-[-0.2px] text-ink sm:text-[20px]">
            {formatMoney(product.price)}
          </p>
        </div>

        {/* Title - Fixed height to reserve space and line-clamp to prevent overflow */}
        <h4 className="line-clamp-2 h-6 text-[14px] leading-[1.2] text-ink-subtle sm:text-[14px]">
          {product.name}
        </h4>

        {/* Rating & Sold Count - mt-auto pushes this to the very bottom */}
        {(product.rating !== undefined || product.soldCount !== undefined) && (
          <div className="mt-auto flex items-center gap-2 pt-1 text-[14px] leading-[1.6] sm:text-[16px]">
            {product.rating !== undefined && (
              <div className="flex items-center gap-2 text-[#0b0f0e]">
                <FaStar width={24} height={24} className="text-amber-500" />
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