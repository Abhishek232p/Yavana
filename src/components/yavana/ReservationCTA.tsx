'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface ReservationCTAProps {
  onReserveClick: () => void;
}

export default function ReservationCTA({ onReserveClick }: ReservationCTAProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-44 overflow-hidden"
    >
      {/* Warm gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-ivory-light via-ivory to-limestone" />
      <div className="absolute inset-0 cinematic-gradient-warm" />

      {/* Warm radial gradient spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-gold/[0.06] via-gold/[0.02] to-transparent rounded-full" />
      </div>

      {/* Animated golden particles floating up from the lotus */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {isInView && Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold/40 rounded-full"
            style={{
              left: `${45 + Math.random() * 10}%`,
              bottom: '35%',
              animation: `particle-float ${4 + Math.random() * 4}s ease-out infinite`,
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Lotus icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mb-12"
        >
          <div className="animate-lotus-bloom inline-block">
            <div className="animate-gentle-float">
              <Image
                src="/lotus-icon.png"
                alt="Lotus"
                width={72}
                height={72}
                className="mx-auto opacity-60"
              />
            </div>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
          className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal leading-tight"
        >
          Step into stillness.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
          className="text-charcoal-light/60 text-lg md:text-xl font-sans font-light mt-8 mb-14"
        >
          Your table awaits in the quiet.
        </motion.p>

        {/* CTA Button with breathing glow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.7 }}
        >
          <button
            onClick={onReserveClick}
            className="group relative inline-flex items-center gap-3 bg-olive hover:bg-olive-dark text-ivory-light font-serif tracking-[0.2em] uppercase text-sm px-10 py-5 transition-all duration-700 hover:shadow-[0_8px_40px_rgba(107,123,94,0.3)] animate-breathing-glow"
          >
            Reserve Experience
            <svg
              className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
