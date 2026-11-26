import { formatAmount } from '../../lib/format/money';

interface Props {
  totalPrice: number;
  currency?: string;
  onCheckout: () => void;
}

export function CartDrawerFooter({ totalPrice, currency, onCheckout }: Props) {
  return (
    <div className="border-t border-line px-6 py-5">
      <div className="mb-4 flex items-center justify-between text-[16px] font-semibold text-ink">
        <span>Total</span>
        <span>{formatAmount(totalPrice, currency)}</span>
      </div>
      <button
        type="button"
        onClick={onCheckout}
        className="h-[52px] w-full rounded-lg bg-ink text-[16px] font-semibold text-white transition hover:bg-black"
      >
        Checkout
      </button>
    </div>
  );
}
