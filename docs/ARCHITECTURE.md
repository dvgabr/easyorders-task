# Architecture

## Dependency direction

```text
ApiProductDto (types/api.ts)
  -> productMapper.ts          // anti-corruption layer
  -> domain model              // types/product.ts
  -> repository port           // lib/api/productRepository.ts
  -> hooks                     // hooks/useProduct.ts, useVariantSelection.ts
  -> pages / components        // presentational UI
```

API shapes never leak into UI components. `productMapper.ts` is the only module that imports `ApiProductDto`. The composition root (`app/ProductRepositoryProvider.tsx`) chooses the repository implementation and injects it through React context.

## API integration

- Live adapter: `lib/api/httpProductRepository.ts` calls `GET {VITE_API_BASE_URL}/{slug}?join=reviews`.
- Offline adapter: `lib/api/mockProductRepository.ts` returns the bundled fixture with a small delay.
- Selection: `lib/api/createProductRepository.ts` reads `VITE_USE_MOCK`.
- Fetching: `hooks/useProduct.ts` uses React Query for caching, retry, loading and error state. `pages/ProductPage.tsx` renders skeleton/error components.
- Mapping: wire DTO → domain types, including money, variants, availability, categories, reviews and related products. `buy_now_text` from the API drives the secondary CTA.

The real endpoint can time out in some environments, so the fixture is the default. Dummy recommendations/reviews live in `data/dummyProductExtras.ts` and are replaced automatically when the API returns equivalent arrays.

## State management

Three persisted Zustand stores use Immer for immutable updates:

| Store | Responsibility | Storage key |
| --- | --- | --- |
| `cartStore` | Items, quantity, drawer state, totals | `cart-storage` |
| `wishlistStore` | Product IDs | `wishlist-storage` |
| `compareStore` | Up to three products, comparison dialog | `compare-storage` |

Components subscribe with selectors so a cart badge update does not re-render the whole page. Pure rules live outside stores:

- `lib/cart/createCartItem.ts` builds a cart item from a selected variant.
- `lib/selection/variantSelection.ts` handles default selection, availability and price resolution.
- `lib/format/` handles money and sanitised HTML.

## UI architecture

- `pages/` owns loading/error orchestration.
- `components/product/` owns the product domain UI.
- `components/layout/` owns the offer bar/header and footer.
- `components/cart/` and `components/product/CompareDrawer.tsx` own persisted drawers.
- `components/shared/` contains reusable presentational pieces.

`ProductView` is intentionally free of fetching and direct store writes beyond thin callbacks; hooks and stores are injected through props where it improves testability.

## Analytics

`lib/analytics/trackEvent.ts` is the single tracking seam. It dispatches a `product-page:analytics` `CustomEvent` for local instrumentation and forwards to `window.dataLayer` when a tag manager is present. Events: `add_to_cart`, `checkout_click`, `variant_selected`, `gallery_changed`, `wishlist_toggled`, `review_filtered`, `product_compared`, `product_shared`, `newsletter_subscribed`.

## PWA

`public/manifest.webmanifest` declares the standalone app shell and `public/sw.js` caches the shell plus same-origin GET responses with a cache-first strategy for static assets and network-first navigation. Registration only happens in production and failure is non-fatal.

## Testing strategy

- `src/**/*.test.ts(x)` with Vitest: mapper, variant rules, stores, analytics and component interactions.
- `e2e/product-flow.spec.ts` with Playwright: variant selection → cart → quantity/removal, gallery keyboard navigation and product comparison.
- Run `npm test`, `npm run lint`, `npm run build` and `npm run test:e2e` before release.
