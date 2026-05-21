'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

const journeyBadges = [
  { emoji: '🔔', label: 'Temple Bells' },
  { emoji: '🌤️', label: 'Evening Light' },
  { emoji: '🏛️', label: 'Rooftop Skyline' },
  { emoji: '🚶', label: 'Walking Journey' },
];

export default function LocationSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      id="visit"
      className="relative py-32 md:py-40 bg-ivory-light texture-overlay overflow-hidden"
    >
      {/* Compass rose decorative element - slowly rotating */}
      <div className="absolute top-20 right-10 md:right-20 compass-rose z-[2]"
        style={{ animation: 'compass-rotate 120s linear infinite' }}
      >
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="55" stroke="#C4A96A" strokeWidth="0.5" />
          <circle cx="60" cy="60" r="40" stroke="#C4A96A" strokeWidth="0.3" />
          <line x1="60" y1="5" x2="60" y2="115" stroke="#C4A96A" strokeWidth="0.5" />
          <line x1="5" y1="60" x2="115" y2="60" stroke="#C4A96A" strokeWidth="0.5" />
          <line x1="21" y1="21" x2="99" y2="99" stroke="#C4A96A" strokeWidth="0.3" />
          <line x1="99" y1="21" x2="21" y2="99" stroke="#C4A96A" strokeWidth="0.3" />
          <polygon points="60,8 56,25 64,25" fill="#C4A96A" />
          <text x="60" y="3" textAnchor="middle" fill="#C4A96A" fontSize="7" fontFamily="serif">N</text>
          <text x="117" y="63" textAnchor="middle" fill="#C4A96A" fontSize="7" fontFamily="serif">E</text>
          <text x="60" y="118" textAnchor="middle" fill="#C4A96A" fontSize="7" fontFamily="serif">S</text>
          <text x="4" y="63" textAnchor="middle" fill="#C4A96A" fontSize="7" fontFamily="serif">W</text>
        </svg>
      </div>

      {/* Animated dotted path SVG */}
      <div className="absolute left-1/2 top-1/4 -translate-x-1/2 pointer-events-none z-[1] w-full max-w-2xl px-8">
        <svg width="100%" height="400" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-[0.08]">
          <path
            d="M100 50 C200 50 150 150 250 150 S350 250 300 300 S450 350 500 380"
            stroke="#C4A96A"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            style={{ animation: 'dash-flow 2s linear infinite' }}
            fill="none"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-20 md:mb-28"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-sans">
            Location
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal mt-6">
            Finding Yavanā
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            className="space-y-6"
          >
            <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden">
              <Image
                src="/images/pushkar-street.png"
                alt="Pushkar Street"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>
            <div className="relative h-48 sm:h-56 rounded-3xl overflow-hidden">
              <Image
                src="/images/location-evening.png"
                alt="Pushkar Evening"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
            className="space-y-10"
          >
            <p className="text-charcoal-light text-lg leading-relaxed font-sans font-light">
              Through the winding lanes of old Pushkar, past the flower sellers
              and the temple steps, past the sound of evening aarti rising from
              the ghats — there is a doorway. An arched doorway, weathered by
              time, marked only by a small lotus carved in stone above the
              entrance.
            </p>
            <p className="text-charcoal-light/60 text-base leading-relaxed font-sans font-light">
              You will know it by the silence. The moment you step through, the
              noise of the world falls away like a veil.
            </p>

            {/* Journey Tags with weather/time badges */}
            <div className="flex flex-wrap gap-3">
              {journeyBadges.map((badge) => (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs tracking-[0.2em] uppercase font-sans text-olive border border-gold/20 rounded-full animate-tag-pulse"
                >
                  <span className="text-sm">{badge.emoji}</span>
                  {badge.label}
                </span>
              ))}
            </div>

            {/* Location Details */}
            <div className="space-y-5 pt-6 border-t border-gold/15">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-charcoal text-sm font-sans">
                    Near Brahma Temple, Old Pushkar
                  </p>
                  <p className="text-charcoal-light/60 text-sm font-sans font-light mt-1">
                    Pushkar, Rajasthan 305022, India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-charcoal text-sm font-sans">
                    7:00 AM — 11:00 PM Daily
                  </p>
                  <p className="text-charcoal-light/60 text-sm font-sans font-light mt-1">
                    Rooftop opens at 5:00 PM for sunset
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-charcoal text-sm font-sans">
                    +91 98765 43210
                  </p>
                  <p className="text-charcoal-light/60 text-sm font-sans font-light mt-1">
                    Reservations recommended for sunset seating
                  </p>
                </div>
              </div>
            </div>

            {/* Directions note */}
            <div className="bg-ivory/80 rounded-2xl p-6 border border-gold/10">
              <p className="text-charcoal-light/70 text-sm font-sans font-light leading-relaxed">
                <span className="text-gold font-medium">Directions:</span> From
                the Brahma Temple, walk towards the lake for 2 minutes. Turn
                left at the blue door with marigolds. Yavanā is the arched
                doorway with the carved lotus — the one that feels like silence.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
