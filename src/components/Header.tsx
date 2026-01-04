import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, User, Menu, X, Search, Package, Home, Truck, Heart as HeartIcon, Gift, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useShop } from '@/context/ShopContext';
import { Input } from '@/components/ui/input';
import { MegaMenu } from './MegaMenu';
import ajLogo from '../assets/aj-logo.png';

export function Header() {
  const { cartCount, wishlist, user, setIsCartOpen, setIsWishlistOpen, setIsAuthOpen, logout } = useShop();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navLinks = [
    { name: 'Home', href: isHome ? '#home' : '/', isHash: isHome, icon: <Home className="h-4 w-4" /> },
     {
    name: 'Portfolio',
    href: 'https://candid-frangipane-7ede6e.netlify.app/',
    isExternal: true,
    icon: <User className="h-4 w-4" />,
  },
    { name: 'Products', href: isHome ? '#products' : '/#products', isHash: isHome, icon: <Gift className="h-4 w-4" /> },
    { name: 'Hampers', href: isHome ? '#hampers' : '/#hampers', isHash: isHome, icon: <Package className="h-4 w-4" /> },
    { name: 'Valentine Special', href: isHome ? '#valentine' : '/#valentine', isHash: isHome, icon: <HeartIcon className="h-4 w-4 text-primary" /> },
    { name: 'Track Order', href: '/track-order', isHash: false, icon: <Truck className="h-4 w-4" /> },
  

  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src={ajLogo} alt="AJ Tohfa Collection" className="h-10 sm:h-14 md:h-20 w-auto group-hover:scale-105 transition-transform duration-300" />
          </Link>

          {/* Desktop Nav with Mega Menu */}
          <nav className="hidden lg:flex items-center gap-2">
            <MegaMenu />
            
            {/* Quick Navigation Links with Hover Effects */}
            {navLinks.slice(1, 4).map((link) => (
              link.isHash ? (
                <a
                  key={link.name}
                  href={link.href}
                  className="group relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 rounded-lg hover:bg-primary/10"
                >
                  <span className="flex items-center gap-2">
                    <span className="group-hover:rotate-12 transition-transform duration-300">{link.icon}</span>
                    {link.name}
                  </span>
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full group-hover:w-3/4 transition-all duration-300" />
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  className="group relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 rounded-lg hover:bg-primary/10"
                >
                  <span className="flex items-center gap-2">
                    <span className="group-hover:rotate-12 transition-transform duration-300">{link.icon}</span>
                    {link.name}
                  </span>
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full group-hover:w-3/4 transition-all duration-300" />
                </Link>
              )
            ))}

            {/* Featured Badge */}
            <div className="ml-2 px-3 py-1 bg-gradient-to-r from-primary/20 to-rose-500/20 rounded-full text-xs font-medium text-primary flex items-center gap-1 animate-pulse">
              <Sparkles className="h-3 w-3" />
              Valentine Sale
            </div>
          </nav>

          {/* Search - Desktop */}
          <div className="hidden md:flex items-center gap-2 flex-1 max-w-xs mx-4 lg:mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search gifts..."
                className="pl-10 bg-muted/50 border-border/50 text-sm"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 sm:h-10 sm:w-10"
              onClick={() => setIsWishlistOpen(true)}
            >
              <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-primary text-primary-foreground text-[10px] sm:text-xs flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 sm:h-10 sm:w-10"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-primary text-primary-foreground text-[10px] sm:text-xs flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>

            {user ? (
              <div className="hidden md:flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Hi, {user.name}</span>
                <Button variant="outline" size="sm" onClick={logout}>
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                variant="hero"
                size="sm"
                className="hidden md:flex"
                onClick={() => setIsAuthOpen(true)}
              >
                <User className="h-4 w-4 mr-1" />
                Login
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border/50 animate-fade-in max-h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="mb-4 px-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search gifts..." className="pl-10 text-sm" />
              </div>
            </div>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                link.isHash ? (
                  <a
                    key={link.name}
                    href={link.href}
                    className="py-2 text-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="py-2 text-foreground hover:text-primary transition-colors flex items-center gap-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name === 'Track Order' && <Package className="h-4 w-4" />}
                    {link.name}
                  </Link>
                )
              ))}
              {!user && (
                <Button variant="hero" onClick={() => { setIsAuthOpen(true); setIsMobileMenuOpen(false); }}>
                  Login / Sign Up
                </Button>
              )}
              {user && (
                <div className="flex items-center justify-between pt-2">
                  <span className="text-muted-foreground">Hi, {user.name}</span>
                  <Button variant="outline" size="sm" onClick={logout}>
                    Logout
                  </Button>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
