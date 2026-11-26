import { QuantityStepper } from '../shared/QuantityStepper';

interface Props {
  quantity: number;
  maxQuantity: number;
  showQuantity: boolean;
  disabled: boolean;
  buyNowText: string;
  onQuantityChange: (quantity: number) => void;
  onAddToCart: () => void;
  onCheckout: () => void;
}

/** Quantity control and the two purchase CTAs. */
export function ProductPurchase({
  quantity,
  maxQuantity,
  showQuantity,
  disabled,
  buyNowText,
  onQuantityChange,
  onAddToCart,
  onCheckout,
}: Props) {
  return (
    <div className="flex flex-col gap-6">
      {showQuantity && (
        <div className="flex items-center justify-between">
          <span className="font-label text-[14px] font-semibold text-ink-muted">Quantity</span>
          <QuantityStepper
            value={quantity}
            onChange={onQuantityChange}
            max={maxQuantity}
            disabled={disabled}
          />
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <button
          type="button"
          onClick={onAddToCart}
          disabled={disabled}
          className="h-14.5 w-full rounded-lg bg-ink px-6 text-[18px] font-semibold text-white transition hover:bg-black disabled:opacity-40 sm:w-74"
        >
          Add To Cart
        </button>
        <button
          type="button"
          onClick={onCheckout}
          disabled={disabled}
          className="h-14.5 w-full rounded-lg border border-[#b8b8b8] bg-white px-6 text-[18px] font-medium text-[#333333] transition hover:border-ink disabled:opacity-40 sm:w-50"
        >
          {buyNowText}
        </button>
      </div>
    </div>
  );
}
