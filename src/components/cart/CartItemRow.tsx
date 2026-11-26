import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatAmount } from '../../lib/format/money';
import type { CartItem } from '../../types/cart';

interface Props {
  item: CartItem;
  onChangeQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export function CartItemRow({ item, onChangeQuantity, onRemove }: Props) {
  return (
    <article className="flex gap-3 border-b border-line pb-5 last:border-0">
      <img
        src={item.imageUrl}
        alt={item.name}
        className="h-[100px] w-[76px] flex-shrink-0 rounded-lg bg-canvas object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-semibold leading-tight text-ink">{item.name}</p>
        {Object.entries(item.options || {}).length > 0 && (
          <p className="mt-1 text-[12px] capitalize text-ink-muted">
            {Object.entries(item.options)
              .map(([key, value]) => `${key}: ${value}`)
              .join(' • ')}
          </p>
        )}
        <p className="mt-1 text-[14px] font-semibold text-ink">
          {formatAmount(item.price * item.quantity, item.currency)}
        </p>
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeQuantity(item.quantity - 1)}
            aria-label={`Decrease quantity of ${item.name}`}
            className="flex h-7 w-7 items-center justify-center rounded border border-line transition hover:bg-canvas"
          >
            <Minus size={12} />
          </button>
          <span className="w-6 text-center text-[13px] font-semibold">{item.quantity}</span>
          <button
            type="button"
            onClick={() => onChangeQuantity(item.quantity + 1)}
            aria-label={`Increase quantity of ${item.name}`}
            className="flex h-7 w-7 items-center justify-center rounded border border-line transition hover:bg-canvas"
          >
            <Plus size={12} />
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="ml-auto rounded p-1 text-ink-faint transition hover:text-red-600"
            aria-label={`Remove ${item.name}`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
