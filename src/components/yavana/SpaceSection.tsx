'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

const spaces = [
  {
    title: 'Arches',
    description: 'Rounded doorways that frame the light, echoing Rajasthani architecture.',
    image: '/images/space-arches.png',
  },
  {
    title: 'Natural Light',
    description: 'Sunlight moves through the space like a meditation, changing the mood hour by hour.',
    image: '/images/hero.png',
  },
  {
    title: 'Olive Textures',
    description: 'Hand-finished walls in muted olive tones that absorb sound and calm the eye.',
    image: '/images/atmosphere-reading.png',
  },
  {
    title: 'Lotus Geometry',
    description: 'Sacred geometry woven into every corner — a motif of stillness and emergence.',
    image: '/images/atmosphere-candle.png',
  },
  {
    title: 'Seating',
    description: 'Curved niches and low tables designed for lingering, not merely sitting.',
    image: '/images/atmosphere-laptop.png',
  },
  {
    title: 'Rooftop',
    description: 'Above the chaos — an open terrace where the temple skyline meets the setting sun.',
    image: '/images/rooftop-sunset.png',
  },
];

export default function SpaceSection() {
  const ref = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const currentScroll = container.scrollLeft;
    const progress = maxScroll > 0 ? currentScroll / maxScroll : 0;
    setScrollProgress(progress);

    // Calculate which card is most visible
    const cardWidth = container.scrollWidth / spaces.length;
    const newIndex = Math.min(
      Math.floor((currentScroll + cardWidth * 0.3) / cardWidth),
      spaces.length - 1
    );
    setActiveIndex(newIndex);
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <section
      ref={ref}
      id="space"
      className="relative py-32 md:py-40 bg-charcoal overflow-hidden"
    >
      {/* Subtle warm gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/95 to-charcoal/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-20 md:mb-28"
        >
          <span className="text-gold/60 text-xs tracking-[0.4em] uppercase font-sans">
            Architecture
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-ivory mt-6">
            The Space
          </h2>
          <p className="text-ivory/50 text-lg font-sans font-light mt-6 max-w-lg mx-auto">
            Every element is intentional. Every angle, a frame.
          </p>
        </motion.div>

        {/* Counter & Progress */}
        <div className="flex items-center justify-between mb-8 px-4">
          <span className="text-gold/60 text-sm font-sans tracking-[0.2em]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(spaces.length).padStart(2, '0')}
          </span>
          <div className="flex-1 mx-6 h-px bg-ivory/10 relative">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-gold/40 to-gold/80 transition-all duration-300 ease-out"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
          <span className="text-ivory/30 text-xs font-sans tracking-[0.2em] uppercase">
            Scroll →
          </span>
        </div>

        {/* Horizontal Scroll Storytelling */}
        <div className="relative">
          {/* Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide px-4 -mx-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {spaces.map((space, index) => (
              <motion.div
                key={space.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  ease: 'easeOut',
                  delay: 0.15 * index,
                }}
                className="snap-center flex-shrink-0 w-[85vw] sm:w-[60vw] md:w-[45vw] lg:w-[35vw] group"
              >
                <div className="arch-shape overflow-hidden relative transition-shadow duration-700 group-hover:shadow-[0_0_50px_rgba(196,169,106,0.12)]">
                  <Image
                    src={space.image}
                    alt={space.title}
                    width={1344}
                    height={768}
                    className="w-full h-72 sm:h-80 md:h-96 object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  {/* Warm glow overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-amber-900/0 via-transparent to-transparent group-hover:from-amber-900/10 transition-all duration-700" />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  {/* Text on image */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-sans">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-white mt-2 font-light">
                      {space.title}
                    </h3>
                    <p className="text-white/70 text-sm font-sans font-light mt-3 leading-relaxed max-w-xs">
                      {space.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Fade edges */}
          <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-charcoal to-transparent pointer-events-none z-10" />
          <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-charcoal to-transparent pointer-events-none z-10" />
        </div>

        {/* Scroll hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-center text-ivory/30 text-xs tracking-[0.3em] uppercase font-sans mt-12"
        >
          Scroll to explore →
        </motion.p>
      </div>
    </section>
  );
}
