import { Heart, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import ajLogo from '../assets/aj-logo.png';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-foreground text-background py-8 sm:py-12 md:py-16 scroll-mt-20">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Brand */}
          <div>
            <div className="mb-3 sm:mb-4">
              <img src={ajLogo} alt="AJ Tohfa Collection" className="h-12 sm:h-16 w-auto bg-white/90 rounded-lg p-1.5 sm:p-2" />
            </div>
            <p className="text-background/70 mb-3 sm:mb-4 text-sm sm:text-base">
              Your one-stop destination for beautiful, thoughtful gifts. Making every moment special since 2020.
            </p>
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <Heart className="h-3 w-3 sm:h-4 sm:w-4 fill-primary text-primary" />
              <span className="text-background/70">Founded by</span>
              <span className="text-primary font-semibold">Anju Mahto</span>
            </div>
            <p className="text-background/60 text-sm sm:text-base mt-2">
              <strong>Anju Mahto</strong> is the founder and curator of AJ Tohfa Collection — passionate about creating thoughtful, handcrafted gifts and delivering warm, personal service to every customer.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li><a href="#home" className="text-background/70 hover:text-primary transition-colors text-sm sm:text-base">Home</a></li>
              <li><a href="#products" className="text-background/70 hover:text-primary transition-colors text-sm sm:text-base">Products</a></li>
              <li><a href="#valentine" className="text-background/70 hover:text-primary transition-colors text-sm sm:text-base">Valentine Special</a></li>
              <li><a href="#hampers" className="text-background/70 hover:text-primary transition-colors text-sm sm:text-base">Gift Hampers</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Categories</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li><a href="#products" className="text-background/70 hover:text-primary transition-colors text-sm sm:text-base">Roses & Flowers</a></li>
              <li><a href="#products" className="text-background/70 hover:text-primary transition-colors text-sm sm:text-base">Chocolates</a></li>
              <li><a href="#products" className="text-background/70 hover:text-primary transition-colors text-sm sm:text-base">Men's Collection</a></li>
              <li><a href="#products" className="text-background/70 hover:text-primary transition-colors text-sm sm:text-base">Jewelry</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Contact Us</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-center gap-2 text-background/70 text-sm sm:text-base">
                <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                <a href="tel:+919555833514" className="hover:text-primary transition-colors break-all">
                  +91 9555833514
                </a>
              </li>
              <li className="flex items-center gap-2 text-background/70 text-sm sm:text-base">
                <Mail className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                <a href="mailto:info@lovegifts.com" className="hover:text-primary transition-colors break-all">
                  info@lovegifts.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-background/70 text-sm sm:text-base">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-primary mt-0.5 sm:mt-1 flex-shrink-0" />
                <span>123 Gift Street, Love City, India</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mt-3 sm:mt-4">
              <div className="flex items-center gap-3">
                <a href="https://www.instagram.com/ajtofhacollections" target="_blank" rel="noreferrer" className="text-background/70 hover:text-primary transition-colors">
                  <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                </a>
                <a href="#" className="text-background/70 hover:text-primary transition-colors">
                  <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
                </a>
                <a href="#" className="text-background/70 hover:text-primary transition-colors">
                  <Twitter className="h-4 w-4 sm:h-5 sm:w-5" />
                </a>
              </div>

              <a href="https://www.instagram.com/ajtofhacollections" target="_blank" rel="noreferrer" className="text-sm text-background/50 hover:text-primary transition-colors">
                @ajtofhacollections
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-background/50 text-center md:text-left">
            © {currentYear} AJ Tohfa Collection. All rights reserved. Created with{' '}
            <Heart className="h-3 w-3 sm:h-4 sm:w-4 inline fill-primary text-primary" /> by Anju Mahto — Founder & Curator
          </p>
          <div className="flex gap-3 sm:gap-4 text-xs sm:text-sm text-background/50">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
