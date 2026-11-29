import { beforeEach, describe, expect, it } from 'vitest';
import { useWishlistStore } from './wishlistStore';

describe('wishlistStore', () => {
  beforeEach(() => {
    useWishlistStore.setState({ ids: [] });
  });

  it('toggles a product id and reports membership', () => {
    const store = useWishlistStore.getState();

    expect(store.has('p1')).toBe(false);

    store.toggle('p1');
    expect(useWishlistStore.getState().ids).toEqual(['p1']);
    expect(useWishlistStore.getState().has('p1')).toBe(true);

    store.toggle('p1');
    expect(useWishlistStore.getState().ids).toEqual([]);
    expect(useWishlistStore.getState().has('p1')).toBe(false);
  });
});
