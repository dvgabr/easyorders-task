import { X } from 'lucide-react';
import type { RefObject } from 'react';

interface Props {
  itemCount: number;
  onClose: () => void;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
}

export function CartDrawerHeader({ itemCount, onClose, closeButtonRef }: Props) {
  return (
    <div className="flex items-center justify-between border-b border-line px-6 py-5">
      <div>
        <h2 className="text-[20px] font-semibold text-ink">Your Cart</h2>
        <p className="mt-1 text-[13px] text-ink-muted">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </p>
      </div>
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Close cart"
        className="rounded-lg p-2 transition hover:bg-canvas"
      >
        <X size={20} />
      </button>
    </div>
  );
}
