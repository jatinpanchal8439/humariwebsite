import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Gift, Package, Heart, Truck, Home, Sparkles, Watch, Flower2, Candy, Gem, Cat } from 'lucide-react';
import { categories } from '@/data/products';

const categoryIcons: Record<string, React.ReactNode> = {
  all: <Gift className="h-5 w-5" />,
  valentine: <Heart className="h-5 w-5 text-primary" />,
  hamper: <Package className="h-5 w-5" />,
  mens: <Watch className="h-5 w-5" />,
  roses: <Flower2 className="h-5 w-5 text-rose-400" />,
  chocolate: <Candy className="h-5 w-5 text-amber-600" />,
  jewelry: <Gem className="h-5 w-5 text-cyan-400" />,
  teddy: <Cat className="h-5 w-5 text-amber-400" />,
};

export function MegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Trigger Button */}
      <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 rounded-lg hover:bg-primary/10 group">
        <Gift className="h-4 w-4 group-hover:rotate-12 transition-transform duration-300" />
        <span>Shop Categories</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Mega Menu Dropdown */}
      <div 
        className={`absolute top-full left-0 mt-2 w-[600px] max-w-[90vw] bg-card/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 origin-top-left z-50 ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary/20 to-rose-500/20 px-6 py-4 border-b border-border/30">
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Explore Our Gift Collection
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Find the perfect gift for your loved ones</p>
        </div>

        {/* Categories Grid */}
        <div className="p-6">
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={isHome ? `/#products` : '/#products'}
                onClick={() => setIsOpen(false)}
                className="group flex items-center gap-3 p-3 rounded-xl hover:bg-primary/10 transition-all duration-300 hover:translate-x-1 hover:shadow-lg"
                style={{ 
                  animationDelay: `${index * 50}ms`,
                  animation: isOpen ? 'fadeSlideIn 0.3s ease forwards' : 'none'
                }}
              >
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary/20 to-rose-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:shadow-md">
                  {categoryIcons[category.id] || <Gift className="h-5 w-5" />}
                </div>
                <div className="flex-1">
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                    {category.name}
                  </span>
                  <span className="text-lg ml-2">{category.icon}</span>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground -rotate-90 opacity-0 group-hover:opacity-100 transition-all duration-300" />
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links Footer */}
        <div className="bg-muted/30 px-6 py-4 border-t border-border/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {isHome ? (
                <a 
                  href="#valentine" 
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  <Heart className="h-4 w-4" />
                  Valentine Special
                </a>
              ) : (
                <Link 
                  to="/#valentine" 
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  <Heart className="h-4 w-4" />
                  Valentine Special
                </Link>
              )}
              <Link 
                to="/track-order" 
                onClick={() => setIsOpen(false)}
                className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
              >
                <Truck className="h-4 w-4" />
                Track Order
              </Link>
            </div>
            <span className="text-xs text-muted-foreground">Free shipping on orders above ₹2000</span>
          </div>
        </div>
      </div>
    </div>
  );
}
