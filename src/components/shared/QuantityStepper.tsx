import { Minus, Plus } from 'lucide-react';

interface Props {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  disabled?: boolean;
}

/** Accessible quantity control with min/max constraints. */
export function QuantityStepper({ value, onChange, max = 99, disabled }: Props) {
  return (
    <div className="inline-flex h-[42px] items-center overflow-hidden rounded-lg border border-line">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={disabled || value <= 1}
        aria-label="Decrease quantity"
        className="flex h-full w-10 items-center justify-center transition hover:bg-canvas disabled:opacity-30"
      >
        <Minus size={15} />
      </button>
      <span
        className="w-10 text-center text-[16px] font-semibold text-ink"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={disabled || value >= max}
        aria-label="Increase quantity"
        className="flex h-full w-10 items-center justify-center transition hover:bg-canvas disabled:opacity-30"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
