import { Heart, Sparkles, Star } from 'lucide-react';

const floatingElements = [
  { type: 'heart', size: 24, delay: 0, x: '10%', y: '15%', duration: 6, opacity: 0.2 },
  { type: 'heart', size: 32, delay: 2, x: '25%', y: '25%', duration: 8, opacity: 0.15 },
  { type: 'sparkle', size: 20, delay: 1, x: '40%', y: '10%', duration: 7, opacity: 0.25 },
  { type: 'heart', size: 40, delay: 3, x: '60%', y: '30%', duration: 9, opacity: 0.12 },
  { type: 'star', size: 28, delay: 0.5, x: '75%', y: '20%', duration: 6, opacity: 0.2 },
  { type: 'heart', size: 36, delay: 2.5, x: '90%', y: '35%', duration: 8, opacity: 0.15 },
  { type: 'sparkle', size: 22, delay: 1.5, x: '5%', y: '45%', duration: 7, opacity: 0.22 },
  { type: 'heart', size: 30, delay: 3.5, x: '85%', y: '55%', duration: 9, opacity: 0.18 },
  { type: 'star', size: 18, delay: 0.8, x: '15%', y: '65%', duration: 5, opacity: 0.25 },
  { type: 'heart', size: 26, delay: 2.2, x: '35%', y: '70%', duration: 7, opacity: 0.15 },
  { type: 'sparkle', size: 24, delay: 1.8, x: '55%', y: '60%', duration: 6, opacity: 0.2 },
  { type: 'heart', size: 34, delay: 3.2, x: '70%', y: '75%', duration: 8, opacity: 0.12 },
  { type: 'star', size: 20, delay: 0.3, x: '95%', y: '50%', duration: 7, opacity: 0.22 },
  { type: 'heart', size: 28, delay: 2.8, x: '50%', y: '45%', duration: 9, opacity: 0.14 },
  { type: 'sparkle', size: 16, delay: 1.2, x: '80%', y: '15%', duration: 5, opacity: 0.28 },
];

export function FloatingHearts() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {floatingElements.map((element, i) => (
        <div
          key={i}
          className="absolute animate-float-multi"
          style={{
            left: element.x,
            top: element.y,
            animationDelay: `${element.delay}s`,
            animationDuration: `${element.duration}s`,
          }}
        >
          {element.type === 'heart' && (
            <Heart
              size={element.size}
              className="text-primary fill-primary"
              style={{
                opacity: element.opacity,
                filter: `drop-shadow(0 0 ${element.size / 2}px hsl(346 77% 50% / 0.4))`,
              }}
            />
          )}
          {element.type === 'sparkle' && (
            <Sparkles
              size={element.size}
              className="text-accent"
              style={{
                opacity: element.opacity + 0.1,
                filter: `drop-shadow(0 0 ${element.size / 2}px hsl(43 74% 66% / 0.5))`,
              }}
            />
          )}
          {element.type === 'star' && (
            <Star
              size={element.size}
              className="text-accent fill-accent"
              style={{
                opacity: element.opacity,
                filter: `drop-shadow(0 0 ${element.size / 2}px hsl(43 74% 66% / 0.4))`,
              }}
            />
          )}
        </div>
      ))}
      
      {/* Additional animated particles */}
      <div className="absolute top-1/3 left-1/4 w-2 h-2 rounded-full bg-primary/30 animate-particle-1" />
      <div className="absolute top-2/3 right-1/3 w-3 h-3 rounded-full bg-accent/40 animate-particle-2" />
      <div className="absolute bottom-1/4 left-1/2 w-2 h-2 rounded-full bg-primary/25 animate-particle-3" />
      <div className="absolute top-1/2 right-1/4 w-2.5 h-2.5 rounded-full bg-accent/35 animate-particle-4" />
    </div>
  );
}
