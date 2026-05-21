'use client';

import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';

const testimonials = [
  {
    quote:
      'I came for coffee and stayed for three hours. The silence here has a texture — like velvet for the soul.',
    author: 'Priya M.',
    detail: 'Mumbai',
  },
  {
    quote:
      "This is the only place in Pushkar where you can hear yourself think. And that's the most luxurious thing.",
    author: 'James R.',
    detail: 'London',
  },
  {
    quote:
      'The rooftop at sunset changed something in me. I didn\'t want to leave. I still dream about that golden light.',
    author: 'Anika S.',
    detail: 'Berlin',
  },
  {
    quote:
      "YAVANĀ isn't a café. It's a portal. You walk in carrying the noise of the world, and you walk out carrying only yourself.",
    author: 'David K.',
    detail: 'Toronto',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: 'easeOut',
    },
  },
};

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[number] }) {
  return (
    <div className="glass-warm rounded-3xl p-8 sm:p-10 animate-candlelight transition-all duration-700 group-hover:shadow-[0_16px_60px_rgba(196,169,106,0.15)]">
      {/* Star ratings */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-gold text-sm tracking-wider">★</span>
        ))}
      </div>

      {/* Gold quote mark — enhanced */}
      <span
        className="block text-gold text-5xl serif leading-none mb-4 select-none"
        style={{ textShadow: '0 0 20px rgba(196,169,106,0.3), 0 0 40px rgba(196,169,106,0.15)' }}
      >
        &ldquo;
      </span>

      {/* Quote text */}
      <p className="text-charcoal-light/70 text-base font-sans font-light italic leading-relaxed mb-6">
        {testimonial.quote}
      </p>

      {/* Author info */}
      <div className="border-t border-gold/15 pt-5">
        <p className="font-serif text-olive-dark text-base">
          — {testimonial.author}
        </p>
        <p className="text-gold/60 text-xs tracking-[0.2em] uppercase font-sans mt-1">
          {testimonial.detail}
        </p>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  // Detect mobile breakpoint
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-rotate carousel on mobile
  const goToNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const interval = setInterval(goToNext, 6000);
    return () => clearInterval(interval);
  }, [isMobile, goToNext]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swipe left — next
        setActiveSlide((prev) => (prev + 1) % testimonials.length);
      } else {
        // Swipe right — prev
        setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      }
    }
    setTouchStart(null);
  };

  return (
    <section
      ref={ref}
      id="testimonials"
      className="relative py-32 md:py-40 bg-ivory overflow-hidden"
    >
      {/* Lotus SVG watermark background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg
          viewBox="0 0 200 200"
          className="w-[500px] h-[500px] opacity-[0.03]"
          fill="currentColor"
        >
          <path
            d="M100 180C100 180 40 130 40 80C40 50 65 30 100 30C135 30 160 50 160 80C160 130 100 180 100 180Z"
            className="text-olive"
          />
          <path
            d="M100 170C100 170 55 130 55 85C55 60 75 42 100 42C125 42 145 60 145 85C145 130 100 170 100 170Z"
            className="text-gold"
          />
          <ellipse cx="100" cy="120" rx="25" ry="35" className="text-olive" />
          <ellipse cx="72" cy="105" rx="20" ry="32" className="text-olive" transform="rotate(-25 72 105)" />
          <ellipse cx="128" cy="105" rx="20" ry="32" className="text-olive" transform="rotate(25 128 105)" />
          <ellipse cx="60" cy="85" rx="15" ry="28" className="text-gold" transform="rotate(-40 60 85)" />
          <ellipse cx="140" cy="85" rx="15" ry="28" className="text-gold" transform="rotate(40 140 85)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-sans">
            VOICES
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal mt-6">
            Moments Remembered
          </h2>
        </motion.div>

        {/* Decorative gold line divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
          className="flex justify-center mb-16 md:mb-20"
        >
          <div
            className="h-px w-40 md:w-56 bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
          />
        </motion.div>

        {/* Mobile: Carousel — single card with auto-rotate */}
        {isMobile && (
          <div
            className="max-w-md mx-auto"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="group"
              >
                <TestimonialCard testimonial={testimonials[activeSlide]} />
              </motion.div>
            </AnimatePresence>

            {/* Dot indicators */}
            <div className="flex justify-center gap-2.5 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    index === activeSlide
                      ? 'bg-gold w-6'
                      : 'bg-ivory-light/60 hover:bg-gold/30'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Scroll progress indicator line */}
            <div className="carousel-progress-track mt-4">
              <div
                className="carousel-progress-fill"
                style={{ width: `${((activeSlide + 1) / testimonials.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Desktop: 2x2 grid */}
        {!isMobile && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto"
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.author}
                variants={cardVariants}
                className="group"
              >
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
