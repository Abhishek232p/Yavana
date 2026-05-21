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
  },
  {
    name: 'Artisan Brunch Plate',
    description: 'Seasonal produce, house-made ricotta, heritage grains, edible flowers.',
    image: '/images/menu-brunch.png',
    price: '₹580',
  },
  {
    name: 'Ceremonial Matcha',
    description: 'Stone-ground Uji matcha, whisked tableside with oat milk cloud.',
    image: '/images/menu-matcha.png',
    price: '₹380',
  },
  {
    name: 'Herbed Pastry Collection',
    description: 'Rosemary butter croissant, thyme danish, lavender éclair.',
    image: '/images/menu-pastry.png',
    price: '₹290',
  },
  {
    name: 'Masala Chai Ritual',
    description: 'Seven-spice blend slow-steeped in copper pot, served with jaggery.',
    image: '/images/menu-chai.png',
    price: '₹220',
  },
  {
    name: 'Sacred Bowl',
    description: 'Açaí base with turmeric granola, pomegranate, coconut cream.',
    image: '/images/menu-bowl.png',
    price: '₹450',
  },
  {
    name: 'Garden Sandwich',
    description: 'Grilled sourdough, heirloom tomato, basil pesto, aged cheddar.',
    image: '/images/menu-sandwich.png',
    price: '₹380',
  },
];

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
                delay: 0.1 * index,
              }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl bg-ivory shadow-[0_4px_30px_rgba(44,44,44,0.06)] transition-all duration-700 group-hover:shadow-[0_12px_50px_rgba(44,44,44,0.12)] group-hover:-translate-y-1">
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
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  {/* Gold accent line with animation */}
                  <div className="relative h-px mb-4 bg-gold/20 overflow-hidden">
                    <div className="absolute left-0 top-0 h-full w-8 bg-gold transition-all duration-700 group-hover:w-full" />
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-2xl font-light text-charcoal">
                      {item.name}
                    </h3>
                    <span className="font-serif text-lg text-gold-dark whitespace-nowrap mt-1">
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
