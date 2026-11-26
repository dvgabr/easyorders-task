import DOMPurify from 'dompurify';

/** Product descriptions come from the API, so never render them raw. */
export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    ADD_ATTR: ['target'],
  });
}
