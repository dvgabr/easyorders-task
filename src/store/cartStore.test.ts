import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from './cartStore';
import type { NewCartItem } from '../types/cart';

const item: NewCartItem = {
  productId: 'p1',
  variantId: 'v1',
  name: 'Achilles Pro',
  imageUrl: '/shoe.png',
  options: { color: 'brown', size: '40' },
  price: 160,
  currency: 'EGP',
  quantity: 1,
};

describe('cartStore', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], isOpen: false });
  });

  it('merges identical combinations and computes totals', () => {
    const store = useCartStore.getState();

    store.addItem(item);
    store.addItem({ ...item, quantity: 2 });

    const state = useCartStore.getState();
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(3);
    expect(store.totalItems()).toBe(3);
    expect(store.totalPrice()).toBe(480);
  });

  it('keeps different variants separate', () => {
    const store = useCartStore.getState();

    store.addItem(item);
    store.addItem({ ...item, variantId: 'v2' });

    expect(useCartStore.getState().items).toHaveLength(2);
  });

  it('updates, removes and controls drawer state', () => {
    const store = useCartStore.getState();

    store.addItem(item);
    const [added] = useCartStore.getState().items;

    store.updateQuantity(added.id, 4);
    expect(useCartStore.getState().items[0].quantity).toBe(4);

    store.openCart();
    expect(useCartStore.getState().isOpen).toBe(true);
    store.closeCart();
    expect(useCartStore.getState().isOpen).toBe(false);

    store.updateQuantity(added.id, 0);
    expect(useCartStore.getState().items).toHaveLength(0);

    store.addItem(item);
    store.clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
