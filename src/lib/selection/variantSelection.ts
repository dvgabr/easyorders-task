import type { Product, ProductVariant, Selection } from '../../types/product';

function matchesSelection(
  options: Record<string, string>,
  selection: Selection,
  ignoredVariation?: string
): boolean {
  return Object.entries(selection).every(
    ([name, value]) =>
      name === ignoredVariation || value === undefined || options[name] === value
  );
}

/** A variant is purchasable when stock rules don't block it. */
export function isVariantAvailable(variant: ProductVariant): boolean {
  return variant.available;
}

/** Can this option be picked without invalidating the rest of the selection? */
export function isOptionAvailable(
  product: Product,
  selection: Selection,
  variationName: string,
  optionName: string
): boolean {
  if (product.variants.length === 0) return true;

  return product.variants.some(
    (variant) =>
      variant.available &&
      variant.options[variationName] === optionName &&
      matchesSelection(variant.options, selection, variationName)
  );
}

export function createDefaultSelection(product: Product): Selection {
  const selection: Selection = {};

  for (const variation of product.variations) {
    const option =
      variation.options.find((candidate) =>
        isOptionAvailable(product, selection, variation.name, candidate.name)
      ) ?? variation.options[0];
    if (option) selection[variation.name] = option.name;
  }

  return selection;
}

export function findVariant(
  product: Product,
  selection: Selection
): ProductVariant | undefined {
  if (product.variants.length === 0) return undefined;
  return product.variants.find((variant) =>
    matchesSelection(variant.options, selection)
  );
}

export function hasCompleteSelection(
  product: Product,
  selection: Selection
): boolean {
  return product.variations.every((variation) => Boolean(selection[variation.name]));
}

export function getSelectedImageUrl(
  product: Product,
  selection: Selection
): string | undefined {
  for (const variation of product.variations) {
    if (variation.type !== 'image') continue;
    const option = variation.options.find(
      (candidate) => candidate.name === selection[variation.name]
    );
    if (option?.imageUrl) return option.imageUrl;
  }
  return undefined;
}

/**
 * Variants with sale_price = 0 inherit the product-level price (which may
 * itself be a sale price). A variant sale always wins.
 */
export function getPurchasePrice(product: Product, variant?: ProductVariant) {
  if (!variant) return product.price;
  if (variant.price.compareAt !== undefined) return variant.price;
  return product.price;
}
