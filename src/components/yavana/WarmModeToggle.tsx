'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function getInitialDark(): boolean {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('yavana-warm-dark') === 'true';
  }
  return false;
}

export default function WarmModeToggle() {
  const [isDark, setIsDark] = useState(getInitialDark);

  // Sync body class with initial state
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('warm-dark');
    }
  }, []);

  const toggleDark = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem('yavana-warm-dark', String(newDark));

    if (newDark) {
      document.documentElement.classList.add('warm-dark');
    } else {
      document.documentElement.classList.remove('warm-dark');
    }
  };

  return (
    <motion.button
      onClick={toggleDark}
      className={`fixed bottom-20 left-6 z-40 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border border-gold/20 hover:scale-110 hover:shadow-[0_0_20px_rgba(196,169,106,0.3)] ${
        isDark
          ? 'bg-charcoal/40 backdrop-blur-md'
          : 'glass-warm'
      }`}
      whileTap={{ scale: 0.9 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to warm dark mode'}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.5, duration: 0.6, ease: 'easeOut' }}
    >
      <AnimatePresence mode="wait">
        {isDark ? (
          <motion.svg
            key="moon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gold-light"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </motion.svg>
        ) : (
          <motion.svg
            key="sun"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gold"
            initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </motion.svg>
        )}
      </AnimatePresence>

      {/* Subtle gold glow on hover */}
      <div className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[0_0_20px_rgba(196,169,106,0.25)]" />
    </motion.button>
  );
}
