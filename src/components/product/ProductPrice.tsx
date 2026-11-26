import { formatMoney } from '../../lib/format/money';
import type { Money } from '../../types/product';

interface Props {
  price: Money;
  rating?: number;
  soldCount?: number;
}

/** Price row: compare-at, sale price, sold count and the single-star rating. */
export function ProductPrice({ price, rating, soldCount }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <div className="flex items-center gap-[16px]">
        {price.compareAt !== undefined && (
          <span className="text-[18px] leading-[1.2] text-ink-muted line-through">
            {formatMoney({ ...price, amount: price.compareAt })}
          </span>
        )}
        <span className="text-[28px] font-semibold leading-[1.2] text-ink">
          {formatMoney(price)}
        </span>
      </div>

      {(soldCount !== undefined || rating !== undefined) && (
        <div className="flex items-center gap-[8px]">
          {soldCount !== undefined && (
            <span className="whitespace-nowrap text-[16px] font-normal leading-none text-ink-muted sm:text-[20px]">
              {soldCount.toLocaleString()} Sold
            </span>
          )}
          {soldCount !== undefined && rating !== undefined && (
            <img src="/figma/dot.svg" width={6} height={6} alt="" aria-hidden />
          )}
          {rating !== undefined && (
            <div className="flex items-center gap-[4px]">
              <img src="/figma/product-star.svg" width={24} height={24} alt="" aria-hidden />
              <span className="text-[20px] font-semibold leading-none text-ink sm:text-[24px]">
                {rating.toFixed(1)}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
