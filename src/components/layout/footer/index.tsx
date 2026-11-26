import { FooterBrand } from './FooterBrand';
import { FooterCopyright } from './FooterCopyright';
import { FooterLinks } from './FooterLinks';
import { SocialContact } from './SocialContact';
import { Subscribe } from './Subscribe';

/** Figma footer: brand/newsletter/contact, link columns and legal selectors. */
export function Footer() {
  return (
    <footer className="mt-16 bg-canvas pb-8 pt-18">
      <div className="mx-auto w-full px-6 sm:px-8 lg:px-12 xl:max-w-7xl xl:px-0">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-30">
          <div className="w-full max-w-[310px]">
            <FooterBrand />
            <Subscribe />
            <SocialContact />
          </div>

          <FooterLinks />
        </div>

        <FooterCopyright />
      </div>
    </footer>
  );
}
