'use client';

import Image from 'next/image';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef, useState, useMemo, useEffect } from 'react';

type Category = 'drink' | 'plate' | 'bowl' | 'pastry';
type FilterTab = 'all' | Category;

const menuItems = [
  {
    name: 'Lotus Bloom Latte',
    description: 'Saffron-infused espresso with rose petal foam and a cardamom whisper.',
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
    description: 'Stone-ground Uji matcha, whisked tableside with an oat milk cloud.',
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
    description: 'Seven-spice blend slow-steeped in a copper pot, served with jaggery.',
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

const filterTabs: { label: string; value: FilterTab }[] = [
  { label: 'All', value: 'all' },
  { label: 'Drinks', value: 'drink' },
  { label: 'Food', value: 'plate' },
  { label: 'Bowls', value: 'bowl' },
  { label: 'Pastry', value: 'pastry' },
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

function MenuCard({ item, index }: { item: typeof menuItems[number]; index: number }) {
  const isDrink = item.category === 'drink';
  return (
    <motion.div
      layout
      key={item.name}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3 } }}
      transition={{
        duration: 0.6,
        ease: 'easeOut',
        delay: 0.08 * index,
      }}
      className="group cursor-pointer card-tilt"
    >
      <div className="relative overflow-hidden rounded-2xl bg-ivory shadow-[0_4px_30px_rgba(44,44,44,0.06)] transition-all duration-700 group-hover:shadow-[0_12px_50px_rgba(44,44,44,0.12)] group-hover:-translate-y-1 warm-shadow">
        <div className="relative h-52 sm:h-64 lg:h-72 overflow-hidden">
          <Image src={item.image} alt={item.name} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
          <div className="gold-shimmer-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-700" />
          {isDrink && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="relative w-8 h-12">
                <div className="absolute bottom-0 left-1 w-2 h-2 rounded-full bg-white/30" style={{ animation: 'steam-wisp 2.5s ease-out infinite', animationDelay: '0s' }} />
                <div className="absolute bottom-0 left-4 w-2 h-2 rounded-full bg-white/20" style={{ animation: 'steam-wisp-2 3s ease-out infinite', animationDelay: '0.5s' }} />
                <div className="absolute bottom-0 left-7 w-1.5 h-1.5 rounded-full bg-white/25" style={{ animation: 'steam-wisp 2.8s ease-out infinite', animationDelay: '1s' }} />
              </div>
            </div>
          )}
        </div>
        <div className="p-5 sm:p-6 sm:p-8">
          <div className="relative h-px mb-4 bg-gold/20 overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-8 bg-gold transition-all duration-700 group-hover:w-full" />
          </div>
          <div className="flex items-start justify-between gap-2 sm:gap-4">
            <div className="flex items-start gap-2 min-w-0">
              <CategoryIcon category={item.category} />
              <h3 className="font-serif text-lg sm:text-2xl font-light text-charcoal truncate">{item.name}</h3>
            </div>
            <span className="font-serif text-base sm:text-lg text-gold-dark whitespace-nowrap mt-1 px-2 py-0.5 rounded-full transition-all duration-500 group-hover:bg-gold/10 flex-shrink-0">{item.price}</span>
          </div>
          <p className="text-charcoal-light/70 text-sm font-sans font-light leading-relaxed mt-3">{item.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Skeleton card component for loading state
function MenuSkeletonCard() {
  return (
    <div className="rounded-2xl bg-ivory shadow-[0_4px_30px_rgba(44,44,44,0.06)] overflow-hidden">
      {/* Image placeholder */}
      <div className="h-52 sm:h-64 lg:h-72 bg-ivory-light relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, rgba(245,240,232,0.4) 0%, rgba(250,247,240,0.7) 40%, rgba(245,240,232,0.4) 80%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer-warm 1.8s ease-in-out infinite',
          }}
        />
      </div>
      {/* Content placeholder */}
      <div className="p-5 sm:p-6 sm:p-8">
        <div className="h-px mb-4 bg-gold/10" />
        <div className="flex items-center justify-between">
          <div
            className="h-5 w-32 rounded"
            style={{
              background: 'linear-gradient(90deg, rgba(245,240,232,0.5) 0%, rgba(250,247,240,0.8) 40%, rgba(245,240,232,0.5) 80%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer-warm 1.8s ease-in-out infinite',
              animationDelay: '0.1s',
            }}
          />
          <div
            className="h-4 w-14 rounded-full"
            style={{
              background: 'linear-gradient(90deg, rgba(196,169,106,0.1) 0%, rgba(196,169,106,0.2) 40%, rgba(196,169,106,0.1) 80%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer-warm 1.8s ease-in-out infinite',
              animationDelay: '0.2s',
            }}
          />
        </div>
        <div
          className="h-3 w-full mt-3 rounded"
          style={{
            background: 'linear-gradient(90deg, rgba(245,240,232,0.4) 0%, rgba(250,247,240,0.7) 40%, rgba(245,240,232,0.4) 80%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer-warm 1.8s ease-in-out infinite',
            animationDelay: '0.3s',
          }}
        />
        <div
          className="h-3 w-3/4 mt-2 rounded"
          style={{
            background: 'linear-gradient(90deg, rgba(245,240,232,0.4) 0%, rgba(250,247,240,0.7) 40%, rgba(245,240,232,0.4) 80%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer-warm 1.8s ease-in-out infinite',
            animationDelay: '0.4s',
          }}
        />
      </div>
    </div>
  );
}

export default function MenuSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [isLoading, setIsLoading] = useState(true);

  // Simulated loading state on first render
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return menuItems;
    return menuItems.filter(item => item.category === activeFilter);
  }, [activeFilter]);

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
          className="text-center mb-12 md:mb-16"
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

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="flex justify-center mb-16 md:mb-20"
        >
          <div className="relative flex flex-wrap justify-center gap-3 pb-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value)}
                className={`tab-underline-animated font-sans text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded-full transition-all duration-500 ${
                  activeFilter === tab.value
                    ? 'bg-olive text-ivory-light tab-active'
                    : 'bg-transparent text-charcoal-light/50 border border-gold/20 hover:border-gold/40 hover:text-olive'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Menu Grid — Loading skeletons or filtered items */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {[0, 1, 2].map((i) => (
              <MenuSkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
            >
              {filteredItems.map((item, index) => (
                <MenuCard key={item.name} item={item} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {/* View Full Menu Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 1 }}
          className="text-center mt-20"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-3 font-serif text-lg text-olive tracking-wide hover:text-gold-dark transition-colors duration-500 btn-press"
            onClick={(e) => e.preventDefault()}
          >
            <span className="relative">
              View Full Menu
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-700 group-hover:w-full" />
            </span>
            <svg
              className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
