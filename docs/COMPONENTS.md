# Component reference

Components are presentational unless stated otherwise. Domain types are in `src/types/product.ts`.

## Product page

| Component | Props | Usage |
| --- | --- | --- |
| `ProductPage` | — | Route-level container. Fetches via `useProduct()` and renders loading/error states. |
| `ProductView` | `product: Product` | Orchestrates the Figma-aligned product page. Receives a mapped product; no API calls. |
| `ProductGallery` | `images`, `activeImageUrl?`, `isWishlisted`, `onToggleWishlist` | Main image, up to five thumbnails, zoom and arrow-key navigation. `activeImageUrl` remounts the gallery when a variant changes. |
| `ProductInfo` | `product`, `selection`, `selectedVariant?`, `onSelectOption`, `canSelectOption`, `onAddToCart` | Title, price, stock, description, variations, quantity and both CTAs. |
| `ProductPrice` | `price: Money`, `rating?`, `soldCount?` | Compare-at price, sale price and sold/rating summary. |
| `ProductDescription` | `html: string` | Sanitises API HTML and toggles a three-line clamp with “See More…”. |
| `VariationSelector` | `variations`, `selection`, `onSelect`, `canSelect` | Colour swatches and size chips. Disables unavailable combinations; Left/Right arrows move focus. |
| `ProductShowcase` | `title`, `products`, `comparedIds?`, `onToggleCompare?` | Section header and responsive five-column recommendation row. |
| `ReviewsSection` | `reviews`, `rating?`, `breakdown?` | Review chart, rating/topic filters, media/description tabs and like controls. |
| `CompareDrawer` | — | Reads `compareStore`; renders a bottom tray and accessible comparison dialog. |

Example:

```tsx
<ProductView product={mappedProduct} />
```

`ProductView` centralises the dummy-data decision:

```tsx
const relatedProducts = product.relatedProducts?.length
  ? product.relatedProducts
  : dummyRelatedProducts;
```

## Shared UI

| Component | Props | Usage |
| --- | --- | --- |
| `ProductCard` | `product: RelatedProduct`, `isCompared?`, `onToggleCompare?` | Recommendation card with local Figma imagery and optional compare button. |
| `StarRating` | `rating`, `size?`, `showEmpty?` | Generic star display; reviews use the Figma star asset instead. |
| `QuantityStepper` | `value`, `onChange`, `max?`, `disabled?` | Accessible minus/plus control with min 1 and max constraint. |
| `SocialShare` | `title: string` | Copy-link button plus Facebook, X and WhatsApp share links. |
| `Breadcrumbs` | `items: string[]` | Last item is marked `aria-current="page"`. |
| `ProductPageSkeleton` / `ProductPageError` | `message?`, `onRetry?` | Loading and error states for the route. |

## Layout and drawers

| Component | Props | Usage |
| --- | --- | --- |
| `Header` | — | Offer bar, logo, primary navigation, search, wishlist count and cart button. |
| `Footer` | — | Newsletter form, social links, link columns, language/currency selectors. |
| `CartDrawer` | — | Reads `cartStore`; shows items, quantity controls, removal and total. Closes on Escape. |
| `CompareDrawer` | — | Reads `compareStore`; closes on Escape and supports side-by-side comparison. |

## Hooks

| Hook | Returns | Usage |
| --- | --- | --- |
| `useProduct()` | React Query result for the mapped product | Used by `ProductPage`. |
| `useVariantSelection(product)` | `selection`, `selectOption`, `canSelect`, `selectedVariant`, `selectedImageUrl` | Owns option-selection state and pure availability rules. |
| `useAddToCart(product, variant, selection, imageUrl)` | `(quantity, openCart?) => void` | Builds a `NewCartItem` and writes to `cartStore`. |

## Styling

Tailwind v4 is enabled through `@tailwindcss/vite`. Design tokens are in `tailwind.config.js` (`ink`, `canvas`, `line`, `content`, `Clash Grotesk`, `Raleway`). Global base styles, sanitised description typography, zoom transition and reduced-motion rules are in `src/index.css`. Static design assets are copied to `public/figma/`; runtime code references local paths only.
