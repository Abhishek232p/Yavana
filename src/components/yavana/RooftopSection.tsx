'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function RooftopSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.1, 0.4], [60, 0]);
  const textScale = useTransform(scrollYProgress, [0.1, 0.4], [0.9, 1]);

  return (
    <section
      ref={ref}
      className="relative h-[80vh] md:h-[90vh] w-full overflow-hidden"
    >
      {/* Background with Parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <Image
          src="/images/rooftop-sunset.png"
          alt="Rooftop at Sunset"
          fill
          className="object-cover scale-110"
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/50" />
        {/* Warm cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/20 via-transparent to-transparent" />
      </motion.div>

      {/* Golden dust overlay */}
      <div className="warm-dust-container z-10">
        <div className="warm-dust-particle" style={{ left: '5%', bottom: '-5%', animationDuration: '16s', animationDelay: '0s' }} />
        <div className="warm-dust-particle" style={{ left: '20%', bottom: '-5%', animationDuration: '20s', animationDelay: '4s' }} />
        <div className="warm-dust-particle" style={{ left: '40%', bottom: '-5%', animationDuration: '18s', animationDelay: '8s' }} />
        <div className="warm-dust-particle" style={{ left: '60%', bottom: '-5%', animationDuration: '22s', animationDelay: '2s' }} />
        <div className="warm-dust-particle" style={{ left: '75%', bottom: '-5%', animationDuration: '17s', animationDelay: '6s' }} />
        <div className="warm-dust-particle" style={{ left: '90%', bottom: '-5%', animationDuration: '21s', animationDelay: '10s' }} />
      </div>

      {/* Content with dramatic entrance */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <motion.div
          style={{ opacity: textOpacity, y: textY, scale: textScale }}
          className="text-center max-w-3xl mx-auto px-4 sm:px-6"
        >
          <motion.span
            className="text-gold/80 text-xs tracking-[0.4em] uppercase font-sans block"
          >
            Rooftop Experience
          </motion.span>
          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white mt-8 mb-8"
            style={{ textShadow: '0 0 60px rgba(196,169,106,0.2), 0 2px 20px rgba(0,0,0,0.4)' }}
          >
            Above the Chaos
          </h2>
          <div className="w-12 h-px bg-gold/60 mx-auto mb-8" />
          <p className="text-white/70 text-lg md:text-xl font-sans font-light leading-relaxed max-w-xl mx-auto">
            Climb the stone stairs as the sun dips lower. The rooftop opens to
            a panorama of temple spires and ancient rooftops. Here, the evening
            breeze carries temple bells and the sky turns the color of turmeric
            and rose.
          </p>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ivory-light to-transparent" />
    </section>
  );
}
