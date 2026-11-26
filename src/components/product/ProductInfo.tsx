import { useState } from 'react';
import { ProductBadges } from './ProductBadges';
import { ProductFooterLinks } from './ProductFooterLinks';
import { ProductHeading } from './ProductHeading';
import { ProductOptions } from './ProductOptions';
import { ProductPrice } from './ProductPrice';
import { ProductPurchase } from './ProductPurchase';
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
  onAddToCart: (quantity: number) => void;
}

type PurchaseEvent = 'add_to_cart' | 'checkout_click';

/** Product information column: owns quantity and purchase intent, delegates presentation. */
export function ProductInfo({
  product,
  selection,
  selectedVariant,
  onSelectOption,
  canSelectOption,
  onAddToCart,
}: Props) {
  const [requestedQuantity, setRequestedQuantity] = useState(1);

  const maxQuantity =
    selectedVariant && product.flags.trackStock
      ? Math.max(selectedVariant.quantity, 1)
      : 99;
  const quantity = Math.min(requestedQuantity, maxQuantity);
  const canPurchase =
    hasCompleteSelection(product, selection) &&
    (!selectedVariant || isVariantAvailable(selectedVariant));
  const price = getPurchasePrice(product, selectedVariant);

  const purchase = (event: PurchaseEvent) => {
    if (!canPurchase) return;
    onAddToCart(quantity);
    trackEvent(event, {
      productId: product.id,
      variantId: selectedVariant?.id,
      quantity,
      price: price.amount,
    });
  };

  return (
    <div className="flex w-full flex-col gap-9.5 lg:w-130">
      <div className="flex flex-col gap-14">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-5">
            <ProductHeading brand={product.brand} name={product.name} />
            <ProductPrice
              price={price}
              rating={product.rating || 4.5}
              soldCount={product.soldCount || 1234}
            />
            <ProductBadges product={product} variant={selectedVariant} />
          </div>

          <div className="h-px w-full bg-line" />

          <ProductOptions
            descriptionHtml={product.descriptionHtml}
            variations={product.variations}
            selection={selection}
            onSelectOption={onSelectOption}
            canSelectOption={canSelectOption}
          />
        </div>

        <ProductPurchase
          quantity={quantity}
          maxQuantity={maxQuantity}
          showQuantity={!product.flags.hideQuantity}
          disabled={!canPurchase}
          buyNowText={product.buyNowText}
          onQuantityChange={setRequestedQuantity}
          onAddToCart={() => purchase('add_to_cart')}
          onCheckout={() => purchase('checkout_click')}
        />
      </div>

      <ProductFooterLinks title={product.name} />
    </div>
  );
}
