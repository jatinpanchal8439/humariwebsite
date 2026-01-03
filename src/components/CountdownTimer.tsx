import { useState, useEffect, useRef } from 'react';
import { Heart, Clock, Gift } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownProps {
  targetDate?: string | Date;
  title?: string;
  onComplete?: () => void;
}

export function CountdownTimer({ targetDate = '2025-02-14T00:00:00', title = "Valentine's Day - 14 Feb 2025", onComplete }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const completedRef = useRef(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    const target = typeof targetDate === 'string' ? new Date(targetDate) : targetDate;

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = target.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        if (!completedRef.current) {
          completedRef.current = true;
          if (onComplete) onComplete();
        }
        if (intervalRef.current) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    // run immediately and then every second
    calculateTimeLeft();
    intervalRef.current = window.setInterval(calculateTimeLeft, 1000);
    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [targetDate, onComplete]);

  const TimeBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center group">
      <div className="glass-card w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center text-lg sm:text-2xl md:text-3xl font-bold text-primary shadow-lg border-2 border-primary/30 relative overflow-hidden group-hover:border-primary/50 transition-all duration-300">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
        {/* Glow effect */}
        <div className="absolute inset-0 animate-timer-glow" aria-hidden />
        {/* Number with simple fade */}
        <span className="relative z-10 transition-all duration-500" aria-live="polite">{value.toString().padStart(2, '0')}</span>
      </div>
      <span className="text-xs sm:text-sm text-muted-foreground mt-2 font-medium uppercase tracking-wider">{label}</span>
    </div>
  );

  // On small screens show a 2x2 grid; on sm and up, 4 columns
  return (
    <section aria-label="Countdown timer" className="w-full max-w-4xl mx-auto py-6">
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 animate-bounce-in">
          <Heart className="w-6 h-6 text-primary fill-primary animate-heartbeat" />
          <h3 className="text-lg sm:text-xl md:text-2xl font-display font-bold gradient-text flex items-center gap-2">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-primary animate-spin-slow" />
            {title}
          </h3>
          <Heart className="w-6 h-6 text-primary fill-primary animate-heartbeat" style={{ animationDelay: '0.5s' }} />
        </div>

        <div className="flex items-center gap-2 text-muted-foreground text-sm animate-fade-in">
          <Gift className="w-4 h-4 animate-bounce" />
          <p>Order your gifts before it's too late!</p>
          <Gift className="w-4 h-4 animate-bounce" style={{ animationDelay: '0.3s' }} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 w-full justify-center items-center mt-2">
          <TimeBox value={timeLeft.days} label="Days" />
          <TimeBox value={timeLeft.hours} label="Hours" />
          <TimeBox value={timeLeft.minutes} label="Mins" />
          <TimeBox value={timeLeft.seconds} label="Secs" />
        </div>

        {/* Urgency message */}
        <div className="mt-4 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20 animate-pulse w-full sm:w-auto text-center">
          <p className="text-sm font-medium text-destructive flex items-center gap-2 justify-center">
            <span className="w-2 h-2 rounded-full bg-destructive animate-ping" />
            Limited stock available - Order now!
          </p>
        </div>
      </div>
    </section>
  );
}
