import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, X, Plus, Minus, Box, Glasses, Star, Truck, Shield, Gift } from 'lucide-react';

// Responsive modal positioning: center on small screens, anchored on desktop
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';
import { useShop } from '@/context/ShopContext';
import { toast } from 'sonner';

interface QuickViewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  position: { x: number; y: number };
}

export function QuickViewModal({ product, isOpen, onClose, position }: QuickViewModalProps) {
  const { addToCart, isInWishlist, toggleWishlist } = useShop();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const isWishlisted = isInWishlist(product.id);

  // Track screen size to adjust modal positioning responsively
  const [isDesktop, setIsDesktop] = useState(typeof window !== 'undefined' ? window.innerWidth >= 1024 : false);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity}x ${product.name} added to cart!`);
    onClose();
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
    onClose();
  };

  const handleOrderWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi! I'm interested in ordering:\n\n*${product.name}*\nQuantity: ${quantity}\nPrice: ₹${(product.price * quantity).toLocaleString()}\n\nPlease provide more details.`
    );
    window.open(`https://wa.me/919555833514?text=${message}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-[60] bg-background/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div
        className="fixed z-[70] w-full sm:w-auto sm:max-w-[480px] max-h-[85vh] bg-card border border-border/50 rounded-2xl shadow-2xl overflow-hidden animate-scale-in"
        style={isDesktop ? {
          left: `${Math.min(position.x, window.innerWidth - 520)}px`,
          top: `${Math.min(Math.max(position.y - 100, 80), window.innerHeight - 600)}px`,
        } : {
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 z-10 rounded-full bg-card/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
        </Button>

        {/* Image Section */}
        <div className="relative h-56 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
          
          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold animate-pulse">
              -{discount}% OFF
            </div>
          )}

          {/* Feature Badges */}
          <div className="absolute bottom-3 left-3 flex gap-2">
            {product.has3D && (
              <span className="bg-foreground/90 text-background px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1">
                <Box className="h-3 w-3" /> 3D View
              </span>
            )}
            {product.hasVR && (
              <span className="bg-accent text-accent-foreground px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1">
                <Glasses className="h-3 w-3" /> VR Ready
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Title & Rating */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="font-display text-xl font-bold text-foreground leading-tight">
              {product.name}
            </h3>
            <div className="flex items-center gap-1 text-amber-400 shrink-0">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm font-medium text-foreground">4.8</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {product.description}
          </p>

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
            {discount > 0 && (
              <span className="text-sm font-medium text-green-500">Save ₹{(product.originalPrice! - product.price).toLocaleString()}</span>
            )}
          </div>

          {/* Quick Features */}
          <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Truck className="h-3.5 w-3.5 text-primary" /> Free Delivery
            </span>
            <span className="flex items-center gap-1">
              <Shield className="h-3.5 w-3.5 text-primary" /> Secure Payment
            </span>
            <span className="flex items-center gap-1">
              <Gift className="h-3.5 w-3.5 text-primary" /> Gift Wrapped
            </span>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-medium text-foreground">Quantity:</span>
            <div className="flex items-center gap-2 bg-muted/50 rounded-lg p-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-md"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-8 text-center font-semibold">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-md"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <span className="text-sm text-muted-foreground ml-auto">
              Total: <span className="font-bold text-primary">₹{(product.price * quantity).toLocaleString()}</span>
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-2 mb-3">
            <Button variant="hero" className="flex-1" onClick={handleAddToCart}>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
            <Button
              variant={isWishlisted ? "default" : "outline"}
              size="icon"
              className={isWishlisted ? "bg-primary text-primary-foreground" : ""}
              onClick={handleWishlist}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </Button>
            <Button variant="whatsapp" size="icon" onClick={handleOrderWhatsApp} title="Order via WhatsApp">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </Button>
            {product.externalLink && (
              <Button variant="outline" size="sm" onClick={() => window.open(product.externalLink, '_blank')}>
                View on Seller
              </Button>
            )}
          </div>

          {/* View Full Details Link */}
          <Button 
            variant="ghost" 
            className="w-full text-primary hover:text-primary hover:bg-primary/10"
            onClick={handleViewDetails}
          >
            View Full Product Details →
          </Button>
        </div>
      </div>
    </>
  );
}
