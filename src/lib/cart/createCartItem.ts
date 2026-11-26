import type { NewCartItem } from '../../types/cart';
import type { Product, ProductVariant, Selection } from '../../types/product';
import { getPurchasePrice } from '../selection/variantSelection';

export interface CartItemInput {
  product: Product;
  variant?: ProductVariant;
  selection: Selection;
  imageUrl?: string;
  quantity: number;
}

export function createCartItem({
  product,
  variant,
  selection,
  imageUrl,
  quantity,
}: CartItemInput): NewCartItem {
  const price = getPurchasePrice(product, variant);
  return {
    productId: product.id,
    variantId: variant?.id,
    name: product.name,
    imageUrl: imageUrl ?? product.images[0]?.url ?? '',
    options: { ...selection },
    price: price.amount,
    compareAt: price.compareAt,
    currency: price.currency,
    quantity,
  };
}
