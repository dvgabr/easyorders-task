import { Breadcrumbs } from '../shared/Breadcrumbs';
import { ProductHero } from './ProductHero';
import { ProductRecommendations } from './ProductRecommendations';
import { ReviewsSection } from './ReviewsSection';
import {
  dummyPopularProducts,
  dummyRelatedProducts,
  dummyReviewSummary,
  dummyReviews,
} from '../../data/dummyProductExtras';
import type { Product } from '../../types/product';

interface Props {
  product: Product;
}

/** Presentational orchestration: no fetching, no direct API access. */
export function ProductView({ product }: Props) {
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

  return (
    <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 xl:max-w-content xl:px-0">
      <Breadcrumbs items={breadcrumbs} />

      <ProductHero product={product} />

      <ProductRecommendations
        products={relatedProducts}
        title='Related Product'
      />

      <ReviewsSection
        reviews={reviews}
        rating={usingDummyReviews ? dummyReviewSummary.rating : product.rating}
        breakdown={usingDummyReviews ? dummyReviewSummary.breakdown : undefined}
      />
       <ProductRecommendations
        products={popularProducts}
        title='Popular this week'
      />
    </div>
  );
}
