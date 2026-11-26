import { config } from '../../config';
import type {
  ApiCategory,
  ApiProductDto,
  ApiReview,
  ApiVariation,
  ApiVariant,
} from '../../types/api';
import type {
  Money,
  Product,
  ProductCategory,
  ProductImage,
  ProductVariant,
  ProductVariation,
  RelatedProduct,
  Review,
  VariationType,
} from '../../types/product';

function toMoney(price: number, salePrice: number, currency: string): Money {
  if (salePrice > 0) {
    return {
      amount: salePrice,
      compareAt: price > salePrice ? price : undefined,
      currency,
    };
  }
  return { amount: price, currency };
}

function toVariationType(type: string): VariationType {
  return type === 'image' || type === 'button' ? type : 'text';
}

function toImageUrl(value: string | undefined): string | undefined {
  return value && /^https?:\/\//.test(value) ? value : undefined;
}

function mapVariation(variation: ApiVariation): ProductVariation {
  const type = toVariationType(variation.type);
  return {
    id: variation.id,
    name: variation.name,
    type,
    options: (variation.props ?? []).map((prop) => ({
      id: prop.id,
      name: prop.name,
      imageUrl: type === 'image' ? toImageUrl(prop.value) : undefined,
    })),
  };
}

function mapVariant(
  dto: ApiProductDto,
  variant: ApiVariant,
  optionNames: Map<string, string>,
  currency: string
): ProductVariant {
  const options: Record<string, string> = {};
  for (const prop of variant.variation_props ?? []) {
    options[prop.variation] = optionNames.get(prop.variation_prop) ?? prop.variation_prop;
  }

  const stockIsTracked = dto.track_stock && dto.disable_orders_for_no_stock;

  return {
    id: variant.id,
    options,
    price: toMoney(variant.price ?? 0, variant.sale_price ?? 0, currency),
    quantity: variant.quantity ?? 0,
    available: !stockIsTracked || variant.quantity > 0,
  };
}

function mapCategory(category: ApiCategory): ProductCategory {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    imageUrl: category.thumb,
  };
}

function mapReview(review: ApiReview): Review {
  return {
    id: review.id,
    author: review.author ?? review.author_name ?? 'Customer',
    rating: review.rating ?? 0,
    text: review.text ?? review.body ?? '',
    date: review.created_at,
    likes: review.likes,
    dislikes: review.dislikes,
    images: review.images ?? undefined,
  };
}

function mapRelatedProduct(dto: ApiProductDto): RelatedProduct {
  const currency = dto.custom_currency?.trim() || config.currency;
  return {
    id: dto.id,
    name: dto.name,
    imageUrl: dto.thumb,
    price: toMoney(dto.price ?? 0, dto.sale_price ?? 0, currency),
  };
}

/**
 * Anti-corruption layer: maps the wire response into the shape the UI uses.
 * No other module should import ApiProductDto.
 */
export function mapProduct(dto: ApiProductDto): Product {
  const currency = dto.custom_currency?.trim() || config.currency;
  const variations = (dto.variations ?? []).map(mapVariation);
  const optionNames = new Map(
    variations.flatMap((variation) =>
      variation.options.map((option) => [option.id, option.name] as const)
    )
  );

  const variationImages = variations.flatMap((variation) =>
    variation.options
      .map((option) => option.imageUrl)
      .filter((url): url is string => Boolean(url))
  );
  const imageUrls = [...new Set([dto.thumb, ...(dto.images ?? []), ...variationImages])].filter(
    (url): url is string => Boolean(url)
  );
  const images: ProductImage[] = imageUrls.map((url, index) => ({
    id: `image-${index}`,
    url,
    alt: `${dto.name} — view ${index + 1}`,
  }));
  const categories = (dto.categories ?? []).map(mapCategory);

  return {
    id: dto.id,
    slug: dto.slug,
    name: dto.name,
    brand: categories[0]?.name,
    descriptionHtml: dto.description ?? '',
    price: toMoney(dto.price ?? 0, dto.sale_price ?? 0, currency),
    images,
    variations,
    variants: (dto.variants ?? []).map((variant) =>
      mapVariant(dto, variant, optionNames, currency)
    ),
    categories,
    flags: {
      trackStock: Boolean(dto.track_stock),
      blockOutOfStock: Boolean(dto.disable_orders_for_no_stock),
      hideQuantity: Boolean(dto.is_quantity_hidden),
      freeShipping: Boolean(dto.is_free_shipping),
    },
    buyNowText: dto.buy_now_text?.trim() || 'Add To Cart',
    rating: dto.rating ?? undefined,
    soldCount: dto.sold_count ?? undefined,
    reviews: dto.reviews?.map(mapReview),
    relatedProducts: dto.hide_related_products
      ? undefined
      : dto.related_products?.map(mapRelatedProduct),
  };
}
