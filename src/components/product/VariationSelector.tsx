import type { KeyboardEvent } from 'react';
import { trackEvent } from '../../lib/analytics/trackEvent';
import type { ProductVariation, Selection } from '../../types/product';

interface Props {
  variations: ProductVariation[];
  selection: Selection;
  onSelect: (variation: string, option: string) => void;
  canSelect: (variation: string, option: string) => boolean;
}

/** Swatches and size chips styled from the Figma product-info section. */
export function VariationSelector({ variations, selection, onSelect, canSelect }: Props) {
  if (variations.length === 0) return null;

  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const buttons = Array.from(
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        'button:not([disabled])'
      ) ?? []
    );
    const index = buttons.indexOf(event.currentTarget);
    const next =
      event.key === 'ArrowRight'
        ? (index + 1) % buttons.length
        : (index - 1 + buttons.length) % buttons.length;
    buttons[next]?.focus();
  };

  return (
    <div className="flex flex-col gap-[40px]">
      {variations.map((variation) => {
        const selectedName = selection[variation.name];
        const isImage = variation.type === 'image';
        const label = variation.name.charAt(0).toUpperCase() + variation.name.slice(1);

        return (
          <fieldset key={variation.id} className="w-full">
            <legend className="mb-[18px] flex w-full items-center justify-between gap-4 font-label text-[18px] font-semibold leading-[1.2] sm:text-[20px]">
              <span>
                <span className="text-ink-faint">{label}: </span>
                <span className="font-semibold text-ink-strong">{selectedName ?? 'Select'}</span>
              </span>
              {variation.name.toLowerCase() === 'size' && (
                <button
                  type="button"
                  onClick={() => trackEvent('variant_selected', { variation: 'size_chart' })}
                  className="font-display text-[14px] font-medium text-ink-muted underline underline-offset-[3px] sm:text-[16px]"
                >
                  View Size Chart
                </button>
              )}
            </legend>

            <div className="flex flex-wrap gap-[14px]">
              {variation.options.map((option) => {
                const isSelected = selectedName === option.name;
                const isAvailable = canSelect(variation.name, option.name);
                const shared =
                  'relative flex h-[40px] w-[75px] items-center justify-center overflow-hidden rounded-lg text-[18px] font-semibold leading-[1.2] transition sm:text-[20px]';

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      onSelect(variation.name, option.name);
                      trackEvent('variant_selected', {
                        variation: variation.name,
                        option: option.name,
                      });
                    }}
                    disabled={!isAvailable}
                    onKeyDown={moveFocus}
                    aria-pressed={isSelected}
                    title={option.name}
                    className={
                      isImage
                        ? `${shared} ${
                            isSelected
                              ? 'border border-ink bg-white'
                              : 'bg-canvas hover:ring-1 hover:ring-ink/30'
                          } ${!isAvailable ? 'cursor-not-allowed opacity-30' : ''}`
                        : `${shared} border ${
                            isSelected
                              ? 'border-[#333333] bg-canvas text-ink'
                              : 'border-line bg-white text-[#525252] hover:border-ink'
                          } ${!isAvailable ? 'cursor-not-allowed line-through opacity-40' : ''}`
                    }
                  >
                    {isImage && option.imageUrl ? (
                      <img
                        src={option.imageUrl}
                        alt={option.name}
                        loading="lazy"
                        className={
                          isSelected
                            ? 'h-[28px] w-[63px] rounded-[6px] object-cover'
                            : 'h-full w-full object-cover'
                        }
                      />
                    ) : (
                      option.name
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
