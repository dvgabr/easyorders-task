import { socialLinks } from './footerData';

export function SocialContact() {
  return (
    <div className="mt-5 flex flex-wrap gap-4">
      {socialLinks.map((social) => {
        const external = social.href.startsWith('http');
        return (
          <a
            key={social.name}
            href={social.href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            aria-label={social.name}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition hover:opacity-80"
          >
            <img src={social.icon} width={18} height={18} alt="" aria-hidden />
          </a>
        );
      })}
    </div>
  );
}
