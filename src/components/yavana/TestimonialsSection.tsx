'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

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
      "Yavanā isn't a café. It's a portal. You walk in carrying the noise of the world, and you walk out carrying only yourself.",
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

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      id="testimonials"
      className="relative py-32 md:py-40 bg-ivory overflow-hidden"
    >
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

        {/* Testimonial Cards — 2x2 grid on desktop, 1 column on mobile */}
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
              <div className="glass-warm rounded-3xl p-8 sm:p-10 animate-candlelight transition-all duration-700 group-hover:shadow-[0_16px_60px_rgba(196,169,106,0.15)]">
                {/* Gold quote mark */}
                <span className="block text-gold text-4xl serif leading-none mb-4 select-none">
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
