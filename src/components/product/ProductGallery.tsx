import { useState, type KeyboardEvent, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, Heart, SquareArrowUpExit } from 'lucide-react';
import { trackEvent } from '../../lib/analytics/trackEvent';
import type { ProductImage } from '../../types/product';

interface Props {
  images: ProductImage[];
  activeImageUrl?: string;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}

interface Zoom {
  active: boolean;
  x: number;
  y: number;
}

const initialZoom: Zoom = { active: false, x: 50, y: 50 };

/** The first two thumbnails are above the fold; the rest can wait. */
const isPriorityImage = (index: number) => index < 2;

export function ProductGallery(props: Props) {
  const galleryKey = `${props.activeImageUrl ?? ''}|${props.images.length}`;
  return <GalleryContent key={galleryKey} {...props} />;
}

function GalleryContent({
  images,
  activeImageUrl,
  isWishlisted,
  onToggleWishlist,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(() => {
    const index = images.findIndex((image) => image.url === activeImageUrl);
    return index >= 0 ? index : 0;
  });
  const [zoom, setZoom] = useState<Zoom>(initialZoom);
  const [zoomPinned, setZoomPinned] = useState(false);

  if (images.length === 0) {
    return (
      <div className="aspect-458/610 w-full rounded-lg bg-canvas lg:w-114.5" />
    );
  }

  const show = (index: number) => {
    const next = (index + images.length) % images.length;
    setActiveIndex(next);
    setZoom(initialZoom);
    setZoomPinned(false);
    trackEvent('gallery_changed', { index: next, total: images.length });
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setZoom({
      active: true,
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(activeIndex + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      show(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      show(images.length - 1);
    }
  };

  const share = () => {
    trackEvent('product_shared', { channel: 'copy_link' });
    void navigator.clipboard?.writeText(window.location.href);
  };

  const current = images[activeIndex];
  const isZoomed = zoomPinned || zoom.active;

  const actionButton =
    'flex h-10 w-10 items-center justify-center rounded-lg bg-canvas transition hover:bg-[#e4e4e4] lg:h-[52px] lg:w-[52px]';

  return (
    <div
      role="group"
      aria-label="Product image gallery"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="flex w-full flex-col gap-5 outline-none lg:w-136.25"
    >
      {/* Main row: image + side actions */}
      <div className="flex w-full gap-3 lg:gap-5">
        {/* Image wrapper (takes remaining space) */}
        <div className="min-w-0 flex-1">
          <div
            role="button"
            tabIndex={0}
            aria-label={`${current.alt}. Activate zoom`}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setZoom(initialZoom)}
            onClick={() => setZoomPinned((pinned) => !pinned)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setZoomPinned((pinned) => !pinned);
              }
            }}
            className="relative aspect-458/610 w-full cursor-zoom-in overflow-hidden rounded-lg bg-canvas"
          >
            <img
              key={current.url}
              src={current.url}
              alt={current.alt}
              loading="eager"
              className="product-image-enter h-full w-full object-contain transition-transform duration-300"
              style={
                isZoomed
                  ? {
                      transform: 'scale(2)',
                      transformOrigin: `${zoom.x}% ${zoom.y}%`,
                    }
                  : undefined
              }
            />
          </div>
        </div>

        {/* Side action rail — beside the image, right side, all breakpoints */}
        <div className="flex flex-col justify-between">
          <div className="flex flex-col gap-2 lg:gap-5">
            <button
              type="button"
              onClick={share}
              aria-label="Share product"
              className={actionButton}
            >
              <SquareArrowUpExit size={18} className="lg:hidden" />
              <SquareArrowUpExit size={20} className="hidden lg:block" />
            </button>
            <button
              type="button"
              onClick={onToggleWishlist}
              aria-label="Add to wishlist"
              aria-pressed={isWishlisted}
              className={actionButton}
            >
              <Heart
                size={18}
                className={`lg:hidden ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`}
              />
              <Heart
                size={20}
                className={`hidden lg:block ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`}
              />
            </button>
          </div>

          {images.length > 1 && (
            <div className="flex flex-col gap-2 lg:gap-5">
              <button
                type="button"
                onClick={() => show(activeIndex - 1)}
                aria-label="Previous image"
                className={actionButton}
              >
                <ChevronLeft size={18} className="lg:hidden" />
                <ChevronLeft size={20} className="hidden lg:block" />
              </button>
              <button
                type="button"
                onClick={() => show(activeIndex + 1)}
                aria-label="Next image"
                className={actionButton}
              >
                <ChevronRight size={18} className="lg:hidden" />
                <ChevronRight size={20} className="hidden lg:block" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="no-scrollbar flex gap-5 overflow-x-auto">
          {images.slice(0, 5).map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => show(index)}
              aria-label={`View image ${index + 1}`}
              aria-pressed={index === activeIndex}
              className={`h-25 w-19 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                index === activeIndex ? 'border-ink' : 'border-transparent'
              }`}
            >
              <img
                src={image.url}
                alt={image.alt}
                loading={isPriorityImage(index) ? 'eager' : 'lazy'}
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}