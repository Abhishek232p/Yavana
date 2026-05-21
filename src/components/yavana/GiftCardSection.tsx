'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import PrivateEventModal from '@/components/yavana/PrivateEventModal';

export default function GiftCardSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [privateEventOpen, setPrivateEventOpen] = useState(false);

  return (
    <section
      ref={ref}
      id="gifts"
      className="relative py-32 md:py-40 bg-charcoal overflow-hidden"
    >
      {/* Subtle animated gradient overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'linear-gradient(135deg, rgba(196,169,106,0.03) 0%, transparent 40%, rgba(107,123,94,0.04) 70%, transparent 100%)',
            animation: 'warm-gradient-drift 25s ease infinite',
            backgroundSize: '200% 200%',
          }}
        />
      </div>

      {/* Floating gold particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {isInView && Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${1.5 + Math.random() * 2}px`,
              height: `${1.5 + Math.random() * 2}px`,
              background: `rgba(196, 169, 106, ${0.15 + Math.random() * 0.25})`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particle-float ${6 + Math.random() * 6}s ease-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-gold/60 text-xs tracking-[0.4em] uppercase font-sans">
            GIFTS &amp; GATHERINGS
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-ivory mt-6">
            Share the Stillness
          </h2>
          <p className="text-ivory/50 font-sans font-light text-lg md:text-xl mt-6 max-w-lg mx-auto">
            For those who understand that presence is the greatest present.
          </p>
        </motion.div>

        {/* Two Cards Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Card 1: The Gift of Stillness */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="card-tilt"
          >
            <div className="relative arch-shape overflow-hidden glass-warm gold-border-glow p-8 md:p-10">
              {/* Arch top decoration */}
              <div className="absolute top-0 left-0 right-0 h-24 arch-shape bg-gradient-to-b from-gold/[0.06] to-transparent pointer-events-none" />

              {/* Shimmer effect */}
              <div className="absolute inset-0 animate-gift-shimmer pointer-events-none" />

              {/* Gift card icon */}
              <div className="relative z-10 mb-6">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gold/70">
                  {/* Gift box */}
                  <rect x="8" y="22" width="32" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <rect x="8" y="22" width="32" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  {/* Vertical ribbon */}
                  <line x1="24" y1="22" x2="24" y2="42" stroke="currentColor" strokeWidth="1.5" />
                  {/* Horizontal ribbon */}
                  <line x1="8" y1="25" x2="40" y2="25" stroke="currentColor" strokeWidth="1.5" />
                  {/* Bow */}
                  <path d="M24 22C24 22 20 14 16 14C13 14 13 18 16 18C20 18 24 22 24 22" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <path d="M24 22C24 22 28 14 32 14C35 14 35 18 32 18C28 18 24 22 24 22" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  {/* Bow center */}
                  <circle cx="24" cy="20" r="1.5" fill="currentColor" opacity="0.6" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="relative z-10 font-serif text-2xl text-charcoal mb-4">
                The Gift of Stillness
              </h3>

              {/* Description */}
              <p className="relative z-10 text-charcoal-light/70 font-sans text-sm font-light leading-relaxed mb-6">
                A beautifully presented gift card for someone who needs a sanctuary. Available in any amount, delivered in our signature lotus-embossed envelope.
              </p>

              {/* Sub-items with gold dot bullets */}
              <div className="relative z-10 space-y-3 mb-8">
                <div className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-gold/60 rounded-full mt-1.5 flex-shrink-0" />
                  <span className="text-charcoal-light/70 font-sans text-sm font-light">Digital &amp; physical gift cards available</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-gold/60 rounded-full mt-1.5 flex-shrink-0" />
                  <span className="text-charcoal-light/70 font-sans text-sm font-light">Custom message on a hand-written card</span>
                </div>
              </div>

              {/* CTA Button */}
              <button className="relative z-10 btn-press bg-olive hover:bg-olive-dark text-ivory-light font-serif tracking-[0.15em] uppercase text-sm px-8 py-4 transition-all duration-500 hover:shadow-[0_6px_30px_rgba(107,123,94,0.3)]">
                Purchase Gift Card
              </button>
            </div>
          </motion.div>

          {/* Card 2: Private Gatherings */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.4 }}
            className="card-tilt"
          >
            <div className="relative arch-shape overflow-hidden glass-warm gold-border-glow p-8 md:p-10">
              {/* Arch top decoration */}
              <div className="absolute top-0 left-0 right-0 h-24 arch-shape bg-gradient-to-b from-gold/[0.06] to-transparent pointer-events-none" />

              {/* Shimmer effect */}
              <div className="absolute inset-0 animate-gift-shimmer pointer-events-none" style={{ animationDelay: '1.5s' }} />

              {/* Candle/lantern icon */}
              <div className="relative z-10 mb-6">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gold/70">
                  {/* Lantern body */}
                  <rect x="14" y="18" width="20" height="24" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  {/* Top cap */}
                  <path d="M16 18L24 12L32 18" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  {/* Bottom */}
                  <line x1="14" y1="42" x2="34" y2="42" stroke="currentColor" strokeWidth="1.5" />
                  {/* Handle */}
                  <path d="M20 12C20 12 20 8 24 8C28 8 28 12 28 12" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  {/* Flame */}
                  <path d="M24 28C24 28 21 24 21 22C21 20.5 22.5 19 24 19C25.5 19 27 20.5 27 22C27 24 24 28 24 28Z" fill="currentColor" opacity="0.4" />
                  <path d="M24 27C24 27 22.5 24.5 22.5 23C22.5 22 23.2 21 24 21C24.8 21 25.5 22 25.5 23C25.5 24.5 24 27 24 27Z" fill="currentColor" opacity="0.6" />
                  {/* Light rays */}
                  <line x1="12" y1="22" x2="10" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                  <line x1="12" y1="28" x2="10" y2="28" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                  <line x1="12" y1="34" x2="10" y2="34" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                  <line x1="36" y1="22" x2="38" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                  <line x1="36" y1="28" x2="38" y2="28" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                  <line x1="36" y1="34" x2="38" y2="34" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="relative z-10 font-serif text-2xl text-charcoal mb-4">
                Private Gatherings
              </h3>

              {/* Description */}
              <p className="relative z-10 text-charcoal-light/70 font-sans text-sm font-light leading-relaxed mb-6">
                Transform our arched hall or rooftop terrace into your private sanctuary. Intimate celebrations, creative workshops, or corporate retreats — we curate every detail.
              </p>

              {/* Sub-items with gold dot bullets */}
              <div className="relative z-10 space-y-3 mb-8">
                <div className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-gold/60 rounded-full mt-1.5 flex-shrink-0" />
                  <span className="text-charcoal-light/70 font-sans text-sm font-light">Up to 30 guests in the arched hall</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-gold/60 rounded-full mt-1.5 flex-shrink-0" />
                  <span className="text-charcoal-light/70 font-sans text-sm font-light">Bespoke menu &amp; ambient curation</span>
                </div>
              </div>

              {/* CTA Button - transparent with gold border */}
              <button
                onClick={() => setPrivateEventOpen(true)}
                className="relative z-10 btn-press bg-transparent border border-gold/50 text-charcoal font-serif tracking-[0.15em] uppercase text-sm px-8 py-4 transition-all duration-500 hover:bg-gold/10 hover:border-gold/80"
              >
                Enquire Now
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Private Event Inquiry Modal */}
      <PrivateEventModal
        open={privateEventOpen}
        onOpenChange={setPrivateEventOpen}
      />
    </section>
  );
}
