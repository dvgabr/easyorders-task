import { useCallback, useMemo, useState } from 'react';
import {
  createDefaultSelection,
  findVariant,
  getSelectedImageUrl,
  isOptionAvailable,
} from '../lib/selection/variantSelection';
import type { Product, Selection } from '../types/product';

interface SelectionState {
  productId: string;
  selection: Selection;
}

/** Owns the option-selection state for a single product. */
export function useVariantSelection(product: Product) {
  const [state, setState] = useState<SelectionState>(() => ({
    productId: product.id,
    selection: createDefaultSelection(product),
  }));

  // A new product resets the selection without an extra render pass.
  const selection =
    state.productId === product.id
      ? state.selection
      : createDefaultSelection(product);

  const selectOption = useCallback(
    (variation: string, option: string) => {
      setState((current) => ({
        productId: product.id,
        selection: {
          ...(current.productId === product.id
            ? current.selection
            : createDefaultSelection(product)),
          [variation]: option,
        },
      }));
    },
    [product]
  );

  const canSelect = useCallback(
    (variation: string, option: string) =>
      isOptionAvailable(product, selection, variation, option),
    [product, selection]
  );

  const selectedVariant = useMemo(
    () => findVariant(product, selection),
    [product, selection]
  );
  const selectedImageUrl = useMemo(
    () => getSelectedImageUrl(product, selection),
    [product, selection]
  );

  return { selection, selectOption, canSelect, selectedVariant, selectedImageUrl };
}
