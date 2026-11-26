import { beforeEach, describe, expect, it } from 'vitest';
import { useCompareStore } from './compareStore';
import type { RelatedProduct } from '../types/product';

const product = (id: string): RelatedProduct => ({
  id,
  name: `Product ${id}`,
  imageUrl: `/test/${id}.png`,
  price: { amount: 10, currency: 'EGP' },
});

describe('compareStore', () => {
  beforeEach(() => {
    useCompareStore.setState({ items: [], isOpen: false });
  });

  it('toggles products and caps the comparison at three items', () => {
    const store = useCompareStore.getState();

    store.toggle(product('1'));
    store.toggle(product('2'));
    expect(useCompareStore.getState().items.map((item) => item.id)).toEqual(['1', '2']);

    store.toggle(product('1'));
    expect(useCompareStore.getState().items.map((item) => item.id)).toEqual(['2']);

    store.toggle(product('3'));
    store.toggle(product('4'));
    store.toggle(product('5'));
    expect(useCompareStore.getState().items.map((item) => item.id)).toEqual(['3', '4', '5']);
  });

  it('opens, removes and clears the comparison', () => {
    const store = useCompareStore.getState();

    store.toggle(product('1'));
    store.open();
    expect(useCompareStore.getState().isOpen).toBe(true);

    store.remove('1');
    expect(useCompareStore.getState().items).toHaveLength(0);

    store.toggle(product('2'));
    store.clear();
    expect(useCompareStore.getState()).toMatchObject({ items: [], isOpen: false });
  });
});
