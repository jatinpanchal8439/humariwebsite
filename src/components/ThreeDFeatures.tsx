import { Box, Glasses, Sparkles, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ThreeDFeatures() {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Background Decoration (hidden on small screens; responsive sizes) */}
      <div className="absolute inset-0 opacity-5 hidden md:block">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] border border-primary rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] md:w-[600px] h-[450px] md:h-[600px] border border-primary rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[400px] h-[300px] md:h-[400px] border border-primary rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-foreground text-sm font-medium mb-4">
            <Sparkles className="h-4 w-4" />
            Innovative Technology
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            Experience in <span className="gradient-text">3D & VR</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Preview your gifts before purchasing with our cutting-edge 3D and VR technology.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* 3D View Card */}
          <div className="glass-card rounded-2xl p-6 text-center hover-lift group">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce-gentle">
              <Box className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-display font-semibold text-xl mb-2">3D View</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Rotate and zoom to see every detail of your gift from all angles.
            </p>
            <Button variant="outline" size="sm">
              Try Now
            </Button>
          </div>

          {/* VR Experience Card */}
          <div className="glass-card rounded-2xl p-6 text-center hover-lift group">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce-gentle">
              <Glasses className="h-8 w-8 text-accent-foreground" />
            </div>
            <h3 className="font-display font-semibold text-xl mb-2">VR Mode</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Immersive virtual reality experience - feel like the gift is right in front of you.
            </p>
            <Button variant="gold" size="sm">
              Launch VR
            </Button>
          </div>

          {/* 360° Card */}
          <div className="glass-card rounded-2xl p-6 text-center hover-lift group">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4 group-hover:animate-spin-slow">
              <RotateCcw className="h-8 w-8 text-secondary-foreground" />
            </div>
            <h3 className="font-display font-semibold text-xl mb-2">360° Preview</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Complete 360-degree product views for confident gift selection.
            </p>
            <Button variant="outline" size="sm">
              View Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
