'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';

interface ReservationCTAProps {
  onReserveClick: () => void;
}

export default function ReservationCTA({ onReserveClick }: ReservationCTAProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [displayText, setDisplayText] = useState('');
  const [typewriterDone, setTypewriterDone] = useState(false);
  const [mousePos, setMousePos] = useState({ x: '50%', y: '50%' });

  const fullText = 'Step into stillness.';

  // Typewriter effect on scroll
  useEffect(() => {
    if (!isInView) return;

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setTypewriterDone(true);
        clearInterval(interval);
      }
    }, 70);

    return () => clearInterval(interval);
  }, [isInView]);

  // Mouse glow tracking
  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x: `${x}%`, y: `${y}%` });
    };

    section.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => section.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-44 overflow-hidden mouse-glow"
      style={{ '--mouse-x': mousePos.x, '--mouse-y': mousePos.y } as React.CSSProperties}
    >
      {/* Warm gradient background with slow animated drift */}
      <div className="absolute inset-0 bg-gradient-to-b from-ivory-light via-ivory to-limestone animate-warm-gradient" />
      <div className="absolute inset-0 cinematic-gradient-warm" />

      {/* Warm radial gradient spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-gold/[0.06] via-gold/[0.02] to-transparent rounded-full" />
      </div>

      {/* Mouse-following warm glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-300"
        style={{
          background: `radial-gradient(300px circle at ${mousePos.x} ${mousePos.y}, rgba(196,169,106,0.05), transparent 60%)`,
        }}
      />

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
        {/* Lotus icon with concentric ripples — using uploaded icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mb-12 relative inline-block"
        >
          {/* Concentric ripple rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="absolute w-24 h-24 rounded-full border border-gold/25"
              style={{ animation: 'ripple 3s ease-out infinite', animationDelay: '0s' }}
            />
            <div
              className="absolute w-24 h-24 rounded-full border border-gold/20"
              style={{ animation: 'ripple 3s ease-out infinite', animationDelay: '1s' }}
            />
            <div
              className="absolute w-24 h-24 rounded-full border border-gold/15"
              style={{ animation: 'ripple 3s ease-out infinite', animationDelay: '2s' }}
            />
          </div>
          <div className="animate-lotus-bloom inline-block">
            <div className="animate-gentle-float">
              <Image
                src="/lotus-icon-transparent.png"
                alt="YAVANĀ"
                width={72}
                height={72}
                className="object-contain opacity-60 mx-auto"
                style={{ filter: 'drop-shadow(0 0 10px rgba(196,169,106,0.3))' }}
              />
            </div>
          </div>
        </motion.div>

        {/* Heading with typewriter reveal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
          className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal leading-tight min-h-[1.2em]"
        >
          <span>{displayText}</span>
          {!typewriterDone && isInView && (
            <span
              className="inline-block w-0.5 h-10 bg-gold/60 ml-1 align-middle"
              style={{ animation: 'cursor-blink 1s step-end infinite' }}
            />
          )}
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
          className="text-charcoal-light/60 text-lg md:text-xl font-sans font-light mt-8 mb-14"
        >
          Your table awaits in the quiet.
        </motion.p>

        {/* CTA Button with breathing glow + inner shadow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.7 }}
        >
          <button
            onClick={onReserveClick}
            className="group relative inline-flex items-center gap-3 bg-olive hover:bg-olive-dark text-ivory-light font-serif tracking-[0.2em] uppercase text-sm px-10 py-5 transition-all duration-700 hover:shadow-[0_8px_40px_rgba(107,123,94,0.3)] animate-breathing-glow btn-press"
            style={{
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1), inset 0 -1px 2px rgba(255,255,255,0.05), 0 0 20px rgba(196,169,106,0.15), 0 0 60px rgba(107,123,94,0.1)',
            }}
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
