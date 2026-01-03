import { products } from '@/data/products';
import { ProductCard } from './ProductCard';
import { Gift, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HampersSection() {
  const hamperProducts = products.filter((p) => p.category === 'hamper' || p.category === 'mens');

  return (
    <section id="hampers" className="py-16 md:py-24 bg-background scroll-mt-20 sm:scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-4">
              <Gift className="h-4 w-4" />
              Premium Selection
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              Gift <span className="gold-text">Hampers</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Curated gift hampers for every occasion. Perfect combinations of luxury items thoughtfully arranged.
            </p>
          </div>
          <Button variant="outline" size="lg" className="self-start md:self-auto" asChild>
            <a href="#products">
              View All
              <ArrowRight className="h-4 w-4 ml-2" />
            </a>
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hamperProducts.map((product, index) => (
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
