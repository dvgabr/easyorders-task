interface Props {
  items: string[];
}

/** Breadcrumb strip from the Figma frame; the last crumb is the current page. */
export function Breadcrumbs({ items }: Props) {
  return (
    <nav aria-label="Breadcrumb" className="pb-[24px] pt-[30px]">
      <ol className="flex flex-wrap items-center gap-[8px] text-[14px] leading-[1.6] sm:text-[16px]">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li key={`${item}-${index}`} className="flex items-center gap-[8px]">
              {index > 0 && (
                <img src="/figma/chevron-right.svg" width={12} height={12} alt="" aria-hidden />
              )}
              <a
                href={isCurrent ? undefined : '#product'}
                aria-current={isCurrent ? 'page' : undefined}
                className={
                  isCurrent
                    ? 'font-medium text-ink-strong'
                    : 'font-medium text-ink-faint hover:text-ink'
                }
              >
                {item}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
