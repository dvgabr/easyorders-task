import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { trackEvent } from '../../lib/analytics/trackEvent';

const navItems = ['New in', 'Women', 'Men', 'Home & Garden', 'Brands'];

/** Header composition from the Figma frame: offer bar, logo row and utility icons. */
export function Header() {
  const count = useCartStore((state) => state.totalItems());
  const openCart = useCartStore((state) => state.openCart);
  const wishlistCount = useWishlistStore((state) => state.ids.length);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-ink text-white">
        <div className="mx-auto flex h-[42px] w-full items-center justify-center gap-4 px-4 text-center sm:px-6 lg:px-8 xl:max-w-content xl:px-0">
          <p className="text-[12px] leading-[1.2] font-medium sm:text-[14px]">
            New season coming!&nbsp; Discount 10% for all product!&nbsp;{' '}
            <a href="#product" className="underline underline-offset-2">
              Checkout Now!
            </a>
          </p>
          <span className="hidden h-[18px] w-[49px] items-center justify-center rounded-[23px] bg-[#383838] text-[12px] leading-none sm:flex">
            20:40
          </span>
        </div>
      </div>

      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-[88px] w-full items-center justify-between px-4 sm:px-6 lg:px-8 xl:max-w-content xl:px-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <a href="/" aria-label="John Lewis home" className="block">
              <img src="/figma/header-logo.png" width={170} height={32} alt="John Lewis & Partners" />
            </a>
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 text-[16px] font-medium text-ink"
                aria-haspopup="true"
              >
                Categories
                <img src="/figma/icon-categories.svg" width={20} height={20} alt="" aria-hidden />
              </button>
              <div className="invisible absolute left-0 top-full z-40 w-56 rounded-b-lg border border-line bg-white py-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href="#product"
                    className="block px-4 py-2 text-sm text-ink-muted hover:bg-canvas hover:text-ink"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
            <button type="button" className="flex items-center gap-1 text-[16px] font-medium text-ink">
              <img src="/figma/icon-user.svg" width={20} height={20} alt="" aria-hidden />
              Sign in
            </button>
          </nav>

          <div className="flex items-center gap-4 sm:gap-6">
            <button type="button" aria-label="Search">
              <img src="/figma/icon-search.svg" width={20} height={20} alt="" aria-hidden />
            </button>
            <a href="#wishlist" aria-label={`Wishlist, ${wishlistCount} items`} className="relative hidden sm:block">
              <img src="/figma/icon-heart.svg" width={20} height={20} alt="" aria-hidden />
              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-semibold text-white">
                  {wishlistCount}
                </span>
              )}
            </a>
            <button
              type="button"
              onClick={() => {
                trackEvent('checkout_click', { surface: 'header_cart' });
                openCart();
              }}
              aria-label={`Cart, ${count} items`}
              className="relative"
            >
              <img src="/figma/icon-bag.svg" width={20} height={20} alt="" aria-hidden />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-semibold text-white">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-line bg-white px-4 py-3 lg:hidden">
            <div className="flex flex-col">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#product"
                  onClick={() => setMenuOpen(false)}
                  className="py-2 text-sm font-medium text-ink"
                >
                  {item}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
