import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Heart, ShoppingCart, MessageCircle, Eye, Box, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { products } from '@/data/products';
import { useShop } from '@/context/ShopContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { AuthModal } from '@/components/AuthModal';
import { useState } from 'react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useShop();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display text-foreground mb-4">Product not found</h1>
          <Button onClick={() => navigate('/')}>Go back home</Button>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleWhatsAppOrder = () => {
    const message = `Hi! I want to order:\n\n${product.name}\nQuantity: ${quantity}\nPrice: ₹${product.price * quantity}\n\nPlease confirm my order.`;
    window.open(`https://wa.me/919555833514?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <Helmet>
        <title>{product.name} | Anju Mahto Gifts</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <Header />
      <CartDrawer />
      <WishlistDrawer />
      <AuthModal />

      <main className="min-h-screen bg-background pt-16 sm:pt-20">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-4 sm:mb-6 text-muted-foreground hover:text-foreground text-sm sm:text-base"
            size="sm"
          >
            <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            Back
          </Button>

          {/* Product Details */}
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Image Section */}
            <div className="relative">
              <div className="aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-card shadow-elegant">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Badges */}
              <div className="absolute top-2 left-2 sm:top-4 sm:left-4 flex flex-col gap-1.5 sm:gap-2">
                {discount > 0 && (
                  <Badge className="bg-primary text-primary-foreground text-xs sm:text-sm px-2 sm:px-3">
                    {discount}% OFF
                  </Badge>
                )}
                {product.featured && (
                  <Badge variant="secondary" className="text-xs sm:text-sm px-2 sm:px-3">Featured</Badge>
                )}
              </div>

              {/* 3D/VR Badges */}
              <div className="absolute top-2 right-2 sm:top-4 sm:right-4 flex flex-col gap-1.5 sm:gap-2">
                {product.has3D && (
                  <Badge className="bg-accent text-accent-foreground text-xs sm:text-sm px-2 sm:px-3">
                    <Box className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-1" /> <span className="hidden sm:inline">3D View</span><span className="sm:hidden">3D</span>
                  </Badge>
                )}
                {product.hasVR && (
                  <Badge className="bg-valentine-burgundy text-white text-xs sm:text-sm px-2 sm:px-3">
                    <Eye className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-1" /> VR
                  </Badge>
                )}
              </div>
            </div>

            {/* Info Section */}
            <div className="space-y-4 sm:space-y-6">
              <div>
                <Badge variant="outline" className="mb-2 sm:mb-3 text-xs sm:text-sm">
                  {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                </Badge>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-display text-foreground mb-3 sm:mb-4">
                  {product.name}
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
                  {product.description}
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex text-valentine-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <span className="text-muted-foreground">(4.9) · 127 Reviews</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 sm:gap-3">
                <span className="text-3xl sm:text-4xl font-bold text-primary">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg sm:text-xl text-muted-foreground line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                <span className="text-foreground font-medium text-sm sm:text-base">Quantity:</span>
                <div className="flex items-center gap-2 sm:gap-3 bg-card rounded-full px-2 py-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="rounded-full h-7 w-7 sm:h-8 sm:w-8 p-0"
                  >
                    -
                  </Button>
                  <span className="w-6 sm:w-8 text-center font-medium text-sm sm:text-base">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    className="rounded-full h-7 w-7 sm:h-8 sm:w-8 p-0"
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="flex-1 text-sm sm:text-base"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  variant="whatsapp"
                  size="lg"
                  className="flex-1 text-sm sm:text-base"
                  onClick={handleWhatsAppOrder}
                >
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  <span className="hidden sm:inline">Order via WhatsApp</span>
                  <span className="sm:hidden">WhatsApp</span>
                </Button>
                {product.externalLink && (
                  <Button variant="outline" size="lg" className="sm:w-auto w-full" onClick={() => window.open(product.externalLink, '_blank')}>
                    Open Seller Page
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product)}
                  className={isInWishlist(product.id) ? 'text-primary border-primary sm:w-auto w-full' : 'sm:w-auto w-full'}
                >
                  <Heart className={`h-4 w-4 sm:h-5 sm:w-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 sm:pt-6 border-t border-border">
                <div className="text-center">
                  <Truck className="h-6 w-6 sm:h-8 sm:w-8 mx-auto text-primary mb-1 sm:mb-2" />
                  <span className="text-xs sm:text-sm text-muted-foreground">Free Delivery</span>
                </div>
                <div className="text-center">
                  <Shield className="h-6 w-6 sm:h-8 sm:w-8 mx-auto text-primary mb-1 sm:mb-2" />
                  <span className="text-xs sm:text-sm text-muted-foreground">Secure Payment</span>
                </div>
                <div className="text-center">
                  <RotateCcw className="h-6 w-6 sm:h-8 sm:w-8 mx-auto text-primary mb-1 sm:mb-2" />
                  <span className="text-xs sm:text-sm text-muted-foreground">Easy Returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-8 sm:mt-16">
              <h2 className="text-xl sm:text-2xl font-display text-foreground mb-4 sm:mb-6">
                Related Products
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {relatedProducts.map(p => (
                  <div
                    key={p.id}
                    onClick={() => navigate(`/product/${p.id}`)}
                    className="cursor-pointer group"
                  >
                    <div className="aspect-square rounded-xl overflow-hidden bg-card mb-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-primary font-semibold">₹{p.price}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <Footer />
      </main>
    </>
  );
}
