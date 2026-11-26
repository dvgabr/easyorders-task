import { config } from '../../../config';
import type { Review } from '../../../types/product';

export type ReviewTab = 'all' | 'media' | 'description';

export const topicOptions = [
  'Product Quality',
  'Seller Services',
  'Product Price',
  'Shipment',
  'Match with Description',
] as const;

export type ReviewTopic = (typeof topicOptions)[number];

const topicKeywords: Record<ReviewTopic, string[]> = {
  'Product Quality': ['quality', 'amazing', 'comfortable', 'fit'],
  'Seller Services': ['seller', 'service', 'shipping', 'delivery'],
  'Product Price': ['price', 'value', 'worth'],
  Shipment: ['shipping', 'delivery', 'arrived'],
  'Match with Description': ['description', 'as described', 'expected'],
};

export function matchesTopic(review: Review, topic: ReviewTopic | null) {
  if (!topic) return true;
  const haystack = review.text.toLowerCase();
  return topicKeywords[topic].some((keyword) => haystack.includes(keyword));
}

export function readableDate(date?: string) {
  if (!date) return '';
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleString(config.locale, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
