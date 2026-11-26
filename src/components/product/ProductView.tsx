import { ProductGallery } from './ProductGallery';
import { ProductInfo } from './ProductInfo';
import { ProductShowcase } from './ProductShowcase';
import { ReviewsSection } from './ReviewsSection';
import { Breadcrumbs } from '../shared/Breadcrumbs';
import { useAddToCart } from '../../hooks/useAddToCart';
import { useVariantSelection } from '../../hooks/useVariantSelection';
import { trackEvent } from '../../lib/analytics/trackEvent';
import { useCompareStore } from '../../store/compareStore';
import { useWishlistStore } from '../../store/wishlistStore';
import {
  dummyPopularProducts,
  dummyRelatedProducts,
  dummyReviewSummary,
  dummyReviews,
} from '../../data/dummyProductExtras';
import type { Product, RelatedProduct } from '../../types/product';

interface Props {
  product: Product;
}

/** Presentational orchestration: no fetching, no direct API access. */
export function ProductView({ product }: Props) {
  const { selection, selectOption, canSelect, selectedVariant, selectedImageUrl } =
    useVariantSelection(product);
  const addToCart = useAddToCart(product, selectedVariant, selection, selectedImageUrl);
  const isWishlisted = useWishlistStore((state) => state.has(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const compareItems = useCompareStore((state) => state.items);
  const toggleCompare = useCompareStore((state) => state.toggle);

  const category =
    product.categories.find((candidate) =>
      product.slug.toLowerCase().includes(candidate.slug.toLowerCase())
    ) ?? product.categories[0];
  const breadcrumbs = ['Home', ...(category ? [category.name] : []), product.name];

  // Product details come from the API; these sections keep the designed dummy
  // content until the endpoint supplies real data.
  const relatedProducts = product.relatedProducts?.length
    ? product.relatedProducts
    : dummyRelatedProducts;
  const popularProducts = product.relatedProducts?.length
    ? product.relatedProducts
    : dummyPopularProducts;
  const reviews = product.reviews?.length ? product.reviews : dummyReviews;
  const usingDummyReviews = !product.reviews?.length;

  const handleWishlist = () => {
    toggleWishlist(product.id);
    trackEvent('wishlist_toggled', {
      productId: product.id,
      selected: !isWishlisted,
    });
  };

  const handleCompare = (item: RelatedProduct) => {
    toggleCompare(item);
    trackEvent('product_compared', {
      productId: item.id,
      name: item.name,
      selected: !compareItems.some((candidate) => candidate.id === item.id),
    });
  };

  return (
    <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 xl:max-w-content xl:px-0">
      <Breadcrumbs items={breadcrumbs} />

      <div
        id="product"
        className="flex flex-col gap-[64px] lg:flex-row lg:items-start lg:gap-[135px]"
      >
        <ProductGallery
          images={product.images}
          activeImageUrl={selectedImageUrl}
          isWishlisted={isWishlisted}
          onToggleWishlist={handleWishlist}
        />
        <ProductInfo
          product={product}
          selection={selection}
          selectedVariant={selectedVariant}
          onSelectOption={selectOption}
          canSelectOption={canSelect}
          onAddToCart={addToCart}
        />
      </div>

      <ProductShowcase
        title="Related Product"
        products={relatedProducts}
        comparedIds={compareItems.map((item) => item.id)}
        onToggleCompare={handleCompare}
      />
      <ProductShowcase
        title="Popular this week"
        products={popularProducts}
        comparedIds={compareItems.map((item) => item.id)}
        onToggleCompare={handleCompare}
      />

      <ReviewsSection
        reviews={reviews}
        rating={usingDummyReviews ? dummyReviewSummary.rating : product.rating}
        breakdown={usingDummyReviews ? dummyReviewSummary.breakdown : undefined}
      />
    </div>
  );
}
