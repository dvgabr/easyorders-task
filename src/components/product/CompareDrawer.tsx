import { useEffect } from 'react';
import { X } from 'lucide-react';
import { formatMoney } from '../../lib/format/money';
import { useCompareStore } from '../../store/compareStore';

/** Fixed tray + dialog for the product-comparison bonus feature. */
export function CompareDrawer() {
  const { items, isOpen, open, close, clear, remove } = useCompareStore();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, close]);

  if (items.length === 0) return null;

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-full flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:max-w-content lg:px-8 xl:px-0">
          <div className="flex -space-x-2">
            {items.map((item) => (
              <img
                key={item.id}
                src={item.imageUrl}
                alt=""
                aria-hidden
                className="h-10 w-8 rounded border border-white bg-canvas object-cover shadow-sm"
              />
            ))}
          </div>
          <p className="text-[13px] font-medium text-ink-muted sm:text-[14px]">
            {items.length} {items.length === 1 ? 'product' : 'products'} selected to compare
          </p>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={clear}
              className="text-[13px] font-medium text-ink-muted underline underline-offset-2 hover:text-ink"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={open}
              className="rounded-lg bg-ink px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-black sm:text-[14px]"
            >
              Compare now
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="compare-title"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85vh] w-full max-w-4xl overflow-auto rounded-xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 id="compare-title" className="text-[24px] font-semibold text-ink">
                  Compare products
                </h2>
                <p className="mt-1 text-[14px] text-ink-muted">
                  Review price and rating side by side.
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close comparison"
                className="rounded-lg p-2 transition hover:bg-canvas"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="relative rounded-lg border border-line p-3"
                >
                  <button
                    type="button"
                    onClick={() => remove(item.id)}
                    aria-label={`Remove ${item.name} from comparison`}
                    className="absolute right-3 top-3 rounded-full bg-white/90 p-1 shadow-sm hover:bg-white"
                  >
                    <X size={14} />
                  </button>
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="aspect-[212/284] w-full rounded-lg bg-canvas object-cover"
                  />
                  <p className="mt-3 text-[14px] font-semibold text-ink-strong">{item.brand}</p>
                  <p className="mt-1 text-[13px] text-ink-muted">{item.name}</p>
                  <dl className="mt-3 space-y-1 text-[13px]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-muted">Price</dt>
                      <dd className="font-semibold text-ink">{formatMoney(item.price)}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-muted">Rating</dt>
                      <dd className="font-semibold text-ink">
                        {item.rating?.toFixed(1) ?? '—'}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-muted">Sold</dt>
                      <dd className="font-semibold text-ink">
                        {item.soldCount?.toLocaleString() ?? '—'}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
