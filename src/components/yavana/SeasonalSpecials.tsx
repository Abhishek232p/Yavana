'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const seasonalItems = [
  {
    name: 'Rose Petal Chai',
    description: 'Kashmiri rose petals steeped with saffron threads and warm spices. A limited spring offering.',
    price: '₹350',
    icon: (
      <svg width="32" height="32" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Rose SVG - layered petals */}
        <ellipse cx="32" cy="22" rx="8" ry="16" fill="#C4A96A" opacity="0.3" transform="rotate(0 32 32)" />
        <ellipse cx="32" cy="22" rx="8" ry="16" fill="#C4A96A" opacity="0.4" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="22" rx="8" ry="16" fill="#C4A96A" opacity="0.3" transform="rotate(120 32 32)" />
        <ellipse cx="32" cy="22" rx="8" ry="16" fill="#C4A96A" opacity="0.4" transform="rotate(180 32 32)" />
        <ellipse cx="32" cy="22" rx="8" ry="16" fill="#C4A96A" opacity="0.3" transform="rotate(240 32 32)" />
        <ellipse cx="32" cy="22" rx="8" ry="16" fill="#C4A96A" opacity="0.4" transform="rotate(300 32 32)" />
        {/* Inner petals */}
        <ellipse cx="32" cy="26" rx="5" ry="10" fill="#C4A96A" opacity="0.5" transform="rotate(30 32 32)" />
        <ellipse cx="32" cy="26" rx="5" ry="10" fill="#C4A96A" opacity="0.5" transform="rotate(90 32 32)" />
        <ellipse cx="32" cy="26" rx="5" ry="10" fill="#C4A96A" opacity="0.5" transform="rotate(150 32 32)" />
        <ellipse cx="32" cy="26" rx="5" ry="10" fill="#C4A96A" opacity="0.5" transform="rotate(210 32 32)" />
        <ellipse cx="32" cy="26" rx="5" ry="10" fill="#C4A96A" opacity="0.5" transform="rotate(270 32 32)" />
        <ellipse cx="32" cy="26" rx="5" ry="10" fill="#C4A96A" opacity="0.5" transform="rotate(330 32 32)" />
        {/* Center */}
        <circle cx="32" cy="32" r="4" fill="#C4A96A" opacity="0.7" />
      </svg>
    ),
  },
  {
    name: 'Mango Lassi Tres Leches',
    description: 'Alphonso mango meets our signature tres leches, topped with pistachio crumble.',
    price: '₹420',
    icon: (
      <svg width="32" height="32" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Mango SVG - rounded fruit shape */}
        <ellipse cx="30" cy="30" rx="16" ry="20" fill="#C4A96A" opacity="0.3" transform="rotate(-15 30 30)" />
        <ellipse cx="30" cy="30" rx="14" ry="18" fill="#C4A96A" opacity="0.4" transform="rotate(-15 30 30)" />
        {/* Highlight */}
        <ellipse cx="26" cy="24" rx="6" ry="8" fill="#C4A96A" opacity="0.15" transform="rotate(-15 26 24)" />
        {/* Stem */}
        <path d="M30 12 C30 8 34 6 36 8" stroke="#C4A96A" strokeWidth="1.5" opacity="0.5" fill="none" strokeLinecap="round" />
        {/* Leaf */}
        <ellipse cx="38" cy="10" rx="5" ry="3" fill="#C4A96A" opacity="0.3" transform="rotate(30 38 10)" />
      </svg>
    ),
  },
  {
    name: 'Evening Jasmine Tea',
    description: 'Hand-picked Pushkar jasmine, brewed in a clay pot with honey and lemon balm.',
    price: '₹280',
    icon: (
      <svg width="32" height="32" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Flower SVG - 5-petal jasmine */}
        <ellipse cx="32" cy="20" rx="6" ry="14" fill="#C4A96A" opacity="0.3" transform="rotate(0 32 32)" />
        <ellipse cx="32" cy="20" rx="6" ry="14" fill="#C4A96A" opacity="0.35" transform="rotate(72 32 32)" />
        <ellipse cx="32" cy="20" rx="6" ry="14" fill="#C4A96A" opacity="0.3" transform="rotate(144 32 32)" />
        <ellipse cx="32" cy="20" rx="6" ry="14" fill="#C4A96A" opacity="0.35" transform="rotate(216 32 32)" />
        <ellipse cx="32" cy="20" rx="6" ry="14" fill="#C4A96A" opacity="0.3" transform="rotate(288 32 32)" />
        {/* Center */}
        <circle cx="32" cy="32" r="4" fill="#C4A96A" opacity="0.6" />
      </svg>
    ),
  },
];

export default function SeasonalSpecials() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      id="seasonal"
      className="relative py-28 md:py-36 bg-ivory overflow-hidden"
    >
      {/* Subtle warm gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, rgba(196,169,106,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-sans">
            This Season
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal mt-6">
            What&apos;s Blooming
          </h2>
          <div className="mt-6 mx-auto w-16 h-px bg-gold/40" />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {seasonalItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: 'easeOut',
                delay: 0.15 * index,
              }}
              className="group"
            >
              <div className="glass-warm rounded-2xl p-8 sm:p-10 text-center transition-all duration-700 group-hover:shadow-[0_12px_50px_rgba(196,169,106,0.12)] gold-border-glow relative overflow-hidden">
                {/* Icon */}
                <div className="flex justify-center mb-6 transition-transform duration-700 group-hover:scale-110">
                  {item.icon}
                </div>

                {/* Name */}
                <h3 className="font-serif text-xl md:text-2xl font-light text-charcoal mb-3">
                  {item.name}
                </h3>

                {/* Price */}
                <span className="inline-block font-serif text-lg text-gold-dark mb-4 px-3 py-1 rounded-full bg-gold/5">
                  {item.price}
                </span>

                {/* Description */}
                <p className="text-charcoal-light/70 text-sm font-sans font-light leading-relaxed">
                  {item.description}
                </p>

                {/* Decorative line */}
                <div className="mt-6 mx-auto w-8 h-px bg-gold/30 transition-all duration-700 group-hover:w-16" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
