'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Instagram } from 'lucide-react';

// Lotus icon SVG for watermark (5-petal consistent with site branding)
function LotusWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="50" cy="30" rx="12" ry="26" transform="rotate(0 50 50)" />
      <ellipse cx="50" cy="30" rx="12" ry="26" transform="rotate(72 50 50)" />
      <ellipse cx="50" cy="30" rx="12" ry="26" transform="rotate(144 50 50)" />
      <ellipse cx="50" cy="30" rx="12" ry="26" transform="rotate(216 50 50)" />
      <ellipse cx="50" cy="30" rx="12" ry="26" transform="rotate(288 50 50)" />
      <circle cx="50" cy="50" r="8" />
    </svg>
  );
}
import ImageLightbox from './ImageLightbox';

const moments = [
  {
    image: '/images/social-moments.png',
    label: 'Shared laughter at the corner table',
    span: 'col-span-2 row-span-2',
    height: 'h-80 sm:h-96',
  },
  {
    image: '/images/atmosphere-reading.png',
    label: 'Lost in pages, found in stillness',
    span: 'col-span-1 row-span-1',
    height: 'h-48 sm:h-56',
  },
  {
    image: '/images/atmosphere-candle.png',
    label: 'Evening whispers by candlelight',
    span: 'col-span-1 row-span-1',
    height: 'h-48 sm:h-56',
  },
  {
    image: '/images/menu-coffee.png',
    label: 'The first sip is always a ceremony',
    span: 'col-span-1 row-span-1',
    height: 'h-48 sm:h-56',
  },
  {
    image: '/images/rooftop-sunset.png',
    label: 'Golden hour on the rooftop',
    span: 'col-span-1 row-span-2',
    height: 'h-72 sm:h-80',
  },
  {
    image: '/images/menu-pastry.png',
    label: 'Handcrafted with intention',
    span: 'col-span-1 row-span-1',
    height: 'h-48 sm:h-56',
  },
];

export default function SocialSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Lightbox images derived from moments data
  const lightboxImages = moments.map((m) => ({ src: m.image, alt: m.label }));

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-40 bg-charcoal overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-20 md:mb-28"
        >
          <span className="text-gold/60 text-xs tracking-[0.4em] uppercase font-sans">
            @yavanapushkar
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-ivory mt-6">
            Moments at YAVANĀ
          </h2>
          <p className="text-ivory/40 text-lg font-sans font-light mt-6 max-w-lg mx-auto">
            Real moments, not staged. The beauty of being present.
          </p>
        </motion.div>

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {moments.map((moment, index) => (
            <motion.div
              key={moment.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.12 * index,
              }}
              className={`${moment.span} group relative ${moment.height} rounded-2xl overflow-hidden cursor-pointer polaroid-frame magnetic-hover`}
              onClick={() => openLightbox(index)}
            >
              <Image
                src={moment.image}
                alt={moment.label}
                fill
                className="object-cover transition-all duration-1000 group-hover:scale-110 vintage-hover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Lotus icon watermark — brand consistent */}
              <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-40 transition-opacity duration-500">
                <LotusWatermark className="w-5 h-5 text-white" />
              </div>
              {/* Hover overlay with warm gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col items-start justify-end p-6">
                <p className="text-white/90 text-sm font-sans font-light transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  {moment.label}
                </p>
                <span className="inline-flex items-center gap-1.5 text-gold/80 text-xs font-sans tracking-[0.15em] uppercase mt-3 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <Instagram size={10} />
                  View on Instagram
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Image Lightbox */}
        <ImageLightbox
          images={lightboxImages}
          initialIndex={lightboxIndex}
          open={lightboxOpen}
          onOpenChange={setLightboxOpen}
        />

        {/* Instagram link with gradient text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="text-center mt-16"
        >
          <a
            href="https://instagram.com/yavanapushkar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase font-sans hover:opacity-80 transition-opacity duration-500"
            style={{
              backgroundImage: 'linear-gradient(90deg, #C4A96A, #D4BC8A, #6B7B5E)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            <Instagram size={14} style={{ WebkitTextFillColor: '#C4A96A' }} />
            Follow the journey @yavanapushkar
          </a>
        </motion.div>
      </div>
    </section>
  );
}
