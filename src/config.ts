/** Single place for environment-driven configuration. */
export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'https://api.easy-orders.net/api/v1',
  productSlug: import.meta.env.VITE_PRODUCT_SLUG ?? 'Sneakers12',
  currency: import.meta.env.VITE_CURRENCY ?? 'EGP',
  locale: import.meta.env.VITE_LOCALE ?? 'en-EG',
} as const;
