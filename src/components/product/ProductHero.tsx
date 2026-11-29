import { ProductInfo } from './ProductInfo';
import { useAddToCart } from '../../hooks/useAddToCart';
import { useVariantSelection } from '../../hooks/useVariantSelection';
import { trackEvent } from '../../lib/analytics/trackEvent';
import { useWishlistStore } from '../../store/wishlistStore';
import type { Product } from '../../types/product';
import { ProductGallery } from './ProductGallery';

interface Props {
  product: Product;
}

export function ProductHero({ product }: Props) {
  const { selection, selectOption, canSelect, selectedVariant, selectedImageUrl } =
    useVariantSelection(product);
  const addToCart = useAddToCart(product, selectedVariant, selection, selectedImageUrl);
  const isWishlisted = useWishlistStore((state) => state.has(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggle);

  const handleWishlist = () => {
    toggleWishlist(product.id);
    trackEvent('wishlist_toggled', {
      productId: product.id,
      selected: !isWishlisted,
    });
  };

  return (
    <div
      id="product"
      className="flex flex-col gap-16 lg:flex-row lg:items-start lg:gap-33.75"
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
  );
}
