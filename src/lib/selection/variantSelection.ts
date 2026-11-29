import type { Money, Product, ProductVariant, Selection } from '../../types/product';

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

/** Zero-stock variants are never purchasable, regardless of store flags. */
export function isVariantAvailable(variant: ProductVariant): boolean {
  return variant.available && variant.quantity > 0;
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
      isVariantAvailable(variant) &&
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
 * A variant sale always wins. Without a sale, a variant inherits the product
 * price (including a product sale) only when its base price matches the
 * product's base price; a distinct variant price is its own price.
 */
export function getPurchasePrice(product: Product, variant?: ProductVariant): Money {
  if (!variant) return product.price;
  if (variant.price.compareAt !== undefined) return variant.price;

  const productBasePrice = product.price.compareAt ?? product.price.amount;
  if (variant.price.amount > 0 && variant.price.amount !== productBasePrice) {
    return variant.price;
  }
  return product.price;
}
