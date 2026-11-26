import { Star } from 'lucide-react';

interface Props {
  rating: number;
  size?: number;
  showEmpty?: boolean;
}

export function StarRating({ rating, size = 16, showEmpty = true }: Props) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = rating >= i;
        const half = !filled && rating > i - 1;
        return (
          <Star
            key={i}
            size={size}
            className={
              filled || half
                ? 'fill-amber-400 text-amber-400'
                : showEmpty
                ? 'fill-gray-200 text-gray-200'
                : 'hidden'
            }
          />
        );
      })}
    </div>
  );
}