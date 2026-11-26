export type AnalyticsEventName =
  | 'add_to_cart'
  | 'checkout_click'
  | 'variant_selected'
  | 'gallery_changed'
  | 'wishlist_toggled'
  | 'review_filtered'
  | 'product_compared'
  | 'product_shared'
  | 'newsletter_subscribed';

interface AnalyticsPayload {
  [key: string]: string | number | boolean | undefined;
}

interface AnalyticsWindow extends Window {
  dataLayer?: Array<{ event: AnalyticsEventName } & AnalyticsPayload>;
}

/**
 * Framework-agnostic analytics seam. The custom event is useful for tests and
 * local instrumentation; dataLayer integration stays optional.
 */
export function trackEvent(name: AnalyticsEventName, payload: AnalyticsPayload = {}): void {
  if (typeof window === 'undefined') return;

  const detail = { name, payload, timestamp: Date.now() };
  window.dispatchEvent(new CustomEvent('product-page:analytics', { detail }));

  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.dataLayer?.push({ event: name, ...payload });
}
