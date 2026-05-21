'use client';

import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AmbientPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 group">
      <motion.button
        onClick={togglePlay}
        className="relative w-12 h-12 rounded-full glass-warm shadow-[0_4px_20px_rgba(196,169,106,0.15)] flex items-center justify-center transition-all duration-500 hover:shadow-[0_6px_30px_rgba(196,169,106,0.25)]"
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Pause ambient sound' : 'Play ambient sound'}
      >
        {isPlaying ? (
          <Volume2 size={18} className="text-olive-dark" />
        ) : (
          <VolumeX size={18} className="text-charcoal-light/50" />
        )}

        {/* Pulsing ring animation when playing */}
        <AnimatePresence>
          {isPlaying && (
            <>
              <motion.div
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 1.8, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full border border-gold/30"
              />
              <motion.div
                initial={{ scale: 1, opacity: 0.4 }}
                animate={{ scale: 2.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut', delay: 0.4 }}
                className="absolute inset-0 rounded-full border border-gold/20"
              />
            </>
          )}
        </AnimatePresence>

        {/* Waveform animation when playing */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="absolute -top-1 -right-1 flex items-end gap-[2px]"
            >
              {[12, 8, 14, 6, 10].map((height, i) => (
                <motion.div
                  key={i}
                  className="w-[2px] bg-gold/60 rounded-full"
                  animate={{
                    height: [height * 0.5, height, height * 0.5],
                  }}
                  transition={{
                    duration: 0.8 + i * 0.15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Elegant tooltip with arrow */}
      <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="relative bg-ivory px-4 py-2 rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-gold/10">
          <span className="text-xs font-sans text-charcoal-light/60 whitespace-nowrap tracking-wide">
            {isPlaying ? 'Ambient Sound On' : 'Ambient Sound'}
          </span>
          {/* Arrow */}
          <div className="absolute -bottom-1.5 right-4 w-3 h-3 bg-ivory border-r border-b border-gold/10 transform rotate-45" />
        </div>
      </div>
    </div>
  );
}
