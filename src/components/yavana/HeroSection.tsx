'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const silhouetteY = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);
  const fogY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const logoOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <Image
          src="/images/hero.png"
          alt="YAVANĀ Café Interior"
          fill
          priority
          className="object-cover scale-110"
          sizes="100vw"
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        {/* Warm cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
      </motion.div>

      {/* Vignette effect */}
      <div className="vignette-overlay" />

      {/* Distant temple silhouette — parallax 5% */}
      <motion.div className="absolute inset-x-0 bottom-0 h-64 z-[5] pointer-events-none" style={{ y: silhouetteY }}>
        <svg viewBox="0 0 1440 200" className="w-full h-full" preserveAspectRatio="none">
          {/* Distant hills */}
          <path d="M0 200 L0 140 Q120 100 240 130 Q360 160 480 110 Q540 85 600 95 L600 95 Q660 105 720 80 Q800 50 880 70 Q960 90 1040 60 Q1100 40 1160 55 Q1260 80 1360 100 Q1400 110 1440 120 L1440 200 Z" fill="rgba(44,44,44,0.12)" />
          {/* Temple domes */}
          <path d="M280 130 Q290 95 300 130 Z" fill="rgba(44,44,44,0.1)" />
          <path d="M295 130 Q305 80 315 130 Z" fill="rgba(44,44,44,0.12)" />
          <path d="M310 130 Q318 100 326 130 Z" fill="rgba(44,44,44,0.1)" />
          <path d="M950 70 Q960 30 970 70 Z" fill="rgba(44,44,44,0.1)" />
          <path d="M965 70 Q977 20 990 70 Z" fill="rgba(44,44,44,0.13)" />
          <path d="M985 70 Q993 40 1000 70 Z" fill="rgba(44,44,44,0.1)" />
          {/* Temple spire */}
          <path d="M975 20 L977 10 L980 20" fill="rgba(44,44,44,0.08)" />
          {/* Closer ridge */}
          <path d="M0 200 L0 160 Q180 140 360 155 Q540 170 720 150 Q900 130 1080 145 Q1260 160 1440 150 L1440 200 Z" fill="rgba(44,44,44,0.15)" />
        </svg>
      </motion.div>

      {/* Mid-ground warm fog — parallax 15% */}
      <motion.div className="absolute inset-x-0 bottom-0 h-80 z-[6] pointer-events-none" style={{ y: fogY }}>
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(196,169,106,0.06) 0%, rgba(139,115,85,0.04) 30%, rgba(196,169,106,0.02) 60%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(44,44,44,0.08) 0%, rgba(44,44,44,0.03) 40%, transparent 70%)',
            animation: 'warm-fog 10s ease-in-out infinite',
          }}
        />
      </motion.div>

      {/* Warm dust particles */}
      <div className="warm-dust-container z-10">
        <div className="warm-dust-particle" style={{ left: '10%', bottom: '-5%', animationDuration: '18s', animationDelay: '0s' }} />
        <div className="warm-dust-particle" style={{ left: '25%', bottom: '-5%', animationDuration: '22s', animationDelay: '3s' }} />
        <div className="warm-dust-particle" style={{ left: '45%', bottom: '-5%', animationDuration: '20s', animationDelay: '6s' }} />
        <div className="warm-dust-particle" style={{ left: '65%', bottom: '-5%', animationDuration: '25s', animationDelay: '2s' }} />
        <div className="warm-dust-particle" style={{ left: '80%', bottom: '-5%', animationDuration: '19s', animationDelay: '8s' }} />
        <div className="warm-dust-particle" style={{ left: '35%', bottom: '-5%', animationDuration: '23s', animationDelay: '11s' }} />
        <div className="warm-dust-particle" style={{ left: '55%', bottom: '-5%', animationDuration: '21s', animationDelay: '5s' }} />
        <div className="warm-dust-particle" style={{ left: '90%', bottom: '-5%', animationDuration: '17s', animationDelay: '9s' }} />
        <div className="warm-dust-particle" style={{ left: '15%', bottom: '-5%', animationDuration: '24s', animationDelay: '14s' }} />
        <div className="warm-dust-particle" style={{ left: '70%', bottom: '-5%', animationDuration: '20s', animationDelay: '7s' }} />
      </div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 h-full flex items-center"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
          {/* Left Side - Text */}
          <div className="max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[0.15em] text-white mb-6"
              style={{
                textShadow: '0 0 40px rgba(196, 169, 106, 0.15), 0 2px 10px rgba(0,0,0,0.3)',
                backgroundImage: 'linear-gradient(90deg, #ffffff 0%, #D4BC8A 25%, #ffffff 50%, #D4BC8A 75%, #ffffff 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'shimmer-text 8s linear infinite',
              }}
            >
              YAVANĀ
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.7 }}
              className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl italic text-white mb-8 tracking-wide"
              style={{ textShadow: '0 2px 16px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.4)' }}
            >
              Where silence becomes an experience.
            </motion.p>

            {/* Golden line that expands from center */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.0 }}
              className="flex justify-start mb-8"
            >
              <div
                className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent origin-center"
                style={{
                  animation: 'golden-line-center 2.5s ease-out 1.2s forwards',
                  width: '0px',
                  maxWidth: '200px',
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 1.1 }}
              className="flex items-center gap-3 text-white/70 text-sm tracking-[0.3em] uppercase font-sans"
              style={{ textShadow: '0 1px 8px rgba(0,0,0,0.4), 0 0 2px rgba(0,0,0,0.3)' }}
            >
              <span>Pushkar</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold" style={{ animation: 'dot-pulse 3s ease-in-out infinite' }} />
              <span>Café</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold" style={{ animation: 'dot-pulse 3s ease-in-out infinite 1s' }} />
              <span>Sanctuary</span>
            </motion.div>
          </div>

          {/* Right Side — Uploaded Logo with cinematic reveal & aura glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.3, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            style={{ opacity: logoOpacity }}
            className="hidden md:flex items-center justify-center"
          >
            <div className="relative">
              {/* Outer pulsing aura ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-gradient-radial from-gold/10 via-gold/5 to-transparent animate-aura-pulse" />
              </div>
              {/* Second aura ring — delayed pulse */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-80 h-80 rounded-full border border-gold/10"
                  style={{ animation: 'aura-pulse-glow 4s ease-in-out infinite 1.5s' }}
                />
              </div>
              {/* Third ethereal ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-96 h-96 rounded-full border border-gold/5"
                  style={{ animation: 'aura-pulse-glow 6s ease-in-out infinite 3s' }}
                />
              </div>
              <div className="animate-lotus-bloom">
                <div className="animate-gentle-float">
                  <Image
                    src="/yavana-logo-transparent.png"
                    alt="YAVANĀ Logo"
                    width={220}
                    height={220}
                    priority
                    className="object-contain drop-shadow-[0_0_40px_rgba(196,169,106,0.5)] drop-shadow-[0_0_80px_rgba(196,169,106,0.2)]"
                    style={{
                      filter: 'drop-shadow(0 0 30px rgba(196,169,106,0.4)) drop-shadow(0 0 60px rgba(196,169,106,0.15))',
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mobile logo — smaller with cinematic entrance */}
          <motion.div
            initial={{ opacity: 0, scale: 0.3, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            style={{ opacity: logoOpacity }}
            className="flex md:hidden items-center justify-center"
          >
            <div className="relative">
              {/* Mobile aura ring pulse */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full bg-gradient-radial from-gold/8 via-gold/3 to-transparent animate-aura-pulse" />
              </div>
              <div className="animate-lotus-bloom">
                <div className="animate-gentle-float">
                  <Image
                    src="/lotus-icon-transparent.png"
                    alt="YAVANĀ"
                    width={130}
                    height={130}
                    priority
                    className="object-contain drop-shadow-[0_0_30px_rgba(196,169,106,0.4)]"
                    style={{
                      filter: 'drop-shadow(0 0 20px rgba(196,169,106,0.3)) drop-shadow(0 0 40px rgba(196,169,106,0.1))',
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Warm fog/mist at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-10">
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent"
          style={{ animation: 'warm-fog 12s ease-in-out infinite' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(196,169,106,0.08) 0%, rgba(139,115,85,0.04) 40%, transparent 100%)',
            animation: 'warm-fog-reverse 15s ease-in-out infinite',
          }}
        />
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 sm:gap-3"
      >
        <span className="text-white/50 text-xs sm:text-sm tracking-[0.3em] uppercase font-sans">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="text-white/50" size={22} />
        </motion.div>
      </motion.div>
    </section>
  );
}
