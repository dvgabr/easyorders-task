import { describe, expect, it, vi } from 'vitest';
import { trackEvent } from './trackEvent';

describe('trackEvent', () => {
  it('emits an inspectable event and forwards it to an optional dataLayer', () => {
    const listener = vi.fn();
    const dataLayer: Array<Record<string, unknown>> = [];
    window.addEventListener('product-page:analytics', listener);
    Object.assign(window, { dataLayer });

    trackEvent('add_to_cart', { productId: 'p1', quantity: 2 });

    expect(listener).toHaveBeenCalledTimes(1);
    const detail = (listener.mock.calls[0][0] as CustomEvent).detail;
    expect(detail).toMatchObject({
      name: 'add_to_cart',
      payload: { productId: 'p1', quantity: 2 },
    });
    expect(dataLayer).toEqual([{ event: 'add_to_cart', productId: 'p1', quantity: 2 }]);

    window.removeEventListener('product-page:analytics', listener);
    Reflect.deleteProperty(window, 'dataLayer');
  });
});
