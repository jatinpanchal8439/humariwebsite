import { useState } from 'react';
import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from './ProductCard';
import { products, categories } from '@/data/products';

export function ProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section id="products" className="py-12 sm:py-16 md:py-24 bg-background scroll-mt-20 sm:scroll-mt-24">
      <div className="container mx-auto px-3 sm:px-4">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-3 sm:mb-4">
            Our <span className="gradient-text">Gift</span> Collection
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-2 sm:px-0">
            Discover the perfect gift for every occasion. Browse our curated collection of premium gifts.
          </p>
        </div>

        {/* Filter Toggle Mobile */}
        <div className="flex justify-center mb-4 sm:mb-6 lg:hidden">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2 text-xs sm:text-sm"
            size="sm"
          >
            <Filter className="h-3 w-3 sm:h-4 sm:w-4" />
            Filter by Category
          </Button>
        </div>

        {/* Category Filters */}
        <div
          className={`flex flex-wrap justify-center gap-1.5 sm:gap-2 md:gap-3 mb-6 sm:mb-10 ${
            showFilters ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? 'hero' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(cat.id)}
              className="rounded-full text-xs sm:text-sm px-2 sm:px-3"
            >
              <span className="mr-1 text-xs sm:text-sm">{cat.icon}</span>
              <span className="hidden sm:inline">{cat.name}</span>
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in h-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
