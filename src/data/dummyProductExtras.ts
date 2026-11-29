import { config } from '../config';
import type { RelatedProduct, Review, ReviewBreakdown } from '../types/product';

/**
 * Display-only content for sections the product endpoint does not return.
 * Real API data wins whenever it is present (see ProductView).
 * Images are the local copies of the Figma design assets.
 */
const price = (amount: number) => ({ amount, currency: config.currency });

const related = (prefix: string): RelatedProduct[] => [
  {
    id: `${prefix}-1`,
    brand: 'Whistle',
    name: 'Wide Leg Cropped Jeans, Denim',
    price: price(26),
    imageUrl: '/figma/related-1.png',
    rating: 4.8,
    soldCount: 1238,
  },
  {
    id: `${prefix}-2`,
    brand: 'Gabr Store ANYDAY',
    name: 'Long Sleeve Utility Shirt, Navy, 6',
    price: price(26),
    imageUrl: '/figma/related-2.png',
    rating: 4.8,
    soldCount: 1238,
  },
  {
    id: `${prefix}-3`,
    brand: 'Gabr Store ANYDAY',
    name: 'Stripe Curved Hem Shirt, Blue',
    price: price(32),
    imageUrl: '/figma/related-3.png',
    rating: 4.5,
    soldCount: 620,
  },
  {
    id: `${prefix}-4`,
    brand: 'Gabr Store ANYDAY',
    name: 'Denim Overshirt, Mid Wash',
    price: price(40),
    imageUrl: '/figma/related-4.png',
    rating: 4.6,
    soldCount: 238,
  },
  {
    id: `${prefix}-5`,
    brand: 'Gabr Store',
    name: 'Linen Blazer, Navy',
    price: price(79),
    imageUrl: '/figma/related-5.png',
    rating: 4.8,
    soldCount: 1238,
  },
];

export const dummyRelatedProducts = related('related');
export const dummyPopularProducts = related('popular').map((product, index) => ({
  ...product,
  imageUrl: `/figma/popular-${index + 1}.png`,
}));

export const dummyReviews: Review[] = [
  {
    id: 'r1',
    author: 'Darrell Steward',
    rating: 5,
    text: 'This is amazing product I have.',
    date: 'July 2, 2020 03:29 PM',
    likes: 128,
    avatar: '/figma/avatar-1.png',
  },
  {
    id: 'r2',
    author: 'Darlene Robertson',
    rating: 5,
    text: 'This is amazing product I have.',
    date: 'July 2, 2020 10:04 PM',
    likes: 82,
    avatar: '/figma/avatar-2.png',
  },
  {
    id: 'r3',
    author: 'Kathryn Murphy',
    rating: 4,
    text: 'Great quality and a comfortable fit.',
    date: 'June 26, 2020 10:03 PM',
    likes: 9,
    avatar: '/figma/avatar-3.png',
  },
  {
    id: 'r4',
    author: 'Ronald Richards',
    rating: 5,
    text: 'This is amazing product I have.',
    date: 'July 7, 2020 10:14 AM',
    likes: 124,
    avatar: '/figma/avatar-4.png',
  },
];

export const dummyReviewSummary: {
  rating: number;
  breakdown: ReviewBreakdown[];
} = {
  rating: 4.5,
  breakdown: [
    { stars: 5, count: 2823 },
    { stars: 4, count: 1380 },
    { stars: 3, count: 880 },
    { stars: 2, count: 550 },
    { stars: 1, count: 230 },
  ],
};
