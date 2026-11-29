import { topicOptions, type ReviewTopic } from './reviewTopics';

interface Props {
  expanded: boolean;
  activeRating: number | null;
  topic: ReviewTopic | null;
  onRating: (stars: number) => void;
  onTopic: (topic: ReviewTopic) => void;
}

/** Rating and topic checkboxes; visible on large screens or when toggled on mobile. */
export function ReviewFilters({
  expanded,
  activeRating,
  topic,
  onRating,
  onTopic,
}: Props) {
  return (
    <aside
      className={`${
        expanded ? 'block' : 'hidden'
      } w-full shrink-0 rounded-lg border-2 border-dashed border-[#A3A3A3]/35 p-6 lg:block lg:w-72`}
    >
      <h3 className="text-lg font-semibold leading-snug tracking-tight text-ink-strong sm:text-xl">
        Reviews Filter
      </h3>
      <div className="my-6 h-px w-full bg-line" />

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-semibold tracking-tight text-ink">Rating</legend>
        {[5, 4, 3, 2, 1].map((stars) => (
          <label key={stars} className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={activeRating === stars}
              onChange={() => onRating(stars)}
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
              onChange={() => onTopic(option)}
              className="h-4 w-4 accent-[#141414]"
            />
            <span className="text-sm font-semibold text-[#818b9c] sm:text-base">{option}</span>
          </label>
        ))}
      </fieldset>
    </aside>
  );
}
