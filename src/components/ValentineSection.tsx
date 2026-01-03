import { products } from '@/data/products';
import { ProductCard } from './ProductCard';
import { Sparkles } from 'lucide-react';

export function ValentineSection() {
  const valentineProducts = products.filter(
    (p) => p.category === 'valentine' || p.category === 'roses' || p.featured
  ).slice(0, 4);

  return (
    <section id="valentine" className="py-16 md:py-24 bg-secondary/30 relative overflow-hidden scroll-mt-20 sm:scroll-mt-24">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Sparkles className="h-4 w-4" />
            Limited Time Offer
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            Valentine's <span className="gradient-text">Special</span> ❤️
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Make this February 14th unforgettable with our exclusive Valentine's collection. 
            Use code <span className="font-bold text-primary">LOVE2025</span> for extra 10% off!
          </p>
        </div>

        {/* Coupon Banner */}
        <div className="glass-card rounded-2xl p-6 md:p-8 mb-12 text-center max-w-2xl mx-auto animate-pulse-glow">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="text-left">
              <p className="text-sm text-muted-foreground mb-1">Special Coupon Code</p>
              <p className="text-2xl md:text-3xl font-bold font-display gradient-text">LOVE2025</p>
            </div>
            <div className="h-12 w-px bg-border hidden md:block" />
            <div className="text-center md:text-left">
              <p className="text-4xl font-bold text-primary">10% OFF</p>
              <p className="text-sm text-muted-foreground">Valid till Feb 14, 2025</p>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {valentineProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
