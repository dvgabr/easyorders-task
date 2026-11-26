# Component reference

Components are presentational unless stated otherwise. Domain types are in `src/types/product.ts`.

## Product page

| Component | Props | Usage |
| --- | --- | --- |
| `ProductPage` | — | Route-level container. Fetches via `useProduct()` and renders loading/error states. |
| `ProductView` | `product: Product` | Orchestrates sections and chooses live vs. dummy extras. Receives a mapped product; no API calls. |
| `ProductHero` | `product: Product` | Wires variant selection, wishlist and cart state into the gallery/info grid. |
| `ProductGallery` | `images`, `activeImageUrl?`, `isWishlisted`, `onToggleWishlist` | Main image, up to five thumbnails, zoom and arrow-key navigation. `activeImageUrl` remounts the gallery when a variant changes. |
| `ProductInfo` | `product`, `selection`, `selectedVariant?`, `onSelectOption`, `canSelectOption`, `onAddToCart` | Owns quantity/purchase intent; composes the smaller info components below. |
| `ProductHeading` | `brand?`, `name` | Brand line and product title. |
| `ProductBadges` | `product`, `variant?` | Stock label, free-shipping note and category chips. |
| `ProductOptions` | `descriptionHtml`, `variations`, `selection`, `onSelectOption`, `canSelectOption` | Description and variation pickers. |
| `ProductPurchase` | `quantity`, `maxQuantity`, `showQuantity`, `disabled`, `buyNowText`, `onQuantityChange`, `onAddToCart`, `onCheckout` | Quantity stepper and both purchase CTAs. |
| `ProductFooterLinks` | `title` | Delivery link and share controls. |
| `ProductPrice` | `price: Money`, `rating?`, `soldCount?` | Compare-at price, sale price and sold/rating summary. |
| `ProductDescription` | `html: string` | Sanitises API HTML and toggles a three-line clamp with “See More…”. |
| `VariationSelector` | `variations`, `selection`, `onSelect`, `canSelect` | Colour swatches and size chips. Disables unavailable combinations; Left/Right arrows move focus. |
| `ProductRecommendations` | `relatedProducts`, `popularProducts` | Both showcase rows with shared compare behaviour. |
| `ProductShowcase` | `title`, `products`, `comparedIds?`, `onToggleCompare?` | Section header and responsive five-column recommendation row. |
| `ReviewsSection` | `reviews`, `rating?`, `breakdown?` | Owns review filters and composes summary/filters/list. |
| `ReviewSummary` | `average`, `total`, `breakdown`, `maxCount`, `activeRating`, `onRating` | Score circle and clickable rating breakdown. |
| `ReviewFilters` | `expanded`, `activeRating`, `topic`, `onRating`, `onTopic` | Rating and topic checkboxes. |
| `ReviewList` | `reviews`, `tab`, `liked`, `filtersExpanded`, `onTabChange`, `onToggleFilters`, `onToggleLike` | Tabs, mobile filter toggle and review list. |
| `ReviewItem` | `review`, `liked`, `onToggleLike` | One review card. |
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
| `Footer` | — | Composes brand, subscribe, social/contact, link columns and copyright. |
| `FooterBrand` / `Subscribe` / `SocialContact` / `FooterLinks` / `FooterCopyright` | — | Focused footer sections; data lives in `footer/footerData.ts`. |
| `CartDrawer` | — | Reads `cartStore`; modal cart popup with items, quantity controls, removal and total. Closes on Escape/overlay, restores focus. |
| `CartDrawerHeader` / `CartItemRow` / `CartDrawerFooter` | see component props | Presentational parts of the cart popup. |
| `CompareDrawer` | — | Reads `compareStore`; closes on Escape and supports side-by-side comparison. |

## Hooks

| Hook | Returns | Usage |
| --- | --- | --- |
| `useProduct()` | React Query result for the mapped product | Used by `ProductPage`. |
| `useVariantSelection(product)` | `selection`, `selectOption`, `canSelect`, `selectedVariant`, `selectedImageUrl` | Owns option-selection state and pure availability rules. |
| `useAddToCart(product, variant, selection, imageUrl)` | `(quantity) => void` | Builds a `NewCartItem`, writes to `cartStore` and opens the cart drawer. |
| `useCartDrawer(isOpen, onClose)` | `closeButtonRef` | Escape handling, scroll lock and focus management for the cart popup. |

## Styling

Tailwind v4 is enabled through `@tailwindcss/vite`. Design tokens are in `tailwind.config.js` (`ink`, `canvas`, `line`, `content`, `Clash Grotesk`, `Raleway`). Global base styles, sanitised description typography, zoom transition and reduced-motion rules are in `src/index.css`. Static design assets are copied to `public/figma/`; runtime code references local paths only.
