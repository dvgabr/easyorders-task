interface Props {
  disabled: boolean;
  buyNowText: string;
  onAddToCart: () => void;
  onCheckout: () => void;
}

/** Quantity control and the two purchase CTAs. */
export function ProductPurchase({

  disabled,
  buyNowText,
  onAddToCart,
  onCheckout,
}: Props) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <button
          type="button"
          onClick={onAddToCart}
          disabled={disabled}
          className="h-14.5 w-10/12 md:w-full rounded-lg bg-ink px-6 text-[18px] font-semibold text-white transition hover:bg-black disabled:opacity-40 sm:w-74"
        >
          Add To Cart
        </button>
        <button
          type="button"
          onClick={onCheckout}
          disabled={disabled}
          className="h-14.5 w-7/12 md:w-full rounded-lg border border-[#b8b8b8] bg-white px-6 text-[18px] font-medium text-[#333333] transition hover:border-ink disabled:opacity-40 sm:w-50"
        >
          {buyNowText}
        </button>
      </div>
    </div>
  );
}
