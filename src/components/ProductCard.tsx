import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Eye, Box, Glasses } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';
import { useShop } from '@/context/ShopContext';
import { toast } from 'sonner';
import { QuickViewModal } from './QuickViewModal';

interface ProductCardProps {
  product: Product;
  onView3D?: () => void;
}

export function ProductCard({ product, onView3D }: ProductCardProps) {
  const { addToCart, isInWishlist, toggleWishlist } = useShop();
  const navigate = useNavigate();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quickViewPosition, setQuickViewPosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isWishlisted = isInWishlist(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleMouseEnter = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        setQuickViewPosition({
          x: rect.right + 10,
          y: rect.top,
        });
        setIsQuickViewOpen(true);
      }
    }, 600); // 600ms delay before showing quick view
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  const handleOrderWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = encodeURIComponent(
      `Hi! I'm interested in ordering:\n\n*${product.name}*\nPrice: ₹${product.price}\n\nPlease provide more details.`
    );
    window.open(`https://wa.me/919555833514?text=${message}`, '_blank');
  };

  const handleView3D = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onView3D) onView3D();
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setQuickViewPosition({
        x: rect.right + 10,
        y: rect.top,
      });
      setIsQuickViewOpen(true);
    }
  };

  return (
    <>
      <div 
        ref={cardRef}
        className="group glass-card rounded-2xl overflow-hidden hover-lift cursor-pointer h-full flex flex-col"
        onClick={() => navigate(`/product/${product.id}`)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
              -{discount}%
            </div>
          )}

          {/* Quick Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="glass"
              size="icon"
              className={`rounded-full ${isWishlisted ? 'bg-primary text-primary-foreground' : ''}`}
              onClick={handleWishlist}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </Button>
            <Button 
              variant="glass" 
              size="icon" 
              className="rounded-full" 
              onClick={handleQuickView}
              title="Quick View"
            >
              <Eye className="h-4 w-4" />
            </Button>
            {product.has3D && (
              <Button variant="glass" size="icon" className="rounded-full" onClick={handleView3D}>
                <Box className="h-4 w-4" />
              </Button>
            )}
            {product.hasVR && (
              <Button variant="glass" size="icon" className="rounded-full" onClick={(e) => e.stopPropagation()}>
                <Glasses className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* View Details Overlay */}
          <div className="absolute inset-0 bg-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="bg-background/90 text-foreground px-4 py-2 rounded-full font-medium flex items-center gap-2">
              <Eye className="h-4 w-4" />
              View Details
            </span>
          </div>

          {/* Feature Badges */}
          <div className="absolute bottom-3 left-3 flex gap-2">
            {product.has3D && (
              <span className="bg-foreground/80 text-background px-2 py-1 rounded text-xs font-medium">
                3D
              </span>
            )}
            {product.hasVR && (
              <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-medium">
                VR
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4 flex-1 flex flex-col">
          <h3 className="font-display font-semibold text-base sm:text-lg mb-1 text-foreground line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 line-clamp-2">{product.description}</p>

          {/* Price */}
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <span className="text-lg sm:text-xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-xs sm:text-sm text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-1.5 sm:gap-2 mt-auto">
            <Button variant="hero" className="flex-1 text-xs sm:text-sm h-9 sm:h-10" onClick={handleAddToCart}>
              <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
              <span className="hidden sm:inline">Add to Cart</span>
              <span className="sm:hidden">Cart</span>
            </Button>
            <Button variant="whatsapp" size="icon" className="h-9 w-9 sm:h-10 sm:w-10" onClick={handleOrderWhatsApp} title="Order via WhatsApp">
              <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        position={quickViewPosition}
      />
    </>
  );
}
