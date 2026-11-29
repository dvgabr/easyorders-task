import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const ReviewsPagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}) => {
   const getPageNumbers = () => {
    const delta = 1;
    const range: number[] = []; 
    const rangeWithDots: (number | string)[] = [];
    let l: number | undefined; 

    range.push(1);

    for (let i = currentPage - delta; i <= currentPage + delta; i++) {
      if (i < totalPages && i > 1) {
        range.push(i);
      }
    }

    if (totalPages > 1) {
      range.push(totalPages);
    }

    for (let i of range) {
      if (l !== undefined) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    }

    return rangeWithDots;
  };

  const pages = getPageNumbers();

  return (
    <div className={`flex items-center text-[16px] gap-2 ${className}`}>
      {currentPage !== 1 && <button
        type="button"
        aria-label="Previous page"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex size-12 items-center justify-center rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={20} strokeWidth={2.5} />
      </button>}

      {/* Page Numbers */}
      {pages.map((page, index) => {
        const isEllipsis = page === '...';
        const isActive = page === currentPage;

        if (isEllipsis) {
          return (
            <div
              key={`ellipsis-${index}`}
              className="flex size-12 items-center justify-center  select-none border rounded-xl border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-900"
            >
              ...
            </div>
          );
        }

        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page as number)}
            aria-current={isActive ? 'page' : undefined}
            className={`
              flex size-12 items-center justify-center rounded-xl border text-sm font-medium transition-colors
              ${
                isActive
                  ? 'border-gray-900 text-gray-900 bg-white' // Active state
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-900' // Inactive state
              }
            `}
          >
            {page}
          </button>
        );
      })}

      {/* Next Button (Matches the arrow in your image) */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="ml-2 flex text-gray-500 size-12 items-center justify-center  hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Next page"
      >
        <ChevronRight size={32} strokeWidth={1.7} />
      </button>
    </div>
  );
};