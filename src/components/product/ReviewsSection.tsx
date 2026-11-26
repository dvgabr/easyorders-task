import { useState } from 'react';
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
      className={`rounded-lg border px-[16px] py-[10px] text-[14px] font-medium leading-[1.6] transition ${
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
      className="mt-[64px] flex flex-col gap-[24px]"
      aria-labelledby="reviews-title"
    >
      <h2
        id="reviews-title"
        className="text-[24px] font-semibold leading-[1.2] text-ink sm:text-[28px]"
      >
        Product Reviews
      </h2>

      <div className="flex flex-col gap-[24px] rounded-lg border border-dashed border-[#b8b8b8] p-[16px] sm:p-[23px]">
        <div className="flex flex-col gap-[16px] sm:flex-row sm:items-center">
          <div className="flex h-[84px] w-[84px] flex-shrink-0 items-center justify-center rounded-full border-[3px] border-[#ccd6de]">
            <span className="text-[20px] font-semibold leading-[1.4] text-[#0b0f0e]">
              {average.toFixed(1)}
            </span>
          </div>
          <div className="flex flex-col gap-[8px]">
            <div className="flex items-center gap-[4px]" aria-label={`${average.toFixed(1)} out of 5 stars`}>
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
            <p className="text-[14px] leading-[1.6] text-ink-muted sm:text-[16px]">
              from {total.toLocaleString()} reviews
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-[12px]">
          {summary.map((row) => (
            <button
              key={row.stars}
              type="button"
              onClick={() => applyRating(row.stars)}
              aria-pressed={ratingFilter === row.stars}
              aria-label={`Filter by ${row.stars} star reviews`}
              className="flex w-full items-center gap-[12px] text-left"
            >
              <span className="flex w-[46px] flex-shrink-0 items-center gap-[4px] text-[14px] font-medium text-[#0b0f0e] sm:text-[16px]">
                {row.stars}.0
                <img src="/figma/review-star.svg" width={20} height={20} alt="" aria-hidden />
              </span>
              <span className="h-[8px] flex-1 overflow-hidden rounded-lg bg-[#e4e9ee]">
                <span
                  className={`block h-full rounded-lg transition-all ${
                    ratingFilter === row.stars ? 'bg-ink-muted' : 'bg-ink-strong'
                  }`}
                  style={{ width: `${(row.count / maxCount) * 100}%` }}
                />
              </span>
              <span className="w-[48px] flex-shrink-0 text-right text-[14px] font-medium text-[#0b0f0e] sm:text-[16px]">
                {row.count.toLocaleString()}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-[24px] lg:flex-row lg:items-start">
        <aside className="w-full flex-shrink-0 rounded-lg border border-dashed border-[#bbbbbb] p-[23px] lg:w-[278px]">
          <h3 className="text-[18px] font-semibold leading-[1.4] tracking-[-0.2px] text-ink-strong sm:text-[20px]">
            Reviews Filter
          </h3>
          <div className="my-[24px] h-px w-full bg-line" />

          <fieldset className="flex flex-col gap-[12px]">
            <legend className="mb-[12px] text-[14px] font-semibold tracking-[-0.2px] text-ink">
              Rating
            </legend>
            {[5, 4, 3, 2, 1].map((stars) => (
              <label key={stars} className="flex cursor-pointer items-center gap-[8px]">
                <input
                  type="checkbox"
                  checked={ratingFilter === stars}
                  onChange={() => applyRating(stars)}
                  className="h-[18px] w-[18px] accent-[#141414]"
                />
                <span className="flex items-center gap-[4px] text-[14px] font-semibold text-[#818b9c] sm:text-[16px]">
                  <img src="/figma/review-star.svg" width={18} height={18} alt="" aria-hidden />
                  {stars}
                </span>
              </label>
            ))}
          </fieldset>

          <div className="my-[24px] h-px w-full bg-line" />

          <fieldset className="flex flex-col gap-[12px]">
            <legend className="mb-[12px] text-[14px] font-semibold tracking-[-0.2px] text-ink sm:text-[16px]">
              Review Topics
            </legend>
            {topicOptions.map((option) => (
              <label key={option} className="flex cursor-pointer items-center gap-[8px]">
                <input
                  type="checkbox"
                  checked={topic === option}
                  onChange={() => applyTopic(option)}
                  className="h-[18px] w-[18px] accent-[#141414]"
                />
                <span className="text-[14px] font-semibold text-[#818b9c] sm:text-[16px]">
                  {option}
                </span>
              </label>
            ))}
          </fieldset>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-[24px]">
          <div>
            <h3 className="mb-[16px] text-[18px] font-semibold tracking-[-0.2px] text-ink-strong sm:text-[20px]">
              Review Lists
            </h3>
            <div className="flex flex-wrap gap-[12px]">
              {tabButton('all', 'All Reviews')}
              {tabButton('media', 'With Photo & Video')}
              {tabButton('description', 'With Description')}
            </div>
          </div>

          <div className="flex flex-col gap-[32px]">
            {visible.length === 0 && (
              <p className="rounded-lg border border-line p-6 text-[14px] text-ink-muted">
                No reviews match these filters yet.
              </p>
            )}

            {visible.map((review) => {
              const isLiked = Boolean(liked[review.id]);
              const likeCount = (review.likes ?? 0) + (isLiked ? 1 : 0);
              return (
                <article key={review.id} className="border-b border-line pb-[32px] last:border-0">
                  <div className="flex flex-col gap-[20px] sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex flex-col gap-[16px]">
                      <div className="flex items-center gap-[4px]" aria-label={`${review.rating} out of 5 stars`}>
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
                      <div className="flex flex-col gap-[4px]">
                        <p className="text-[16px] font-semibold leading-[1.4] tracking-[-0.2px] text-ink sm:text-[18px]">
                          {review.text}
                        </p>
                        <p className="text-[14px] leading-[1.6] text-[#818b9c] sm:text-[16px]">
                          {readableDate(review.date)}
                        </p>
                      </div>
                      <div className="flex items-center gap-[12px]">
                        {review.avatar ? (
                          <img
                            src={review.avatar}
                            alt=""
                            className="h-[32px] w-[32px] rounded-full bg-canvas object-cover"
                          />
                        ) : (
                          <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-canvas text-[12px] font-semibold text-ink-muted">
                            {review.author.charAt(0).toUpperCase()}
                          </span>
                        )}
                        <span className="text-[14px] font-medium leading-[1.6] text-[#0b0f0e] sm:text-[16px]">
                          {review.author}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-[16px]">
                      <button
                        type="button"
                        onClick={() => setLiked((current) => ({ ...current, [review.id]: !current[review.id] }))}
                        aria-pressed={isLiked}
                        aria-label={`Like review by ${review.author}`}
                        className={`flex w-[80px] items-center justify-center rounded-lg border border-[#e4e9ee] p-[12px] transition ${
                          isLiked ? 'bg-canvas' : 'bg-white hover:bg-canvas'
                        }`}
                      >
                        <img src="/figma/like.svg" width={24} height={24} alt="" aria-hidden />
                        <span className="ml-[8px] text-[14px] leading-[1.6] text-[#0b0f0e] sm:text-[16px]">
                          {likeCount}
                        </span>
                      </button>
                      <button
                        type="button"
                        aria-label={`Dislike review by ${review.author}`}
                        className="flex h-[50px] w-[50px] items-center justify-center rounded-lg border border-[#e4e9ee] transition hover:bg-canvas"
                      >
                        <img
                          src="/figma/like-outline.svg"
                          width={24}
                          height={24}
                          alt=""
                          aria-hidden
                          className="rotate-180"
                        />
                      </button>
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
