import { useState } from 'react';
import { Funnel, SlidersHorizontal } from 'lucide-react';
import { config } from '../../config';
import { trackEvent } from '../../lib/analytics/trackEvent';
import type { Review, ReviewBreakdown } from '../../types/product';

interface Props {
  reviews: Review[];
  rating?: number;
  /** Allows showing a summary larger than the handful of loaded review items. */
  breakdown?: ReviewBreakdown[];
}

type ReviewTab = 'all' | 'media' | 'description';

const topicOptions = [
  'Product Quality',
  'Seller Services',
  'Product Price',
  'Shipment',
  'Match with Description',
] as const;

type ReviewTopic = (typeof topicOptions)[number];

const topicKeywords: Record<ReviewTopic, string[]> = {
  'Product Quality': ['quality', 'amazing', 'comfortable', 'fit'],
  'Seller Services': ['seller', 'service', 'shipping', 'delivery'],
  'Product Price': ['price', 'value', 'worth'],
  Shipment: ['shipping', 'delivery', 'arrived'],
  'Match with Description': ['description', 'as described', 'expected'],
};

const readableDate = (date?: string) => {
  if (!date) return '';
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleString(config.locale, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/** Figma-aligned review chart, filter column and review list. */
export function ReviewsSection({ reviews, rating, breakdown }: Props) {
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [tab, setTab] = useState<ReviewTab>('all');
  const [topic, setTopic] = useState<ReviewTopic | null>(null);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const summary =
    breakdown ??
    [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: reviews.filter((review) => review.rating === stars).length,
    }));
  const total = summary.reduce((sum, row) => sum + row.count, 0) || reviews.length;
  const average =
    rating ??
    (summary.length > 0
      ? summary.reduce((sum, row) => sum + row.stars * row.count, 0) / Math.max(total, 1)
      : 0);
  const maxCount = Math.max(...summary.map((row) => row.count), 1);

  const visible = reviews.filter((review) => {
    if (ratingFilter !== null && review.rating !== ratingFilter) return false;
    if (tab === 'media' && !(review.images?.length ?? 0)) return false;
    if (tab === 'description' && !review.text.trim()) return false;
    if (topic) {
      const haystack = review.text.toLowerCase();
      if (!topicKeywords[topic].some((keyword) => haystack.includes(keyword))) return false;
    }
    return true;
  });

  const applyRating = (stars: number) => {
    const next = ratingFilter === stars ? null : stars;
    setRatingFilter(next);
    trackEvent('review_filtered', { filter: 'rating', value: next ?? 'all' });
  };

  const applyTab = (next: ReviewTab) => {
    setTab(next);
    trackEvent('review_filtered', { filter: 'tab', value: next });
  };

  const applyTopic = (next: ReviewTopic) => {
    const value = topic === next ? null : next;
    setTopic(value);
    trackEvent('review_filtered', { filter: 'topic', value: value ?? 'all' });
  };

  const tabButton = (value: ReviewTab, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => applyTab(value)}
      aria-pressed={tab === value}
      className={`rounded-lg border px-4 py-2.5 text-sm font-medium leading-relaxed transition ${
        tab === value
          ? 'border-[#333333] bg-[#ebebeb] text-ink'
          : 'border-line bg-white text-ink hover:border-ink'
      }`}
    >
      {label}
    </button>
  );

  return (
    <section
      id="reviews"
      className="mt-16 flex flex-col gap-6"
      aria-labelledby="reviews-title"
    >
      <h2
        id="reviews-title"
        className="text-2xl font-semibold leading-tight text-ink sm:text-3xl"
      >
        Product Reviews
      </h2>

      <div className="flex max-sm:flex-col gap-6 rounded-lg border border-dashed border-[#b8b8b8] p-4 sm:p-6">
        <div className="flex md:flex-col gap-4 sm:flex-row items-center">
          {/* 80% Yellow Stroke */}
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-[#ffb800]/80">
            <span className="text-xl font-semibold leading-normal text-[#0b0f0e]">
              {average.toFixed(1)}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1" aria-label={`${average.toFixed(1)} out of 5 stars`}>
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

        {/* Breakdown Bars - Rating next to progress bar */}
        <div className="flex flex-1 flex-col gap-3">
          {summary.map((row) => (
            <button
              key={row.stars}
              type="button"
              onClick={() => applyRating(row.stars)}
              aria-pressed={ratingFilter === row.stars}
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
                    ratingFilter === row.stars ? 'bg-ink-muted' : 'bg-ink-strong'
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

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Hide filters on mobile/tablet, show on lg+ */}
        <aside
          className={`${
            showMobileFilters ? 'block' : 'hidden'
          } w-full shrink-0 rounded-lg border border-dashed border-[#bbbbbb] p-6 lg:block lg:w-72`}
        >
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-ink-strong sm:text-xl">
            Reviews Filter
          </h3>
          <div className="my-6 h-px w-full bg-line" />

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-sm font-semibold tracking-tight text-ink">
              Rating
            </legend>
            {[5, 4, 3, 2, 1].map((stars) => (
              <label key={stars} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={ratingFilter === stars}
                  onChange={() => applyRating(stars)}
                  className="h-4 w-4 accent-[#141414]"
                />
                <span className="flex items-center gap-1 text-sm font-semibold text-[#818b9c] sm:text-base">
                  <img src="/figma/review-star.svg" width={18} height={18} alt="" aria-hidden />
                  {stars}
                </span>
              </label>
            ))}
          </fieldset>

          <div className="my-6 h-px w-full bg-line" />

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-sm font-semibold tracking-tight text-ink sm:text-base">
              Review Topics
            </legend>
            {topicOptions.map((option) => (
              <label key={option} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={topic === option}
                  onChange={() => applyTopic(option)}
                  className="h-4 w-4 accent-[#141414]"
                />
                <span className="text-sm font-semibold text-[#818b9c] sm:text-base">
                  {option}
                </span>
              </label>
            ))}
          </fieldset>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <div>
            <h3 className="mb-4 text-lg font-semibold tracking-tight text-ink-strong sm:text-xl">
              Review Lists
            </h3>
            {/* Tabs row: scrolls horizontally on small screens; filter button pinned right */}
            <div className="flex items-center gap-3">
              <div className="flex flex-1 items-center gap-3 overflow-x-auto pb-1">
                {tabButton('all', 'All Reviews')}
                {tabButton('media', 'With Photo & Video')}
                {tabButton('description', 'With Description')}
              </div>

              {/* Filter Icon visible only on mobile/tablet, pinned right next to tabs */}
              <button
                type="button"
                onClick={() => setShowMobileFilters((prev) => !prev)}
                aria-label="Toggle filters"
                aria-expanded={showMobileFilters}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition lg:hidden ${
                  showMobileFilters
                    ? 'border-ink bg-canvas text-ink'
                    : 'border-line bg-white text-ink-muted hover:border-ink hover:text-ink'
                }`}
              >
                <Funnel size={18} />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            {visible.length === 0 && (
              <p className="rounded-lg border border-line p-6 text-sm text-ink-muted">
                No reviews match these filters yet.
              </p>
            )}

            {visible.map((review) => {
              const isLiked = Boolean(liked[review.id]);
              const likeCount = (review.likes ?? 0) + (isLiked ? 1 : 0);
              return (
                <article key={review.id} className="border-b border-line pb-8 last:border-0">
                  <div className="flex flex-col gap-4">
                    {/* Stars */}
                    <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <img
                          key={star}
                          src="/figma/review-star.svg"
                          width={20}
                          height={20}
                          alt=""
                          aria-hidden
                          className={star <= review.rating ? '' : 'opacity-25'}
                        />
                      ))}
                    </div>

                    {/* Review text + date */}
                    <div className="flex flex-col gap-1">
                      <p className="text-base font-semibold leading-snug tracking-tight text-ink sm:text-lg">
                        {review.text}
                      </p>
                      <p className="text-sm leading-relaxed text-[#818b9c] sm:text-base">
                        {readableDate(review.date)}
                      </p>
                    </div>

                    {/* Author row with like/dislike inline on the right */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {review.avatar ? (
                          <img
                            src={review.avatar}
                            alt=""
                            className="h-8 w-8 shrink-0 rounded-full bg-canvas object-cover"
                          />
                        ) : (
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-canvas text-xs font-semibold text-ink-muted">
                            {review.author.charAt(0).toUpperCase()}
                          </span>
                        )}
                        <span className="truncate text-sm font-medium leading-relaxed text-[#0b0f0e] sm:text-base">
                          {review.author}
                        </span>
                      </div>

                      {/* Smaller like/dislike buttons, pinned to the right of the author row */}
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setLiked((current) => ({ ...current, [review.id]: !current[review.id] }))}
                          aria-pressed={isLiked}
                          aria-label={`Like review by ${review.author}`}
                          className={`flex items-center justify-center gap-1 rounded-md border border-[#e4e9ee] px-2 py-1.5 transition ${
                            isLiked ? 'bg-canvas' : 'bg-white hover:bg-canvas'
                          }`}
                        >
                          <img src="/figma/like.svg" width={16} height={16} alt="" aria-hidden />
                          <span className="text-xs leading-relaxed text-[#0b0f0e] sm:text-sm">
                            {likeCount}
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-label={`Dislike review by ${review.author}`}
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-[#e4e9ee] transition hover:bg-canvas"
                        >
                          <img
                            src="/figma/like-outline.svg"
                            width={16}
                            height={16}
                            alt=""
                            aria-hidden
                            className="rotate-180"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}