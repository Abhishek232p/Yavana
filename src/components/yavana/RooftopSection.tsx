'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function RooftopSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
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

      {/* Moving clouds / mist effect */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div
          className="absolute bottom-0 left-0 right-0 h-1/3"
          style={{
            background: 'linear-gradient(to top, rgba(44,44,44,0.15) 0%, transparent 100%)',
            animation: 'cloud-drift 25s ease-in-out infinite',
          }}
        />
        <div
          className="absolute top-1/4 left-0 right-0 h-1/4"
          style={{
            background: 'linear-gradient(to bottom, rgba(196,169,106,0.04) 0%, transparent 100%)',
            animation: 'cloud-drift-slow 30s ease-in-out infinite',
          }}
        />
      </div>

      {/* Star / twinkle effect in dark sky area */}
      <div className="absolute top-0 left-0 right-0 h-1/3 pointer-events-none z-10">
        {[
          { left: '8%', top: '12%', delay: '0s', duration: '3s', size: '2px' },
          { left: '15%', top: '25%', delay: '1.2s', duration: '2.5s', size: '1.5px' },
          { left: '25%', top: '8%', delay: '0.8s', duration: '4s', size: '2px' },
          { left: '38%', top: '18%', delay: '2s', duration: '3.5s', size: '1px' },
          { left: '52%', top: '10%', delay: '0.5s', duration: '3s', size: '2px' },
          { left: '60%', top: '22%', delay: '1.5s', duration: '2.8s', size: '1.5px' },
          { left: '72%', top: '6%', delay: '0.3s', duration: '4s', size: '2px' },
          { left: '80%', top: '15%', delay: '1.8s', duration: '3.2s', size: '1px' },
          { left: '88%', top: '20%', delay: '2.5s', duration: '2.5s', size: '1.5px' },
          { left: '45%', top: '5%', delay: '0.7s', duration: '3.8s', size: '2px' },
          { left: '33%', top: '28%', delay: '1s', duration: '3s', size: '1px' },
          { left: '68%', top: '30%', delay: '2.2s', duration: '2.8s', size: '1.5px' },
        ].map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gold/60"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animation: `twinkle ${star.duration} ease-in-out infinite`,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Golden dust overlay */}
      <div className="warm-dust-container z-10">
        <div className="warm-dust-particle" style={{ left: '5%', bottom: '-5%', animationDuration: '16s', animationDelay: '0s' }} />
        <div className="warm-dust-particle" style={{ left: '20%', bottom: '-5%', animationDuration: '20s', animationDelay: '4s' }} />
        <div className="warm-dust-particle" style={{ left: '40%', bottom: '-5%', animationDuration: '18s', animationDelay: '8s' }} />
        <div className="warm-dust-particle" style={{ left: '60%', bottom: '-5%', animationDuration: '22s', animationDelay: '2s' }} />
        <div className="warm-dust-particle" style={{ left: '75%', bottom: '-5%', animationDuration: '17s', animationDelay: '6s' }} />
        <div className="warm-dust-particle" style={{ left: '90%', bottom: '-5%', animationDuration: '21s', animationDelay: '10s' }} />
      </div>

      {/* Content with dramatic clip-path reveal */}
      <div className="relative z-20 h-full flex items-center justify-center">
        <motion.div
          style={{ opacity: textOpacity, y: textY, scale: textScale }}
          className="text-center max-w-3xl mx-auto px-4 sm:px-6"
        >
          <motion.span
            className="text-gold/80 text-xs tracking-[0.4em] uppercase font-sans block"
          >
            Rooftop Experience
          </motion.span>
          <motion.h2
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white mt-8 mb-8"
            style={{ textShadow: '0 0 60px rgba(196,169,106,0.2), 0 2px 20px rgba(0,0,0,0.4)' }}
          >
            <motion.span
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={isInView ? { clipPath: 'inset(0% 0 0 0)' } : {}}
              transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
              className="inline-block"
            >
              Above the Chaos
            </motion.span>
          </motion.h2>
          <div className="w-12 h-px bg-gold/60 mx-auto mb-8" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.8 }}
            className="text-white/70 text-lg md:text-xl font-sans font-light leading-relaxed max-w-xl mx-auto"
          >
            Climb the stone stairs as the sun dips lower. The rooftop opens to
            a panorama of temple spires and ancient rooftops. Here, the evening
            breeze carries temple bells and the sky turns the color of turmeric
            and rose.
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ivory-light to-transparent" />
    </section>
  );
}
