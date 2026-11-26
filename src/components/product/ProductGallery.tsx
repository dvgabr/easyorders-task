import { useState, type KeyboardEvent, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, Share2 } from 'lucide-react';
import { trackEvent } from '../../lib/analytics/trackEvent';
import type { ProductImage } from '../../types/product';

interface Props {
  images: ProductImage[];
  /** Image for the currently selected variant; remounts the gallery when it changes. */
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

/**
 * Figma gallery: 458 x 610 main image, 76 x 100 thumbnails and a 52px action
 * rail. Arrow keys move between images; Enter/Space toggles the zoom.
 */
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
    return <div className="aspect-[458/610] w-full rounded-lg bg-canvas lg:w-[458px]" />;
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
  const railButton =
    'flex h-[52px] w-[52px] items-center justify-center rounded-lg bg-canvas transition hover:bg-[#e4e4e4]';

  return (
    <div
      role="group"
      aria-label="Product image gallery"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="flex w-full flex-col gap-[20px] outline-none lg:w-[545px] lg:flex-row lg:gap-[35px]"
    >
      <div className="w-full lg:w-[458px]">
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
          className="relative aspect-[458/610] w-full cursor-zoom-in overflow-hidden rounded-lg bg-canvas"
        >
          <img
            key={current.url}
            src={current.url}
            alt={current.alt}
            loading={activeIndex === 0 ? 'eager' : 'lazy'}
            className="product-image-enter h-full w-full object-cover transition-transform duration-300"
            style={
              isZoomed
                ? { transform: 'scale(2)', transformOrigin: `${zoom.x}% ${zoom.y}%` }
                : undefined
            }
          />

          <div className="absolute right-3 top-3 flex gap-2 lg:hidden">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                share();
              }}
              aria-label="Share product"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 shadow-sm"
            >
              <Share2 size={18} />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onToggleWishlist();
              }}
              aria-label="Add to wishlist"
              aria-pressed={isWishlisted}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 shadow-sm"
            >
              <img
                src="/figma/icon-heart.svg"
                width={20}
                height={20}
                alt=""
                aria-hidden
              />
            </button>
          </div>
        </div>

        {images.length > 1 && (
          <div className="no-scrollbar mt-[20px] flex gap-[20px] overflow-x-auto">
            {images.slice(0, 5).map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => show(index)}
                aria-label={`View image ${index + 1}`}
                aria-pressed={index === activeIndex}
                className={`h-[100px] w-[76px] flex-shrink-0 overflow-hidden rounded-lg border-2 transition ${
                  index === activeIndex ? 'border-ink' : 'border-transparent'
                }`}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="hidden w-[52px] flex-col justify-between lg:flex">
        <div className="flex flex-col gap-[20px]">
          <button type="button" onClick={share} aria-label="Share product" className={railButton}>
            <Share2 size={20} />
          </button>
          <button
            type="button"
            onClick={onToggleWishlist}
            aria-label="Add to wishlist"
            aria-pressed={isWishlisted}
            className={railButton}
          >
            <img
              src="/figma/icon-heart.svg"
              width={20}
              height={20}
              alt=""
              aria-hidden
              className={isWishlisted ? 'opacity-100' : 'opacity-70'}
            />
          </button>
        </div>

        <div className="flex flex-col gap-[20px]">
          <button
            type="button"
            onClick={() => show(activeIndex - 1)}
            aria-label="Previous image"
            className={railButton}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => show(activeIndex + 1)}
            aria-label="Next image"
            className={railButton}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
