/** Everything needed to identify a purchasable combination. */
export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  name: string;
  imageUrl: string;
  options: Record<string, string>;
  price: number;
  compareAt?: number;
  currency: string;
  quantity: number;
}

export type NewCartItem = Omit<CartItem, 'id'>;
