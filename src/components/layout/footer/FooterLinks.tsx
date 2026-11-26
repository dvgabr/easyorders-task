import { footerColumns } from './footerData';

/** Labelled columns of footer links. */
export function FooterLinks() {
  return (
    <div className="flex flex-wrap justify-start gap-12 sm:gap-20 lg:justify-end lg:gap-30">
      {footerColumns.map((column) => (
        <nav key={column.title} aria-label={column.title} className="w-[134px]">
          <h3 className="text-sm font-semibold leading-6 text-[#121212]">{column.title}</h3>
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
  );
}
