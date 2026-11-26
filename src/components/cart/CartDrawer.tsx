import { useEffect } from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { formatAmount } from '../../lib/format/money';
import { trackEvent } from '../../lib/analytics/trackEvent';

export function CartDrawer() {
  const items = useCartStore((state) => state.items);
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const totalPrice = useCartStore((state) => state.totalPrice());

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const currency = items[0]?.currency;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40" onClick={closeCart} aria-hidden />
      <aside
        aria-label="Your cart"
        className="fixed right-0 top-0 z-50 flex h-full w-full flex-col bg-white shadow-xl sm:w-[420px]"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <h2 className="text-[20px] font-semibold text-ink">Your Cart</h2>
            <p className="mt-1 text-[13px] text-ink-muted">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded-lg p-2 transition hover:bg-canvas"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {items.length === 0 && (
            <div className="mt-10 text-center">
              <p className="text-[16px] font-medium text-ink">Your cart is empty.</p>
              <p className="mt-2 text-[14px] text-ink-muted">
                Add a variant to see it here.
              </p>
            </div>
          )}

          {items.map((item) => (
            <article key={item.id} className="flex gap-3 border-b border-line pb-5 last:border-0">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="h-[100px] w-[76px] flex-shrink-0 rounded-lg bg-canvas object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold leading-tight text-ink">{item.name}</p>
                {Object.entries(item.options || {})?.length > 0 && (
                  <p className="mt-1 text-[12px] capitalize text-ink-muted">
                    {Object.entries(item.options)
                      .map(([key, value]) => `${key}: ${value}`)
                      .join(' • ')}
                  </p>
                )}
                <p className="mt-1 text-[14px] font-semibold text-ink">
                  {formatAmount(item.price * item.quantity, item.currency)}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded border border-line transition hover:bg-canvas"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="w-6 text-center text-[13px] font-semibold">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded border border-line transition hover:bg-canvas"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="ml-auto rounded p-1 text-ink-faint transition hover:text-red-600"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="border-t border-line px-6 py-5">
          <div className="mb-4 flex items-center justify-between text-[16px] font-semibold text-ink">
            <span>Total</span>
            <span>{formatAmount(totalPrice, currency)}</span>
          </div>
          <button
            type="button"
            onClick={() => trackEvent('checkout_click', { surface: 'cart_drawer' })}
            className="h-[52px] w-full rounded-lg bg-ink text-[16px] font-semibold text-white transition hover:bg-black"
          >
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
