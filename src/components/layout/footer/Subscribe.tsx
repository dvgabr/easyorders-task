import { useState, type SubmitEvent } from 'react';
import { ChevronRight } from 'lucide-react';
import { trackEvent } from '../../../lib/analytics/trackEvent';

/** Newsletter form with local success feedback. */
export function Subscribe() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    trackEvent('newsletter_subscribed', { emailDomain: email.split('@')[1] ?? 'unknown' });
    setEmail('');
  };

  return (
    <form onSubmit={subscribe} className="mt-10 flex flex-col gap-2">
      <label htmlFor="newsletter-email" className="text-sm leading-relaxed text-[#787a7c]">
        Get latest offers to your inbox
      </label>

      <div className="relative">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setSubscribed(false);
          }}
          placeholder="Email address"
          aria-label="Email address"
          className="w-full border-0 border-b border-[#a3a3a3] bg-transparent pb-2 pr-14 text-sm text-ink placeholder:text-[#8f8f8f] focus:border-ink focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe to offers"
          className="absolute bottom-1.5 right-0 flex h-9 w-13 shrink-0 items-center justify-center rounded-lg bg-ink text-white transition hover:bg-black"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {subscribed && (
        <p role="status" className="text-xs font-medium text-emerald-700">
          Thanks for subscribing.
        </p>
      )}
    </form>
  );
}
