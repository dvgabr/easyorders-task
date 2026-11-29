import type { ReviewBreakdown } from '../../../types/product';

interface Props {
  average: number;
  total: number;
  breakdown: ReviewBreakdown[];
  maxCount: number;
  activeRating: number | null;
  onRating: (stars: number) => void;
}

/** Overall score and clickable rating breakdown. */
export function ReviewSummary({
  average,
  total,
  breakdown,
  maxCount,
  activeRating,
  onRating,
}: Props) {
  return (
    <div className="flex max-sm:flex-col gap-6 rounded-lg border-2 border-dashed border-[#A3A3A3]/35 p-4 sm:p-6">
      <div className="flex md:flex-col gap-4 sm:flex-row items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-[#ffb800]/80">
          <span className="text-xl font-semibold leading-normal text-[#0b0f0e]">
            {average.toFixed(1)}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <div
            className="flex items-center gap-1"
            aria-label={`${average.toFixed(1)} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <img
                key={star}
                src="/figma/review-star.svg"
                width={20}
                height={20}
                alt=""
                aria-hidden
                className={star <= Math.round(average) ? '' : 'opacity-25'}
              />
            ))}
          </div>
          <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
            from {total.toLocaleString()} reviews
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        {breakdown.map((row) => (
          <button
            key={row.stars}
            type="button"
            onClick={() => onRating(row.stars)}
            aria-pressed={activeRating === row.stars}
            aria-label={`Filter by ${row.stars} star reviews`}
            className="flex w-full items-center gap-3 text-left"
          >
            <span className="flex w-12 shrink-0 items-center gap-1 text-sm font-medium text-[#0b0f0e] sm:text-base">
              {row.stars}.0
              <img src="/figma/review-star.svg" width={20} height={20} alt="" aria-hidden />
            </span>
            <span className="h-2 flex-1 overflow-hidden rounded-lg bg-[#e4e9ee]">
              <span
                className={`block h-full rounded-lg transition-all ${
                  activeRating === row.stars ? 'bg-ink-muted' : 'bg-ink-strong'
                }`}
                style={{ width: `${(row.count / maxCount) * 100}%` }}
              />
            </span>
            <span className="w-12 shrink-0 text-right text-sm font-medium text-[#0b0f0e] sm:text-base">
              {row.count.toLocaleString()}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
