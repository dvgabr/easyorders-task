import { CartDrawerFooter } from './CartDrawerFooter';
import { CartDrawerHeader } from './CartDrawerHeader';
import { CartItemRow } from './CartItemRow';
import { useCartDrawer } from '../../hooks/useCartDrawer';
import { useCartStore } from '../../store/cartStore';
import { trackEvent } from '../../lib/analytics/trackEvent';

/** Cart popup: modal overlay, item list and checkout summary. */
export function CartDrawer() {
  const items = useCartStore((state) => state.items);
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const totalPrice = useCartStore((state) => state.totalPrice());
  const closeButtonRef = useCartDrawer(isOpen, closeCart);

  if (!isOpen) return null;

  const checkout = () => trackEvent('checkout_click', { surface: 'cart_drawer' });

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40" onClick={closeCart} aria-hidden />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        className="fixed right-0 top-0 z-50 flex h-full w-full flex-col bg-white shadow-xl sm:w-[420px]"
      >
        <CartDrawerHeader
          itemCount={items.length}
          onClose={closeCart}
          closeButtonRef={closeButtonRef}
        />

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
            <CartItemRow
              key={item.id}
              item={item}
              onChangeQuantity={(quantity) => updateQuantity(item.id, quantity)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>

        <CartDrawerFooter
          totalPrice={totalPrice}
          currency={items[0]?.currency}
          onCheckout={checkout}
        />
      </aside>
    </>
  );
}
