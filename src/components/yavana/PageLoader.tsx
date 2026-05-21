'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => setHidden(true)}
    >
      {visible && !hidden && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] bg-ivory-light flex flex-col items-center justify-center"
        >
          {/* Lotus with gentle glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: 1,
              scale: [0.85, 1.05, 1],
            }}
            transition={{
              opacity: { duration: 0.8 },
              scale: { duration: 1.8, ease: 'easeOut' },
            }}
            className="relative mb-8"
          >
            <Image
              src="/lotus-icon.png"
              alt="YAVANĀ"
              width={48}
              height={48}
              className="animate-lotus-bloom"
            />
          </motion.div>

          {/* Brand name */}
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            className="font-serif text-charcoal/70 text-lg tracking-[0.25em] uppercase"
          >
            YAVANĀ
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
