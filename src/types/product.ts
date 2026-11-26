/** Domain types used by the UI. The API never leaks past the mapper. */

export type VariationType = 'image' | 'button' | 'text';

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface VariationOption {
  id: string;
  name: string;
  /** URL of the swatch photo, for image variations. */
  imageUrl?: string;
}

export interface ProductVariation {
  id: string;
  name: string;
  type: VariationType;
  options: VariationOption[];
}

export interface Money {
  amount: number;
  compareAt?: number;
  currency: string;
}

export interface ProductVariant {
  id: string;
  /** variation name -> selected option name */
  options: Record<string, string>;
  price: Money;
  quantity: number;
  available: boolean;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
}

export interface ProductFlags {
  trackStock: boolean;
  blockOutOfStock: boolean;
  hideQuantity: boolean;
  freeShipping: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date?: string;
  likes?: number;
  dislikes?: number;
  /** Avatar URL, when the API supplies one. */
  avatar?: string;
  /** Attached media; drives the "With Photo & Video" review tab. */
  images?: string[];
}

export interface RelatedProduct {
  id: string;
  name: string;
  imageUrl: string;
  price: Money;
  brand?: string;
  rating?: number;
  soldCount?: number;
}

export interface ReviewBreakdown {
  stars: number;
  count: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** First category name is used as the design's brand/eyebrow line. */
  brand?: string;
  descriptionHtml: string;
  price: Money;
  images: ProductImage[];
  variations: ProductVariation[];
  variants: ProductVariant[];
  categories: ProductCategory[];
  flags: ProductFlags;
  buyNowText: string;
  rating?: number;
  soldCount?: number;
  reviews?: Review[];
  relatedProducts?: RelatedProduct[];
}

/** variation name -> selected option name */
export type Selection = Record<string, string>;
