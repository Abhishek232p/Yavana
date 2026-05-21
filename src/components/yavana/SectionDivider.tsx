'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

type DividerVariant = 'wave' | 'arch' | 'lotus' | 'minimal';

interface SectionDividerProps {
  variant?: DividerVariant;
  fromDark?: boolean;  // Coming from a dark section
  toDark?: boolean;    // Going to a dark section
}

export default function SectionDivider({ variant = 'wave', fromDark = false, toDark = false }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const nextBgColor = toDark ? '#2C2C2C' : '#FAF7F0';

  if (variant === 'minimal') {
    return (
      <div ref={ref} className="py-4 flex justify-center">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="h-px w-40 bg-gradient-to-r from-transparent via-gold/30 to-transparent origin-center"
        />
      </div>
    );
  }

  if (variant === 'lotus') {
    return (
      <div ref={ref} className="py-8 flex flex-col items-center gap-4">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="h-px w-32 bg-gradient-to-r from-transparent via-gold/30 to-transparent origin-center"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 0.15, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        >
          <Image
            src="/lotus-icon-transparent.png"
            alt=""
            width={24}
            height={24}
            className="object-contain"
            aria-hidden="true"
          />
        </motion.div>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
          className="h-px w-32 bg-gradient-to-r from-transparent via-gold/30 to-transparent origin-center"
        />
      </div>
    );
  }

  if (variant === 'arch') {
    return (
      <div ref={ref} className="relative h-16 -my-1 overflow-hidden">
        <svg viewBox="0 0 1440 64" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M0 64 L0 32 Q720 -32 1440 32 L1440 64 Z"
            fill={nextBgColor}
            className="transition-colors duration-700"
          />
        </svg>
      </div>
    );
  }

  // Default: wave
  return (
    <div ref={ref} className="relative h-12 -my-1 overflow-hidden">
      <svg viewBox="0 0 1440 48" className="w-full h-full" preserveAspectRatio="none">
        <path
          d="M0 48 C360 0 720 0 1080 24 C1260 36 1380 42 1440 48 L1440 48 Z"
          fill={nextBgColor}
          className="transition-colors duration-700"
        />
      </svg>
    </div>
  );
}
