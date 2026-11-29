import { useState } from "react";
import { HandbagIcon, Heart, Menu, Search, User, X } from "lucide-react";
import { useCartStore } from "../../../store/cartStore";
import { useWishlistStore } from "../../../store/wishlistStore";
import { trackEvent } from "../../../lib/analytics/trackEvent";
import Announcments from "./Announcments";
import Categories from "./Categories";
import { Logo } from "../Logo";
const navItems = ["New in", "Women", "Men", "Home & Garden", "Brands"];

/** Header composition from the Figma frame: offer bar, logo row and utility icons. */
export function Header() {
  const count = useCartStore((state) => state.totalItems());
  const openCart = useCartStore((state) => state.openCart);
  const wishlistCount = useWishlistStore((state) => state.ids.length);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Announcments />
      <header className=" bg-white">
        <div className="mx-auto flex h-22 border-b-2 border-dashed border-b-[#A3A3A3]/40 w-full items-center justify-between px-4 sm:px-6 lg:px-8 xl:max-w-content xl:px-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <Logo />
          </div>

          <div className="flex gap-4">
            <nav
              aria-label="Primary"
              className="hidden items-end shrink  gap-8 lg:flex"
            >
               <button type="button" aria-label="Search" className=" hidden md:flex">
                <Search size={20} />
              </button>
              <Categories />
              <button
                type="button"
                className="flex items-center gap-1 text-[16px] font-medium text-ink"
              >
                <User size={20} />
                Sign in
              </button>
            </nav>

            <div className="flex items-center gap-4 sm:gap-6">
              <button type="button" aria-label="Search" className="md:hidden">
                <Search size={20} />
              </button>
              <a
                href="#wishlist"
                aria-label={`Wishlist, ${wishlistCount} items`}
                className="relative hidden sm:block"
              >
                <Heart size={20}/>
               
                {wishlistCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-semibold text-white">
                    {wishlistCount}
                  </span>
                )}
              </a>
              <button
                type="button"
                onClick={() => {
                  trackEvent("checkout_click", { surface: "header_cart" });
                  openCart();
                }}
                aria-label={`Cart, ${count} items`}
                className="relative"
              >
                <HandbagIcon size={20} />
                {count > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-semibold text-white">
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-line bg-white px-4 py-3 lg:hidden"
          >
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
