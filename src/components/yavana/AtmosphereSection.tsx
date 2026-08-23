'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState, useCallback } from 'react';
import ImageLightbox from '@/components/yavana/ImageLightbox';

const atmospheres = [
  {
    image: '/images/atmosphere_reading.jpg',
    title: 'The Reading Corner',
    description: 'Soft lamplight falls on worn pages. Time dissolves into story.',
  },
  {
    image: '/images/atmosphere-laptop.png',
    title: 'The Creative Nook',
    description: 'Where ideas breathe. Screens glow gently under warm arches.',
  },
  {
    image: '/images/atmosphere_candle.jpg',
    title: 'The Evening Glow',
    description: 'Candlelight transforms stone into gold. The space becomes a whisper.',
  },
];

const ambientTexts = [
  'Warm lamps casting amber pools on stone floors. The quiet hum of someone reading three tables away.',
  'The laptop corner where ideas find their shape. A gentle rhythm of keystrokes and coffee cups.',
  'And the rooftop at sunset — where the temple skyline turns to gold and the whole world slows to a breath.',
];

const ambientText = 'Warm lamps casting amber pools on stone floors. The quiet hum of someone reading three tables away. The laptop corner where ideas find their shape. And the rooftop at sunset — where the temple skyline turns to gold and the whole world slows to a breath.';

export default function AtmosphereSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [displayedText, setDisplayedText] = useState('');
  const [textStarted, setTextStarted] = useState(false);
  const [ambientIndex, setAmbientIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const lightboxImages = atmospheres.map((a) => ({
    src: a.image,
    alt: a.title,
  }));

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  useEffect(() => {
    if (isInView && !textStarted) {
      const timer = setTimeout(() => setTextStarted(true), 1200);
      return () => clearTimeout(timer);
    }
  }, [isInView, textStarted]);

  useEffect(() => {
    if (!textStarted) return;
    if (displayedText.length >= ambientText.length) return;

    const timer = setTimeout(() => {
      setDisplayedText(ambientText.slice(0, displayedText.length + 1));
    }, 35);

    return () => clearTimeout(timer);
  }, [textStarted, displayedText]);

  // Ambient text cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setAmbientIndex((prev) => (prev + 1) % ambientTexts.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={ref}
      id="experience"
      className="relative py-32 md:py-40 bg-ivory overflow-hidden"
      style={{ animation: 'warm-flicker 10s ease-in-out infinite' }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-20 md:mb-28"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-sans">
            The Atmosphere
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal mt-6">
            Third Place Energy
          </h2>
          <p className="text-charcoal-light/60 text-lg font-sans font-light mt-6 max-w-lg mx-auto">
            Not home. Not work. The space in between where you become yourself again.
          </p>
        </motion.div>

        {/* Atmosphere Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {atmospheres.map((atmosphere, index) => (
            <motion.div
              key={atmosphere.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 1,
                ease: 'easeOut',
                delay: 0.2 * index,
              }}
              className="group relative"
            >
              {/* Glass warm card with candlelight animation */}
              <div className="glass-warm rounded-3xl overflow-hidden transition-all duration-[1200ms] hover:rotate-1 hover:-translate-y-2 hover:shadow-[0_24px_80px_rgba(196,169,106,0.25)] animate-candlelight">
                {/* Image */}
                <div
                  className="relative h-72 sm:h-80 overflow-hidden cursor-pointer"
                  onClick={() => openLightbox(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openLightbox(index); }}
                  aria-label={`View ${atmosphere.title} image`}
                >
                  <Image
                    src={atmosphere.image}
                    alt={atmosphere.title}
                    fill
                    className="object-cover object-center transition-transform duration-[1500ms] group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Warm amber glow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-amber-900/30 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-amber-500/5 group-hover:bg-amber-500/10 transition-colors duration-700" />

                  {/* Book page-turn effect on hover for reading corner */}
                  {atmosphere.title === 'The Reading Corner' && (
                    <div
                      className="absolute inset-0 origin-left transition-transform duration-[1.2s] ease-in-out group-hover:[transform:perspective(600px)_rotateY(-12deg)]"
                      style={{
                        background: 'linear-gradient(90deg, rgba(245,240,232,0.15) 0%, rgba(245,240,232,0.05) 60%, transparent 100%)',
                      }}
                    />
                  )}
                </div>

                {/* Content */}
                <div className="p-8 sm:p-10">
                  <h3 className="font-serif text-2xl font-light text-charcoal mb-3">
                    {atmosphere.title}
                  </h3>
                  <p className="text-charcoal-light/70 text-sm font-sans font-light leading-relaxed italic">
                    {atmosphere.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ambient Description with typewriter effect */}
        <div className="mt-20 md:mt-28 text-center max-w-2xl mx-auto">
          <p className="text-charcoal-light/50 text-base font-sans font-light leading-relaxed min-h-[80px]">
            {displayedText}
            {textStarted && displayedText.length < ambientText.length && (
              <span className="inline-block w-0.5 h-4 bg-gold/50 ml-0.5 animate-candle align-middle" />
            )}
          </p>
        </div>

        {/* Cycling ambient text descriptions */}
        <div className="mt-8 text-center">
          <motion.p
            key={ambientIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.4, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="text-charcoal-light/30 text-sm font-sans font-light italic tracking-wide"
          >
            {ambientTexts[ambientIndex]}
          </motion.p>
        </div>

        {/* Ambient sound visualization equalizer bars */}
        <div className="mt-8 flex items-end justify-center gap-1">
          {[0, 0.3, 0.6, 0.9, 1.2].map((delay, i) => (
            <div
              key={i}
              className="w-1 bg-gold/20 rounded-full"
              style={{
                height: '8px',
                animation: `eq-bar ${1.5 + i * 0.2}s ease-in-out infinite`,
                animationDelay: `${delay}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Image Lightbox */}
      <ImageLightbox
        images={lightboxImages}
        initialIndex={lightboxIndex}
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
      />
    </section>
  );
}
