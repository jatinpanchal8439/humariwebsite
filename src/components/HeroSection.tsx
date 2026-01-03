import { ArrowRight, Sparkles, Gift, Heart, Star, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FloatingHearts } from './FloatingHearts';
import { CountdownTimer } from './CountdownTimer';
import heroImage from '../assets/aj-logo.png';

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero pt-20 scroll-mt-20">
      <FloatingHearts />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating sparkles */}
        <div className="absolute top-20 left-[15%] animate-float-sparkle">
          <Sparkles className="w-8 h-8 text-accent/60" />
        </div>
        <div className="absolute top-40 right-[20%] animate-float-sparkle-delayed">
          <Star className="w-6 h-6 text-primary/50 fill-primary/30" />
        </div>
        <div className="absolute bottom-40 left-[25%] animate-float-sparkle-slow">
          <Heart className="w-10 h-10 text-primary/40 fill-primary/20" />
        </div>
        <div className="absolute top-[60%] right-[10%] animate-float-sparkle">
          <Zap className="w-7 h-7 text-accent/50" />
        </div>
        
        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-[120px] animate-pulse-slower" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-rose-500/5 blur-[150px] animate-glow-pulse" />
      </div>
      
      <div className="container mx-auto px-3 sm:px-4 py-8 sm:py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left z-10 animate-slide-up">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-4 sm:mb-6 animate-bounce-in border border-primary/20 backdrop-blur-sm">
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 animate-spin-slow" />
              <span className="animate-shimmer bg-gradient-to-r from-primary via-rose-400 to-primary bg-[length:200%_100%] bg-clip-text text-transparent font-semibold">
                Valentine's Special - Up to 40% Off
              </span>
              <Heart className="h-3 w-3 sm:h-4 sm:w-4 fill-primary animate-heartbeat" />
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight mb-4 sm:mb-6">
              <span className="inline-block animate-text-reveal">Share</span>{' '}
              <span className="gradient-text inline-block animate-text-reveal-delayed animate-gradient-flow bg-[length:200%_auto]">Love</span>
              <br />
              <span className="inline-block animate-text-reveal-slow">With Perfect</span>{' '}
              <span className="gold-text inline-block animate-text-reveal-slower animate-glow-text">Gifts</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-6 sm:mb-8 px-2 sm:px-0 animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
              Discover handpicked gifts for your special someone. From luxury hampers to personalized treasures - make every moment memorable.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-6 sm:mb-10 animate-fade-in-up opacity-0" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
              <Button variant="hero" size="lg" className="sm:size-xl group relative overflow-hidden text-sm sm:text-base" asChild>
                <a href="#products">
                  <span className="absolute inset-0 bg-gradient-to-r from-primary via-rose-400 to-primary bg-[length:200%_100%] animate-gradient-x opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Gift className="h-4 w-4 sm:h-5 sm:w-5 mr-2 relative z-10 group-hover:animate-bounce" />
                  <span className="relative z-10">Shop Now</span>
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="sm:size-xl group border-primary/30 hover:border-primary hover:bg-primary/5 transition-all duration-300 text-sm sm:text-base" asChild>
                <a href="#valentine" className="flex items-center justify-center">
                  <Heart className="h-4 w-4 sm:h-5 sm:w-5 mr-2 group-hover:fill-primary group-hover:scale-110 transition-all" />
                  Valentine Special
                </a>
              </Button>
            </div>

            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
              <CountdownTimer />
            </div>
          </div>

          {/* Right Image */}
          <div className="relative z-10 animate-slide-in-right mt-6 sm:mt-0" style={{ animationDelay: '0.3s' }}>
            <div className="relative group">
              {/* Decorative rings */}
              <div className="absolute -inset-2 sm:-inset-4 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 blur-xl sm:blur-2xl animate-pulse-glow opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -inset-1 sm:-inset-2 rounded-2xl sm:rounded-3xl border-2 border-primary/20 animate-spin-very-slow" />
              
              {/* Main image */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl hover-lift group-hover:shadow-primary/20 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                <img
                  src={heroImage}
                  alt="Valentine Gift Box with Roses"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* 3D Badge */}
                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 glass-card px-2 sm:px-4 py-1 sm:py-2 rounded-full flex items-center gap-1 sm:gap-2 animate-bounce-in z-20" style={{ animationDelay: '1s' }}>
                  <span className="text-xs sm:text-sm font-medium hidden sm:inline">Try 3D View</span>
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-primary flex items-center justify-center animate-bounce-gentle">
                    <span className="text-primary-foreground text-[10px] sm:text-xs font-bold">3D</span>
                  </div>
                </div>

                {/* VR Badge */}
                <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 glass-card px-2 sm:px-4 py-1 sm:py-2 rounded-full flex items-center gap-1 sm:gap-2 animate-bounce-in z-20" style={{ animationDelay: '1.2s' }}>
                  <span className="text-xs sm:text-sm font-medium hidden sm:inline">VR Experience</span>
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-accent flex items-center justify-center animate-pulse">
                    <span className="text-accent-foreground text-[10px] sm:text-xs font-bold">VR</span>
                  </div>
                </div>

                {/* Discount Badge */}
                <div className="absolute top-2 left-2 sm:top-4 sm:left-4 z-20 animate-bounce-in" style={{ animationDelay: '1.4s' }}>
                  <div className="bg-destructive text-destructive-foreground px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm font-bold animate-pulse shadow-lg">
                    40% OFF
                  </div>
                </div>
              </div>

              {/* Floating 3D Heart */}
              <div className="absolute -top-6 -left-6 w-20 h-20 heart-3d z-30">
                <svg viewBox="0 0 24 24" className="w-full h-full fill-primary drop-shadow-lg filter drop-shadow-[0_0_10px_rgba(225,29,72,0.5)]">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>

              {/* Additional floating element */}
              <div className="absolute -bottom-4 -right-4 w-16 h-16 animate-float-delayed z-30">
                <div className="w-full h-full rounded-full bg-accent/80 flex items-center justify-center shadow-lg backdrop-blur-sm border border-accent/20">
                  <Gift className="w-8 h-8 text-accent-foreground" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      
      {/* Animated scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-scroll-indicator" />
        </div>
      </div>
    </section>
  );
}
