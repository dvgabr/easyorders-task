import { lazy, Suspense } from 'react';
import { ProductHero } from './ProductHero';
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

const Breadcrumbs = lazy(() =>
  import('../shared/Breadcrumbs').then((module) => ({ default: module.Breadcrumbs }))
);
const ProductRecommendations = lazy(() =>
  import('./ProductRecommendations').then((module) => ({
    default: module.ProductRecommendations,
  }))
);
const ReviewsSection = lazy(() =>
  import('./ReviewsSection').then((module) => ({ default: module.ReviewsSection }))
);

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
      <Suspense fallback={<div className="h-10" aria-hidden />}>
        <Breadcrumbs items={breadcrumbs} />
      </Suspense>

      <ProductHero product={product} />

      <Suspense fallback={<div className="h-80" aria-hidden />}>
        <ProductRecommendations products={relatedProducts} title="Related Product" />
      </Suspense>

      <Suspense fallback={<div className="h-96" aria-hidden />}>
        <ReviewsSection
          reviews={reviews}
          rating={usingDummyReviews ? dummyReviewSummary.rating : product.rating}
          breakdown={usingDummyReviews ? dummyReviewSummary.breakdown : undefined}
        />
      </Suspense>

      <Suspense fallback={<div className="h-80" aria-hidden />}>
        <ProductRecommendations products={popularProducts} title="Popular this week" />
      </Suspense>
    </div>
  );
}
