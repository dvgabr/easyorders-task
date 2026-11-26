import { useState, type SubmitEvent } from 'react';
import { ChevronRight } from 'lucide-react';
import { trackEvent } from '../../../lib/analytics/trackEvent';

const columns = [
  {
    title: 'Shop',
    links: ['My account', 'Login', 'Wishlist', 'Cart'],
  },
  {
    title: 'Information',
    links: ['Shipping Policy', 'Returns & Refunds', 'Cookies Policy', 'Frequently asked'],
  },
  {
    title: 'Company',
    links: ['About us', 'Privacy Policy', 'Terms & Conditions', 'Contact Us'],
  },
];

const socials = [
  { name: 'Facebook', icon: '/figma/social-facebook.svg', href: 'https://www.facebook.com/' },
  { name: 'Instagram', icon: '/figma/social-instagram.svg', href: 'https://www.instagram.com/' },
  { name: 'Twitter', icon: '/figma/social-twitter.svg', href: 'https://twitter.com/' },
  { name: 'Email', icon: '/figma/social-email.svg', href: 'mailto:hello@johnlewis.example' },
];

/** Figma footer: newsletter, social icons, link columns and dashed selectors. */
export function Footer() {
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
    <footer className="mt-16 bg-canvas pb-8 pt-18">
      <div className="mx-auto w-full px-6 sm:px-8 lg:px-12 xl:max-w-7xl xl:px-0">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-30">
          <div className="w-full max-w-[310px]">
            <img
              src="/figma/footer-logo.png"
              alt="John Lewis & Partners"
              width={170}
              height={32}
              className="h-8 w-[170px] object-cover"
            />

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

            <div className="mt-6 flex flex-wrap gap-4">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition hover:opacity-80"
                >
                  <img src={social.icon} width={18} height={18} alt="" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-start gap-12 sm:gap-20 lg:justify-end lg:gap-30">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="w-[134px]">
                <h3 className="text-sm font-semibold leading-6 text-[#121212]">
                  {column.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#product"
                        className="text-sm leading-5.5 text-ink transition hover:text-ink-muted hover:underline"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-18 flex w-full flex-col gap-4 border-t border-dashed border-[#a3a3a3] pt-6 text-sm leading-5.5 text-[#3e3e59] sm:flex-row sm:items-center sm:justify-between">
          <p>© John Lewis plc 2001 - 2024</p>
          <div className="flex items-center gap-8">
            <button type="button" className="flex items-center gap-2 font-medium text-[#121212]">
              <img src="/figma/flag.svg" width={18} height={14} alt="" aria-hidden />
              English
              <img src="/figma/chevron-down.svg" width={18} height={18} alt="" aria-hidden />
            </button>
            <button type="button" className="font-medium text-[#121212]">
              USD
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}