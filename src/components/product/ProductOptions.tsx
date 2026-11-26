import { ProductDescription } from './ProductDescription';
import { VariationSelector } from './VariationSelector';
import type { ProductVariation, Selection } from '../../types/product';

interface Props {
  descriptionHtml: string;
  variations: ProductVariation[];
  selection: Selection;
  onSelectOption: (variation: string, option: string) => void;
  canSelectOption: (variation: string, option: string) => boolean;
}

/** Description and variant pickers. */
export function ProductOptions({
  descriptionHtml,
  variations,
  selection,
  onSelectOption,
  canSelectOption,
}: Props) {
  return (
    <div className="flex flex-col gap-10">
      <ProductDescription html={descriptionHtml} />
      <VariationSelector
        variations={variations}
        selection={selection}
        onSelect={onSelectOption}
        canSelect={canSelectOption}
      />
    </div>
  );
}
