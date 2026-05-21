'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';

interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  isYear?: boolean;
  decimals?: number;
  duration: number;
}

const stats: StatItem[] = [
  { value: 2023, label: 'Established', isYear: true, duration: 1.5 },
  { value: 12000, suffix: '+', label: 'Cups of Stillness', duration: 2500 },
  { value: 4.9, label: 'Whispers of Praise', decimals: 1, duration: 2000 },
  { value: 365, label: 'Days of Warmth', duration: 2000 },
];

function AnimatedNumber({
  stat,
  isInView,
  delay,
  shimmering,
}: {
  stat: StatItem;
  isInView: boolean;
  delay: number;
  shimmering: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const animateRef = useRef<((timestamp: number) => void) | null>(null);

  const animate = useCallback(
    (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / stat.duration, 1);

      // Ease-out cubic for natural feel
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * stat.value;

      if (stat.decimals) {
        setDisplayValue(parseFloat(current.toFixed(stat.decimals)));
      } else {
        setDisplayValue(Math.round(current));
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame((ts) => animateRef.current?.(ts));
      }
    },
    [stat.value, stat.duration, stat.decimals]
  );

  // Keep ref in sync
  useEffect(() => {
    animateRef.current = animate;
  }, [animate]);

  useEffect(() => {
    if (isInView && !stat.isYear) {
      // Reset and start animation
      startTimeRef.current = 0;

      const timer = setTimeout(() => {
        setDisplayValue(0);
        rafRef.current = requestAnimationFrame((ts) => animateRef.current?.(ts));
      }, delay * 1000);

      return () => {
        clearTimeout(timer);
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
        }
      };
    }
  }, [isInView, stat.isYear, animate, delay]);

  // Format the display value
  const formattedValue = stat.isYear
    ? stat.value.toString()
    : stat.decimals
      ? displayValue.toFixed(stat.decimals)
      : displayValue.toLocaleString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: stat.isYear ? 1.2 : 0.8,
        delay: delay,
        ease: 'easeOut',
      }}
      className="flex flex-col items-center text-center px-4 sm:px-6 md:px-8"
    >
      <span className={`font-serif text-4xl md:text-5xl font-light text-gold-dark transition-all duration-500 ${shimmering ? 'shimmer-pass-active' : ''}`}>
        {formattedValue}
        {stat.suffix && (
          <span className="text-gold-dark/80">{stat.suffix}</span>
        )}
      </span>
      <span className="mt-3 font-sans text-xs tracking-[0.3em] uppercase text-charcoal-light/60">
        {stat.label}
      </span>
    </motion.div>
  );
}

export default function StatsCounter() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [shimmering, setShimmering] = useState(false);

  // Periodic gold shimmer sweep every 8 seconds
  useEffect(() => {
    if (!isInView) return;
    // Initial delay before first shimmer
    const initialDelay = setTimeout(() => {
      setShimmering(true);
      // Remove class after animation completes
      setTimeout(() => setShimmering(false), 1500);
    }, 4000);

    const interval = setInterval(() => {
      setShimmering(true);
      setTimeout(() => setShimmering(false), 1500);
    }, 8000);

    return () => {
      clearTimeout(initialDelay);
      clearInterval(interval);
    };
  }, [isInView]);

  return (
    <section
      ref={ref}
      className="relative bg-ivory-light py-24 md:py-32 overflow-hidden"
    >
      {/* Gold decorative line above */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute top-12 md:top-16 left-1/2 -translate-x-1/2 w-24 md:w-32 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent origin-center"
      />

      {/* Stats Row */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-0">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              <AnimatedNumber
                stat={stat}
                isInView={isInView}
                delay={0.15 * i}
                shimmering={shimmering}
              />
              {/* Gold vertical separator (not after last item) */}
              {i < stats.length - 1 && (
                <div className="hidden sm:block w-px h-16 md:h-20 bg-gold/20 mx-4 md:mx-6 lg:mx-8" />
              )}
              {/* Horizontal separator on mobile */}
              {i < stats.length - 1 && (
                <div className="sm:hidden w-16 h-px bg-gold/20 my-2" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Gold decorative line below */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
        className="absolute bottom-12 md:bottom-16 left-1/2 -translate-x-1/2 w-24 md:w-32 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent origin-center"
      />
    </section>
  );
}
