import { useState, type FormEvent } from 'react';
import { trackEvent } from '../../lib/analytics/trackEvent';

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
  { name: 'Pinterest', icon: '/figma/social-pinterest.svg', href: 'https://www.pinterest.com/' },
  { name: 'TikTok', icon: '/figma/social-tiktok.svg', href: 'https://www.tiktok.com/' },
  { name: 'LinkedIn', icon: '/figma/social-linkedin.svg', href: 'https://www.linkedin.com/' },
  { name: 'Email', icon: '/figma/social-email.svg', href: 'mailto:hello@johnlewis.example' },
];

/** Figma footer: newsletter, social icons, link columns and dashed selectors. */
export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    trackEvent('newsletter_subscribed', { emailDomain: email.split('@')[1] ?? 'unknown' });
    setEmail('');
  };

  return (
    <footer className="mt-[64px] bg-canvas pb-[32px] pt-[72px]">
      <div className="mx-auto w-full px-[52px] sm:px-6 lg:px-8 xl:max-w-content xl:px-0">
        <div className="flex flex-col gap-[48px] lg:flex-row lg:justify-between lg:gap-[120px]">
          <div className="w-full max-w-[310px]">
            <img
              src="/figma/footer-logo.png"
              alt="John Lewis & Partners"
              width={170}
              height={32}
              className="h-[32px] w-[170px] object-cover"
            />

            <form onSubmit={subscribe} className="mt-[40px] flex flex-col gap-[8px]">
              <div className="flex items-center gap-[16px]">
                <label htmlFor="newsletter-email" className="text-[14px] leading-[1.6] text-[#787a7c]">
                  Get latest offers to your inbox
                </label>
                <button
                  type="submit"
                  aria-label="Subscribe to offers"
                  className="flex h-[36px] w-[52px] flex-shrink-0 items-center justify-center rounded-lg bg-ink text-white transition hover:bg-black"
                >
                  <img src="/figma/footer-arrow.svg" width={20} height={20} alt="" aria-hidden />
                </button>
              </div>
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
                className="w-full border-0 border-b border-[#a3a3a3] bg-transparent pb-1 text-[14px] text-ink placeholder:text-[#8f8f8f] focus:border-ink focus:outline-none"
              />
              {subscribed && (
                <p role="status" className="text-[12px] font-medium text-emerald-700">
                  Thanks for subscribing.
                </p>
              )}
            </form>

            <div className="mt-[24px] flex flex-wrap gap-[16px]">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={social.name}
                  className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-white transition hover:opacity-80"
                >
                  <img src={social.icon} width={18} height={18} alt="" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-start gap-[48px] sm:gap-[80px] lg:justify-end lg:gap-[120px]">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="w-[134px]">
                <h3 className="text-[14px] font-semibold leading-[24px] text-[#121212]">
                  {column.title}
                </h3>
                <ul className="mt-[16px] flex flex-col gap-[12px]">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#product"
                        className="text-[14px] leading-[22px] text-ink transition hover:text-ink-muted hover:underline"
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

        <div className="mt-[72px] flex w-full flex-col gap-[16px] border-t border-dashed border-[#a3a3a3] pt-[24px] text-[14px] leading-[22px] text-[#3e3e59] sm:flex-row sm:items-center sm:justify-between">
          <p>© John Lewis plc 2001 - 2024</p>
          <div className="flex items-center gap-[32px]">
            <button type="button" className="flex items-center gap-[8px] font-medium text-[#121212]">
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
