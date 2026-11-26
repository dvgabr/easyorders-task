import { readableDate } from './reviewTopics';
import type { Review } from '../../../types/product';

interface Props {
  review: Review;
  liked: boolean;
  onToggleLike: () => void;
}

/** One review with rating, text, author and like controls. */
export function ReviewItem({ review, liked, onToggleLike }: Props) {
  const likeCount = (review.likes ?? 0) + (liked ? 1 : 0);

  return (
    <article className="border-b border-line pb-8 last:border-0">
      <div className="flex flex-col gap-4">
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

        <div className="flex flex-col gap-1">
          <p className="text-base font-semibold leading-snug tracking-tight text-ink sm:text-lg">
            {review.text}
          </p>
          <p className="text-sm leading-relaxed text-[#818b9c] sm:text-base">
            {readableDate(review.date)}
          </p>
        </div>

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

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleLike}
              aria-pressed={liked}
              aria-label={`Like review by ${review.author}`}
              className={`flex items-center justify-center gap-1 rounded-md border border-[#e4e9ee] px-2 py-1.5 transition ${
                liked ? 'bg-canvas' : 'bg-white hover:bg-canvas'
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
}
