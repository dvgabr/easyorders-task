interface SkeletonProps {
  className?: string;
}

function Block({ className = '' }: SkeletonProps) {
  return <div className={`bg-gray-100 rounded-md ${className}`} />;
}

export function ProductPageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 animate-pulse" aria-busy="true">
      <div className="grid lg:grid-cols-2 gap-10">
        <Block className="aspect-[4/5]" />
        <div className="space-y-4">
          <Block className="h-4 w-1/3" />
          <Block className="h-8 w-2/3" />
          <Block className="h-6 w-1/4" />
          <Block className="h-24" />
        </div>
      </div>
    </div>
  );
}

interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export function ProductPageError({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <h1 className="text-xl font-semibold mb-2">We couldn't load this product</h1>
      <p className="text-sm text-gray-500 mb-6">
        {message ?? 'Please check your connection and try again.'}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="px-5 py-2.5 bg-gray-900 text-white rounded-md text-sm font-medium"
      >
        Try again
      </button>
    </div>
  );
}
