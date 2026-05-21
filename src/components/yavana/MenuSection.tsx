'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const menuItems = [
  {
    name: 'Lotus Bloom Latte',
    description: 'Saffron-infused espresso with rose petal foam and cardamom whisper.',
    image: '/images/menu-coffee.png',
    price: '₹320',
    category: 'drink' as const,
  },
  {
    name: 'Artisan Brunch Plate',
    description: 'Seasonal produce, house-made ricotta, heritage grains, edible flowers.',
    image: '/images/menu-brunch.png',
    price: '₹580',
    category: 'plate' as const,
  },
  {
    name: 'Ceremonial Matcha',
    description: 'Stone-ground Uji matcha, whisked tableside with oat milk cloud.',
    image: '/images/menu-matcha.png',
    price: '₹380',
    category: 'drink' as const,
  },
  {
    name: 'Herbed Pastry Collection',
    description: 'Rosemary butter croissant, thyme danish, lavender éclair.',
    image: '/images/menu-pastry.png',
    price: '₹290',
    category: 'pastry' as const,
  },
  {
    name: 'Masala Chai Ritual',
    description: 'Seven-spice blend slow-steeped in copper pot, served with jaggery.',
    image: '/images/menu-chai.png',
    price: '₹220',
    category: 'drink' as const,
  },
  {
    name: 'Sacred Bowl',
    description: 'Açaí base with turmeric granola, pomegranate, coconut cream.',
    image: '/images/menu-bowl.png',
    price: '₹450',
    category: 'bowl' as const,
  },
  {
    name: 'Garden Sandwich',
    description: 'Grilled sourdough, heirloom tomato, basil pesto, aged cheddar.',
    image: '/images/menu-sandwich.png',
    price: '₹380',
    category: 'plate' as const,
  },
];

// Simple SVG icons for categories
function CategoryIcon({ category }: { category: string }) {
  switch (category) {
    case 'drink':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-gold/50 flex-shrink-0 mt-0.5">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="2" x2="6" y2="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="14" y1="2" x2="14" y2="4" />
        </svg>
      );
    case 'bowl':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-olive/50 flex-shrink-0 mt-0.5">
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10" />
          <path d="M17 2.5c-1 1-2 2.5-2 4.5s1.5 3.5 2.5 4.5" />
          <path d="M7 5c1.5 1 3 3 3 5s-1.5 3-2 4" />
        </svg>
      );
    case 'pastry':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-warm-brown/50 flex-shrink-0 mt-0.5">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="M9.5 12h5" />
          <path d="M12 9.5v5" />
        </svg>
      );
    default: // plate
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-gold/50 flex-shrink-0 mt-0.5">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
  }
}

export default function MenuSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      id="menu"
      className="relative py-32 md:py-40 bg-ivory-light texture-overlay overflow-hidden"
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
            Signature Menu
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal mt-6">
            Crafted with Intention
          </h2>
          <p className="text-charcoal-light/60 text-lg font-sans font-light mt-6 max-w-lg mx-auto">
            Each offering is a ceremony — ingredients sourced with care, presented with reverence.
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: 'easeOut',
                delay: 0.12 * index,
              }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl bg-ivory shadow-[0_4px_30px_rgba(44,44,44,0.06)] transition-all duration-700 group-hover:shadow-[0_12px_50px_rgba(44,44,44,0.12)] group-hover:-translate-y-1 warm-shadow">
                {/* Image */}
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Gold shimmer effect on hover */}
                  <div className="gold-shimmer-overlay" />
                  {/* Subtle warm overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-700" />

                  {/* Steam animation (only on drinks, only on hover) */}
                  {item.category === 'drink' && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="relative w-8 h-12">
                        <div className="absolute bottom-0 left-1 w-2 h-2 rounded-full bg-white/30" style={{ animation: 'steam-wisp 2.5s ease-out infinite', animationDelay: '0s' }} />
                        <div className="absolute bottom-0 left-4 w-2 h-2 rounded-full bg-white/20" style={{ animation: 'steam-wisp-2 3s ease-out infinite', animationDelay: '0.5s' }} />
                        <div className="absolute bottom-0 left-7 w-1.5 h-1.5 rounded-full bg-white/25" style={{ animation: 'steam-wisp 2.8s ease-out infinite', animationDelay: '1s' }} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  {/* Gold accent line with animation */}
                  <div className="relative h-px mb-4 bg-gold/20 overflow-hidden">
                    <div className="absolute left-0 top-0 h-full w-8 bg-gold transition-all duration-700 group-hover:w-full" />
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-2">
                      <CategoryIcon category={item.category} />
                      <h3 className="font-serif text-2xl font-light text-charcoal">
                        {item.name}
                      </h3>
                    </div>
                    <span className="font-serif text-lg text-gold-dark whitespace-nowrap mt-1 px-2 py-0.5 rounded-full transition-all duration-500 group-hover:bg-gold/10">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-charcoal-light/70 text-sm font-sans font-light leading-relaxed mt-3">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
