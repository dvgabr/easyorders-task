import { useMemo, useState } from 'react';
import { sanitizeHtml } from '../../lib/format/sanitizeHtml';

interface Props {
  html: string;
}

/** Description block nested inside the product info column in the Figma design. */
export function ProductDescription({ html }: Props) {
  const [expanded, setExpanded] = useState(false);
  const safeHtml = useMemo(() => sanitizeHtml(html), [html]);

  if (!safeHtml.trim()) return null;

  return (
    <section className="w-full">
      <h2 className="font-label text-[18px] font-bold leading-[1.2] text-ink-strong sm:text-[20px]">
        Description:
      </h2>
      <div
        className={`product-description mt-2.5 text-[16px] leading-[1.3] text-ink-muted ${
          expanded ? '' : 'line-clamp-3'
        }`}
        dangerouslySetInnerHTML={{ __html: safeHtml }}
      />
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        className="mt-1 text-[16px] inline font-medium leading-[1.2] text-ink underline underline-offset-2"
      >
        {expanded ? 'See Less' : 'See More....'}
      </button>
    </section>
  );
}
