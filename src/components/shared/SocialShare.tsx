import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BsFacebook, BsTwitter, BsWhatsapp } from 'react-icons/bs';
import { trackEvent } from '../../lib/analytics/trackEvent';

interface Props {
  title: string;
}

/** Social sharing row required by the product-page brief. */
export function SocialShare({ title }: Props) {
  const [copied, setCopied] = useState(false);
  const url = typeof window === 'undefined' ? '' : window.location.href;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const copy = () => {
    void navigator.clipboard?.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
    trackEvent('product_shared', { channel: 'copy_link' });
  };

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this product">
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Link copied' : 'Copy product link'}
        className="flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-[13px] font-medium text-ink-muted transition hover:border-ink hover:text-ink"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? 'Copied' : 'Copy link'}
      </button>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on Facebook"
        onClick={() => trackEvent('product_shared', { channel: 'facebook' })}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-muted transition hover:border-ink hover:text-ink"
      >
        <BsFacebook size={16} />
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on X"
        onClick={() => trackEvent('product_shared', { channel: 'x' })}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-muted transition hover:border-ink hover:text-ink"
      >
        <BsTwitter size={16} />
      </a>
      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on WhatsApp"
        onClick={() => trackEvent('product_shared', { channel: 'whatsapp' })}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-muted transition hover:border-ink hover:text-ink"
      >
        <BsWhatsapp size={16} />
      </a>
    </div>
  );
}
