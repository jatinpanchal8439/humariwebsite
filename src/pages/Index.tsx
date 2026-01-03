import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ProductsSection } from '@/components/ProductsSection';
import { ValentineSection } from '@/components/ValentineSection';
import { HampersSection } from '@/components/HampersSection';
import { ThreeDFeatures } from '@/components/ThreeDFeatures';
import { Newsletter } from '@/components/Newsletter';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { AuthModal } from '@/components/AuthModal';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Helmet } from 'react-helmet-async';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>AJ Tohfa Collection - Valentine's Day Special | Premium Gift Shop</title>
        <meta
          name="description"
          content="AJ Tohfa Collection - Discover beautiful Valentine's Day gifts, luxury hampers, roses, chocolates, jewelry & more. Free 3D preview & VR experience. Order via WhatsApp!"
        />
        <meta name="keywords" content="AJ Tohfa Collection, valentine gifts, gift hampers, roses, chocolates, jewelry, teddy bear, men gifts" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-14 sm:pt-16 md:pt-20">
          <HeroSection />
          <ProductsSection />
          <ValentineSection />
          <ThreeDFeatures />
          <HampersSection />
          <Newsletter />
        </main>
        <Footer />

        {/* Drawers & Modals */}
        <CartDrawer />
        <WishlistDrawer />
        <AuthModal />

        {/* Floating WhatsApp Button */}
        <WhatsAppButton />
      </div>
    </>
  );
};

export default Index;
