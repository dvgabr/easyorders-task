# Product page

React 19 + TypeScript + Vite product detail page driven by the EasyOrders product response and aligned with the supplied Figma frame.

## Quick start

Requirements: Node 20.19+ (or 22.12+) and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The bundled API response in `src/data/product.fixture.ts` is the default data source, so the page works offline.

To use the live endpoint:

```bash
VITE_USE_MOCK=false VITE_PRODUCT_SLUG=Sneakers12 npm run dev
```

### Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_USE_MOCK` | `true` | `false` selects the HTTP repository. |
| `VITE_API_BASE_URL` | `https://api.easy-orders.net/api/v1/products/slug` | Base path for live requests. |
| `VITE_PRODUCT_SLUG` | `Sneakers12` | Store/slug path segment used by the live endpoint. |
| `VITE_CURRENCY` | `USD` | Currency used when the API omits one. |
| `VITE_LOCALE` | `en-US` | `Intl.NumberFormat` locale for money and dates. |

Copy `.env.example` (if present) to `.env.local` for local overrides. Never put secrets in `VITE_*` variables: they are embedded in the browser bundle.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite. |
| `npm run build` | Type-check and create `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm test` | Run Vitest unit and component tests. |
| `npm run test:e2e` | Run Playwright E2E flows (`npx playwright install chromium` once). |
| `npm run lint` | Run oxlint. |

## What is implemented

- Figma-aligned offer bar, header, breadcrumb, 1200px content grid, gallery, product info, recommendations, review chart/filter/list and footer.
- API-driven product title, description, images, price/sale price, variations, variants, stock flags, categories and CTA text.
- Related products, popular products and reviews are display-only dummies until the endpoint supplies equivalent data; real API arrays win when present.
- Image gallery with thumbnails, hover/click zoom and arrow-key navigation.
- Variation availability rules, quantity constraints, add-to-cart feedback and a persistent cart drawer.
- Wishlist, product comparison, social sharing, review filtering, analytics events and keyboard-accessible controls.
- PWA manifest and a small app-shell service worker registered in production.
- Loading/error states, React Query caching, sanitised HTML and responsive layouts.

## Documentation

- [Architecture and API integration](docs/ARCHITECTURE.md)
- [Component props and usage](docs/COMPONENTS.md)

## Deployment

```bash
npm ci
npm run build
```

Serve the contents of `dist/` from any static host. Configure an SPA fallback so unknown paths return `index.html`. Set the environment variables listed above at build time; Vite inlines them into the bundle. Examples:

```bash
VITE_USE_MOCK=false VITE_PRODUCT_SLUG=Sneakers12 npm run build
```

For nginx:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

Keep `/sw.js` and `/manifest.webmanifest` at the site root (they are copied from `public/`). Serve them with `Cache-Control: no-cache` so updated shells can replace the old service worker. All other hashed assets can be cached immutably. No server-side runtime or secret is required for this page.
