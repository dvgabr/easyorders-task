import { describe, expect, it } from 'vitest';
import { sanitizeHtml } from './sanitizeHtml';

describe('sanitizeHtml', () => {
  it('removes scripts and inline handlers but keeps safe markup', () => {
    const clean = sanitizeHtml(
      '<script>alert("x")</script><p onclick="alert(1)">Hi <b>there</b></p>'
    );

    expect(clean).not.toContain('<script');
    expect(clean).not.toContain('onclick');
    expect(clean).toContain('<b>there</b>');
  });
});
