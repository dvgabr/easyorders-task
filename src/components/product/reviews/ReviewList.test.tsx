import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Review } from '../../../types/product';
import { ReviewList } from './ReviewList';

const reviews: Review[] = Array.from({ length: 6 }, (_, index) => ({
  id: `r${index + 1}`,
  author: `Shopper ${index + 1}`,
  rating: 5,
  text: `Review ${index + 1}`,
}));

function renderList(items = reviews) {
  return render(
    <ReviewList
      reviews={items}
      tab="all"
      liked={{}}
      filtersExpanded={false}
      onTabChange={vi.fn()}
      onToggleFilters={vi.fn()}
      onToggleLike={vi.fn()}
    />
  );
}

describe('ReviewList', () => {
  afterEach(cleanup);

  it('paginates longer review lists', () => {
    renderList();

    expect(screen.getAllByRole('article')).toHaveLength(5);
    expect(screen.queryByText('Review 6')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));

    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByText('Review 6')).toBeInTheDocument();
  });

  it('hides pagination for a single page of reviews', () => {
    renderList(reviews.slice(0, 3));

    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.queryByRole('button', { name: 'Next page' })).not.toBeInTheDocument();
  });
});
