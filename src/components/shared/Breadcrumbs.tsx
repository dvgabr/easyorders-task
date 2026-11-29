import { ChevronRight } from "lucide-react";
interface Props {
  items: string[];
}

export function Breadcrumbs({ items }: Props) {
  return (
    <nav aria-label="Breadcrumb" className="pb-6 pt-7.5">
      <ol className="flex flex-wrap items-center gap-2 text-[14px] leading-[1.6] sm:text-[16px]">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li key={`${item}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <ChevronRight size={12} />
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
