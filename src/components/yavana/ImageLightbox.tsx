'use client';

import { useEffect, useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxImage {
  src: string;
  alt: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  initialIndex: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function LotusWatermark() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="opacity-[0.05]"
    >
      {/* Center petal */}
      <ellipse cx="50" cy="30" rx="10" ry="24" fill="#C4A96A" transform="rotate(0 50 50)" />
      {/* Petals around center */}
      <ellipse cx="50" cy="30" rx="10" ry="24" fill="#C4A96A" transform="rotate(45 50 50)" />
      <ellipse cx="50" cy="30" rx="10" ry="24" fill="#C4A96A" transform="rotate(90 50 50)" />
      <ellipse cx="50" cy="30" rx="10" ry="24" fill="#C4A96A" transform="rotate(135 50 50)" />
      <ellipse cx="50" cy="30" rx="10" ry="24" fill="#C4A96A" transform="rotate(180 50 50)" />
      <ellipse cx="50" cy="30" rx="10" ry="24" fill="#C4A96A" transform="rotate(225 50 50)" />
      <ellipse cx="50" cy="30" rx="10" ry="24" fill="#C4A96A" transform="rotate(270 50 50)" />
      <ellipse cx="50" cy="30" rx="10" ry="24" fill="#C4A96A" transform="rotate(315 50 50)" />
      {/* Center circle */}
      <circle cx="50" cy="50" r="8" fill="#C4A96A" />
    </svg>
  );
}

export default function ImageLightbox({
  images,
  initialIndex,
  open,
  onOpenChange,
}: ImageLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  }, [images.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  }, [images.length]);

  const close = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  // Keyboard support
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          close();
          break;
        case 'ArrowLeft':
          goToPrev();
          break;
        case 'ArrowRight':
          goToNext();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, close, goToPrev, goToNext]);

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    // Only trigger if horizontal swipe is dominant (at least 2x vertical)
    if (Math.abs(deltaX) > Math.abs(deltaY) * 2 && Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        goToPrev();
      } else {
        goToNext();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  // Click overlay to close
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      close();
    }
  };

  if (images.length === 0) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={overlayRef}
          onClick={handleOverlayClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/90 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Close button */}
          <button
            onClick={close}
            className="absolute top-6 right-6 z-10 p-2 rounded-full transition-all duration-300 hover:bg-white/10 group"
            aria-label="Close lightbox"
          >
            <X
              size={28}
              className="text-gold transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(196,169,106,0.4)]"
            />
          </button>

          {/* Image counter */}
          <div className="absolute bottom-8 left-8 z-10">
            <span className="text-gold/80 text-sm font-sans tracking-[0.2em] font-light">
              {currentIndex + 1}
              <span className="text-gold/40 mx-1">/</span>
              {images.length}
            </span>
          </div>

          {/* Lotus watermark */}
          <div className="absolute bottom-6 right-8 z-10 pointer-events-none">
            <LotusWatermark />
          </div>

          {/* Left arrow (desktop only) */}
          {images.length > 1 && (
            <button
              onClick={goToPrev}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full transition-all duration-300 hover:bg-white/10 group hidden md:block"
              aria-label="Previous image"
            >
              <ChevronLeft
                size={32}
                className="text-gold transition-transform duration-300 group-hover:scale-110 group-hover:-translate-x-0.5 group-hover:drop-shadow-[0_0_8px_rgba(196,169,106,0.4)]"
              />
            </button>
          )}

          {/* Right arrow (desktop only) */}
          {images.length > 1 && (
            <button
              onClick={goToNext}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full transition-all duration-300 hover:bg-white/10 group hidden md:block"
              aria-label="Next image"
            >
              <ChevronRight
                size={32}
                className="text-gold transition-transform duration-300 group-hover:scale-110 group-hover:translate-x-0.5 group-hover:drop-shadow-[0_0_8px_rgba(196,169,106,0.4)]"
              />
            </button>
          )}

          {/* Image container with swipe support */}
          <div
            className="relative w-full h-full flex items-center justify-center px-16 md:px-24 py-16"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative max-w-[90vw] max-h-[85vh] w-auto h-auto"
              >
                {/* Gold border */}
                <div className="rounded-lg overflow-hidden border border-gold/30 shadow-[0_0_40px_rgba(196,169,106,0.08)]">
                  <Image
                    src={images[currentIndex]?.src || ''}
                    alt={images[currentIndex]?.alt || ''}
                    width={1200}
                    height={800}
                    className="object-contain max-w-[85vw] max-h-[80vh] w-auto h-auto"
                    sizes="90vw"
                    priority
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
