import { useState } from 'react';
import { ReviewFilters } from './reviews/ReviewFilters';
import { ReviewList } from './reviews/ReviewList';
import { ReviewSummary } from './reviews/ReviewSummary';
import {
  matchesTopic,
  type ReviewTab,
  type ReviewTopic,
} from './reviews/reviewTopics';
import { trackEvent } from '../../lib/analytics/trackEvent';
import type { Review, ReviewBreakdown } from '../../types/product';

interface Props {
  reviews: Review[];
  rating?: number;
  /** Allows showing a summary larger than the handful of loaded review items. */
  breakdown?: ReviewBreakdown[];
}

/** Owns review filters; summary, filters and list stay presentational. */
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
    return matchesTopic(review, topic);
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

  const toggleLike = (id: string) => {
    setLiked((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <section id="reviews" className="mt-16 flex flex-col gap-6 border-y-2 py-12 border-dashed border-[#A3A3A3]/35" aria-labelledby="reviews-title">
      <h2
        id="reviews-title"
        className="text-2xl font-semibold leading-tight text-ink sm:text-3xl"
      >
        Product Reviews
      </h2>

      <ReviewSummary
        average={average}
        total={total}
        breakdown={summary}
        maxCount={maxCount}
        activeRating={ratingFilter}
        onRating={applyRating}
      />

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <ReviewFilters
          expanded={showMobileFilters}
          activeRating={ratingFilter}
          topic={topic}
          onRating={applyRating}
          onTopic={applyTopic}
        />
        <ReviewList
          reviews={visible}
          tab={tab}
          liked={liked}
          filtersExpanded={showMobileFilters}
          onTabChange={applyTab}
          onToggleFilters={() => setShowMobileFilters((expanded) => !expanded)}
          onToggleLike={toggleLike}
        />
      </div>
    </section>
  );
}
