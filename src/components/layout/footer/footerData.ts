export interface FooterLinkColumn {
  title: string;
  links: string[];
}

export interface SocialLink {
  name: string;
  icon: string;
  href: string;
}

export const footerColumns: FooterLinkColumn[] = [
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

export const socialLinks: SocialLink[] = [
  { name: 'Facebook', icon: '/figma/social-facebook.svg', href: 'https://www.facebook.com/' },
  { name: 'Instagram', icon: '/figma/social-instagram.svg', href: 'https://www.instagram.com/' },
  { name: 'Twitter', icon: '/figma/social-twitter.svg', href: 'https://twitter.com/' },
  { name: 'Email', icon: '/figma/social-email.svg', href: 'mailto:hello@johnlewis.example' },
];
