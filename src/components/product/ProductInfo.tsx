import { useEffect, useState } from 'react';
import { ProductDescription } from './ProductDescription';
import { ProductPrice } from './ProductPrice';
import { VariationSelector } from './VariationSelector';
import { QuantityStepper } from '../shared/QuantityStepper';
import { SocialShare } from '../shared/SocialShare';
import { trackEvent } from '../../lib/analytics/trackEvent';
import {
  getPurchasePrice,
  hasCompleteSelection,
  isVariantAvailable,
} from '../../lib/selection/variantSelection';
import type { Product, ProductVariant, Selection } from '../../types/product';

interface Props {
  product: Product;
  selection: Selection;
  selectedVariant?: ProductVariant;
  onSelectOption: (variation: string, option: string) => void;
  canSelectOption: (variation: string, option: string) => boolean;
  onAddToCart: (quantity: number, openCart?: boolean) => void;
}

function stockLabel(product: Product, variant?: ProductVariant) {
  if (!product.flags.trackStock) return { text: 'In stock', tone: 'text-emerald-700 bg-emerald-200' };
  if (!variant || !isVariantAvailable(variant)) {
    return { text: 'Out of stock', tone: 'text-red-700 bg-red-200' };
  }
  if (variant.quantity <= 5) {
    return { text: `Only ${variant.quantity} left`, tone: 'bg-amber-700' };
  }
  return { text: 'In stock', tone: ' text-emerald-700 bg-emerald-200' };
}

/** Product information column from the Figma frame, with API-driven values. */
export function ProductInfo({
  product,
  selection,
  selectedVariant,
  onSelectOption,
  canSelectOption,
  onAddToCart,
}: Props) {
  const [requestedQuantity, setRequestedQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const maxQuantity =
    selectedVariant && product.flags.trackStock
      ? Math.max(selectedVariant.quantity, 1)
      : 99;
  const quantity = Math.min(requestedQuantity, maxQuantity);
  const canPurchase =
    hasCompleteSelection(product, selection) &&
    (!selectedVariant || isVariantAvailable(selectedVariant));
  const price = getPurchasePrice(product, selectedVariant);
  const stock = stockLabel(product, selectedVariant);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2000);
    return () => window.clearTimeout(timer);
  }, [added]);

  const handleAdd = (openCart = false) => {
    if (!canPurchase) return;
    onAddToCart(quantity, openCart);
    trackEvent(openCart ? 'checkout_click' : 'add_to_cart', {
      productId: product.id,
      variantId: selectedVariant?.id,
      quantity,
      price: price.amount,
    });
    if (!openCart) setAdded(true);
  };

  return (
    <div className="flex w-full flex-col gap-9.5 lg:w-130">
      <div className="flex flex-col gap-14">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-3">
              <p className="text-[14px] font-medium tracking-[0.16px] text-ink-faint sm:text-[16px]">
                {product.brand ?? 'John Lewis ANYDAY'}
              </p>
              <h1 className="font-display text-[28px] font-semibold leading-[1.2] tracking-[-0.18px] text-ink-strong sm:text-[36px]">
                {product.name}
              </h1>
            </div>

            <ProductPrice price={price} rating={product.rating || 4.5} soldCount={product.soldCount || 1234} />

            <div className="flex flex-wrap items-center gap-3 text-[13px]">
              <span className={`font-medium rounded-full px-2  ${stock.tone}`} role="status">
                {stock.text}
              </span>
              {product.flags.freeShipping && (
                <span className="text-ink-muted">Free shipping</span>
              )}
              {product.categories.slice(0, 4).map((category) => (
                <span
                  key={category.id}
                  className="rounded-full bg-canvas px-3 py-1 text-[12px] text-ink-muted"
                >
                  {category.name}
                </span>
              ))}
            </div>
          </div>

          <div className="h-px w-full bg-line" />

          <div className="flex flex-col gap-10">
            <ProductDescription html={product.descriptionHtml} />
            <VariationSelector
              variations={product.variations}
              selection={selection}
              onSelect={onSelectOption}
              canSelect={canSelectOption}
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {!product.flags.hideQuantity && (
            <div className="flex items-center justify-between">
              <span className="font-label text-[14px] font-semibold text-ink-muted">Quantity</span>
              <QuantityStepper
                value={quantity}
                onChange={setRequestedQuantity}
                max={maxQuantity}
                disabled={!canPurchase}
              />
            </div>
          )}

          <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
            <button
              type="button"
              onClick={() => handleAdd()}
              disabled={!canPurchase}
              className="h-14.5 w-full rounded-lg bg-ink px-6 text-[18px] font-semibold text-white transition hover:bg-black disabled:opacity-40 sm:w-74"
            >
              <span aria-live="polite">{added ? '✓ Added to Cart' : 'Add To Cart'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleAdd(true)}
              disabled={!canPurchase}
              className="h-14.5 w-full rounded-lg border border-[#b8b8b8] bg-white px-6 text-[18px] font-medium text-[#333333] transition hover:border-ink disabled:opacity-40 sm:w-50"
            >
              {product.buyNowText}
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <a
          href="#delivery-terms"
          className="w-fit text-[14px] font-medium text-ink-subtle underline underline-offset-[3px] sm:text-[16px]"
        >
          Delivery T&amp;C
        </a>
        <SocialShare title={product.name} />
      </div>
    </div>
  );
}
