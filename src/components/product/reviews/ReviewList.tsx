import { useState } from 'react';
import { Funnel } from 'lucide-react';
import { ReviewItem } from './ReviewItem';
import type { ReviewTab } from './reviewTopics';
import type { Review } from '../../../types/product';
import { ReviewsPagination } from './ReviewsPagination';

interface Props {
  reviews: Review[];
  tab: ReviewTab;
  liked: Record<string, boolean>;
  filtersExpanded: boolean;
  onTabChange: (tab: ReviewTab) => void;
  onToggleFilters: () => void;
  onToggleLike: (id: string) => void;
}

const tabs: { value: ReviewTab; label: string }[] = [
  { value: 'all', label: 'All Reviews' },
  { value: 'media', label: 'With Photo & Video' },
  { value: 'description', label: 'With Description' },
];

/** Review tabs, mobile filter toggle and the filtered review list. */
export function ReviewList({
  reviews,
  tab,
  liked,
  filtersExpanded,
  onTabChange,
  onToggleFilters,
  onToggleLike,
}: Props) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(reviews.length / 5));
  const currentPage = Math.min(page, totalPages);
  const visibleReviews = reviews.slice((currentPage - 1) * 5, currentPage * 5);

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-6">
      <div>
        <h3 className="mb-4 text-lg font-semibold tracking-tight text-ink-strong sm:text-xl">
          Review Lists
        </h3>
        <div className="flex  gap-3">
          <div className="flex flex-1 flex-wrap items-center gap-3 overflow-x-auto pb-1">
            {tabs.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => onTabChange(value)}
                aria-pressed={tab === value}
                className={`rounded-lg border px-4 py-2.5 text-sm font-medium leading-relaxed transition ${
                  tab === value
                    ? 'border-[#333333] bg-[#ebebeb] text-ink'
                    : 'border-line bg-white text-ink hover:border-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleFilters}
            aria-label="Toggle filters"
            aria-expanded={filtersExpanded}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition lg:hidden ${
              filtersExpanded
                ? 'border-ink bg-canvas text-ink'
                : 'border-line bg-white text-ink-muted hover:border-ink hover:text-ink'
            }`}
          >
            <Funnel size={18} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {reviews.length === 0 && (
          <p className="rounded-lg border border-line p-6 text-sm text-ink-muted">
            No reviews match these filters yet.
          </p>
        )}

        {visibleReviews.map((review) => (
          <ReviewItem
            key={review.id}
            review={review}
            liked={Boolean(liked[review.id])}
            onToggleLike={() => onToggleLike(review.id)}
          />
        ))}
        {totalPages > 1 && (
          <div className="flex justify-center items-center">
            <ReviewsPagination
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>
    </div>
  );
}
