'use client';

import Image from 'next/image';
import { motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useRef, useEffect } from 'react';

export default function StorySection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Mouse-following parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Image parallax: max 10px movement
  const imageX = useTransform(mouseX, [0, 1], [-10, 10]);
  const imageY = useTransform(mouseY, [0, 1], [-10, 10]);

  // Text counter-parallax: max 5px movement (opposite direction)
  const textX = useTransform(mouseX, [0, 1], [5, -5]);
  const textY = useTransform(mouseY, [0, 1], [5, -5]);

  const leftColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const leftCol = leftColRef.current;
    if (!leftCol) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = leftCol.getBoundingClientRect();
      // Normalize mouse position to 0-1 within the left column area
      const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      mouseX.set(x);
      mouseY.set(y);
    };

    const handleMouseLeave = () => {
      // Reset to center on mouse leave
      mouseX.set(0.5);
      mouseY.set(0.5);
    };

    leftCol.addEventListener('mousemove', handleMouseMove);
    leftCol.addEventListener('mouseleave', handleMouseLeave);

    // Initialize at center
    mouseX.set(0.5);
    mouseY.set(0.5);

    return () => {
      leftCol.removeEventListener('mousemove', handleMouseMove);
      leftCol.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  const paragraphs = [
    'Outside, Pushkar hums with its eternal rhythm — temple bells echoing through narrow lanes, the bustle of pilgrims and wanderers, the scent of marigolds and incense weaving through the warm air. It is beautiful chaos. Sacred chaos.',
    'Inside Yavanā, time moves differently. The stone walls hold centuries of quiet. Natural light filters through arched windows, painting the olive-textured walls in shifting gold. There is no rush here. No urgency. Just the gentle ceremony of coffee being poured, the turning of a page, the warmth of candlelight at dusk.',
    'This is spiritual minimalism. European aesthetics meeting the ancient soul of Rajasthan. A sanctuary for those who practice the art of slow living — who understand that silence is not emptiness, but presence.',
  ];

  return (
    <section
      ref={ref}
      id="story"
      className="relative py-32 md:py-40 bg-ivory-light texture-overlay overflow-hidden"
    >
      {/* Lotus watermark SVG behind text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[2]">
        <svg
          viewBox="0 0 200 200"
          className="w-[500px] h-[500px] opacity-[0.04]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Lotus petal shapes */}
          <ellipse cx="100" cy="60" rx="20" ry="45" transform="rotate(0 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="20" ry="45" transform="rotate(45 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="20" ry="45" transform="rotate(90 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="20" ry="45" transform="rotate(135 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="20" ry="45" transform="rotate(180 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="20" ry="45" transform="rotate(225 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="20" ry="45" transform="rotate(270 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="20" ry="45" transform="rotate(315 100 100)" fill="#C4A96A" />
          <circle cx="100" cy="100" r="15" fill="#C4A96A" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-20 md:mb-28"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-sans">
            The Story
          </span>
        </motion.div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-28 items-center relative" ref={leftColRef}>
          {/* Left - Doorway Image with warm light leak + parallax */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            style={{ x: imageX, y: imageY }}
            className="relative"
          >
            <div className="arch-shape overflow-hidden shadow-[0_30px_80px_rgba(44,44,44,0.2),0_10px_30px_rgba(44,44,44,0.1),0_0_40px_rgba(196,169,106,0.08)] rounded-lg relative">
              <Image
                src="/images/story-doorway.png"
                alt="Pushkar Doorway"
                width={864}
                height={1152}
                className="w-full h-auto object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Warm light leak overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, transparent 40%, rgba(196,169,106,0.15) 60%, rgba(212,168,75,0.08) 80%, transparent 100%)',
                  animation: 'light-leak 8s ease-in-out infinite',
                }}
              />
            </div>
            {/* Decorative arch overlay */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-gold/20 arch-shape" />
            <div className="absolute -top-4 -left-4 w-20 h-20 border border-gold/10 arch-shape" />
          </motion.div>

          {/* Decorative SVG divider between image and text - visible on desktop */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <svg width="60" height="200" viewBox="0 0 60 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-[0.15]">
              {/* Curved line with lotus at center */}
              <path
                d="M30 0 C30 60 10 80 30 100 C50 120 30 140 30 200"
                stroke="#C4A96A"
                strokeWidth="1"
                fill="none"
                strokeDasharray="4 4"
              />
              {/* Lotus at center */}
              <ellipse cx="30" cy="90" rx="4" ry="12" transform="rotate(0 30 100)" fill="#C4A96A" opacity="0.5" />
              <ellipse cx="30" cy="90" rx="4" ry="12" transform="rotate(72 30 100)" fill="#C4A96A" opacity="0.5" />
              <ellipse cx="30" cy="90" rx="4" ry="12" transform="rotate(144 30 100)" fill="#C4A96A" opacity="0.5" />
              <ellipse cx="30" cy="90" rx="4" ry="12" transform="rotate(216 30 100)" fill="#C4A96A" opacity="0.5" />
              <ellipse cx="30" cy="90" rx="4" ry="12" transform="rotate(288 30 100)" fill="#C4A96A" opacity="0.5" />
              <circle cx="30" cy="100" r="3" fill="#C4A96A" opacity="0.4" />
            </svg>
          </div>

          {/* Right - Text with counter-parallax */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
            style={{ x: textX, y: textY }}
            className="space-y-8"
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-charcoal pb-4">
              Built for the people who needed silence.
            </h2>
            <div className="w-16 h-px bg-gold" />
            {paragraphs.map((text, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.6 + index * 0.2 }}
                className={`text-charcoal-light text-lg leading-relaxed font-sans font-light ${
                  index === 0 ? 'drop-cap' : ''
                }`}
                style={{ textIndent: index > 0 ? '1.5em' : undefined }}
              >
                {text}
              </motion.p>
            ))}
            <div className="flex items-center gap-3 pt-4">
              <span className="text-gold/60 text-xs tracking-[0.3em] uppercase font-sans">
                Pushkar
              </span>
              <span className="w-1 h-1 rounded-full bg-gold/40" />
              {/* Lotus icon before "Since 2023" - now more prominent */}
              <span className="flex items-center gap-2 px-4 py-2 bg-ivory/60 border border-gold/10 rounded-full">
                <svg width="10" height="10" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-60">
                  <ellipse cx="100" cy="60" rx="15" ry="35" transform="rotate(0 100 100)" fill="#C4A96A" />
                  <ellipse cx="100" cy="60" rx="15" ry="35" transform="rotate(72 100 100)" fill="#C4A96A" />
                  <ellipse cx="100" cy="60" rx="15" ry="35" transform="rotate(144 100 100)" fill="#C4A96A" />
                  <ellipse cx="100" cy="60" rx="15" ry="35" transform="rotate(216 100 100)" fill="#C4A96A" />
                  <ellipse cx="100" cy="60" rx="15" ry="35" transform="rotate(288 100 100)" fill="#C4A96A" />
                  <circle cx="100" cy="100" r="10" fill="#C4A96A" />
                </svg>
                <span className="text-gold/80 text-xs tracking-[0.3em] uppercase font-sans font-medium">
                  Since 2023
                </span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
