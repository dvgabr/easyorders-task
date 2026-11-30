import { Minus, Plus } from 'lucide-react';

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** Accessible quantity control that never leaves the min/max range. */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
}: Props) {
  const safeMax = Math.max(min, max);
  const current = clamp(value, min, safeMax);

  const commit = (next: number) => {
    if (disabled) return;
    onChange(clamp(next, min, safeMax));
  };

  return (
    <div className="inline-flex h-[42px] items-center overflow-hidden rounded-lg border border-line">
      <button
        type="button"
        onClick={() => commit(current - 1)}
        disabled={disabled || current <= min}
        aria-label="Decrease quantity"
        className="flex h-full w-10 items-center justify-center transition hover:bg-canvas disabled:opacity-30"
      >
        <Minus size={15} />
      </button>
      <span
        role="spinbutton"
        tabIndex={disabled ? -1 : 0}
        aria-valuemin={min}
        aria-valuemax={safeMax}
        aria-valuenow={current}
        aria-live="polite"
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
            event.preventDefault();
            commit(current - 1);
          }
          if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
            event.preventDefault();
            commit(current + 1);
          }
        }}
        className="w-10 text-center text-[16px] font-semibold text-ink"
      >
        {current}
      </span>
      <button
        type="button"
        onClick={() => commit(current + 1)}
        disabled={disabled || current >= safeMax}
        aria-label="Increase quantity"
        className="flex h-full w-10 items-center justify-center transition hover:bg-canvas disabled:opacity-30"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
