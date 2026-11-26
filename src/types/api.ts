/**
 * Wire types. They mirror the JSON returned by the products endpoint and are
 * deliberately kept out of the UI layer. Everything is nullable/optional where
 * the API omits data, so a missing field can never crash the mapper.
 */

export interface ApiVariationProp {
  id: string;
  name: string;
  variation_id: string;
  /** Image URL when the parent variation has type "image". */
  value?: string;
}

export interface ApiVariation {
  id: string;
  name: string;
  product_id: string;
  type: 'image' | 'button' | string;
  props: ApiVariationProp[] | null;
}

export interface ApiVariantProp {
  id: string;
  variation: string;
  variation_prop: string;
  product_variant_id: string;
}

export interface ApiVariant {
  id: string;
  product_id: string;
  price: number;
  sale_price: number;
  quantity: number;
  taager_code?: string;
  variation_props: ApiVariantProp[] | null;
}

export interface ApiCategory {
  id: string;
  name: string;
  slug: string;
  created_at?: string;
  updated_at?: string;
  store_id?: string;
  thumb?: string;
  show_in_header?: boolean;
  position?: number;
  children?: unknown;
  products?: unknown;
}

export interface ApiProductThemeSchema {
  id?: string;
  product_id?: string;
  created_at?: string;
  updated_at?: string;
  theme_key?: string;
  product_theme_data?: unknown;
}

export interface ApiReview {
  id: string;
  author?: string;
  author_name?: string;
  rating?: number;
  text?: string;
  body?: string;
  created_at?: string;
  likes?: number;
  dislikes?: number;
  images?: string[] | null;
}

export interface ApiProductDto {
  id: string;
  created_at?: string;
  updated_at?: string;
  store_id?: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  sale_price: number;
  thumb: string;
  images: string[] | null;
  variations: ApiVariation[] | null;
  variants: ApiVariant[] | null;
  categories: ApiCategory[] | null;
  quantity: number;
  track_stock: boolean;
  disable_orders_for_no_stock: boolean;
  hidden?: boolean;
  position?: number;
  buy_now_text?: string;
  custom_currency?: string;
  show_landing_in_same_page?: boolean;
  is_fixed_bottom_buy?: boolean;
  is_one_page_checkout?: boolean;
  fake_visitors_min?: number;
  fake_visitors_max?: number;
  fake_timer_hours?: number;
  is_checkout_before_description?: boolean;
  is_taager_submit_active?: boolean;
  is_ecombo_submit_active?: boolean;
  is_mosaweq_submit_active?: boolean;
  is_alturky_submit_active?: boolean;
  is_jamaica_submit_active?: boolean;
  is_engzny_submit_active?: boolean;
  is_cloaking_active?: boolean;
  is_quantity_hidden?: boolean;
  is_free_shipping?: boolean;
  is_digital?: boolean;
  is_header_hidden?: boolean;
  hide_related_products?: boolean;
  product_theme_schema?: ApiProductThemeSchema | null;
  /** Only present when the endpoint is called with join=reviews. */
  rating?: number | null;
  sold_count?: number | null;
  reviews?: ApiReview[] | null;
  related_products?: ApiProductDto[] | null;
}

export interface ApiErrorBody {
  message?: string;
  error?: string;
}
