'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Mail, ArrowUp } from 'lucide-react';

const footerLinks = [
  { label: 'Story', href: '#story' },
  { label: 'Experience', href: '#experience' },
  { label: 'Menu', href: '#menu' },
  { label: 'Space', href: '#space' },
  { label: 'Journal', href: '#journal' },
  { label: 'Visit', href: '#visit' },
];

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Mail, href: '#', label: 'Email' },
];

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-ivory border-t border-gold/10 linen-texture">
      {/* Decorative arch divider at top */}
      <div className="absolute -top-px left-0 right-0 flex justify-center pointer-events-none overflow-hidden h-8">
        <svg
          viewBox="0 0 400 32"
          className="w-full max-w-3xl h-8 text-gold/20"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32 L0 16 Q200 -16 400 16 L400 32"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-start">
          {/* Logo & Description */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Image
                src="/lotus-icon.png"
                alt="Yavanā Lotus"
                width={28}
                height={28}
                className="opacity-60"
              />
              <span className="font-serif text-xl tracking-[0.25em] font-medium text-olive-dark">
                YAVANĀ
              </span>
            </div>
            <p className="text-charcoal-light/50 text-sm font-sans font-light leading-relaxed max-w-xs">
              A hidden sanctuary café in Pushkar. Where silence becomes an
              experience and time moves at the pace of breath.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col items-start md:items-center">
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-6">
              Navigate
            </span>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-charcoal-light/60 text-sm font-sans font-light tracking-wider hover:text-olive-dark transition-colors duration-500"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social & Contact */}
          <div className="flex flex-col items-start md:items-end">
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-6">
              Connect
            </span>
            <div className="flex gap-4 mb-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-charcoal-light/50 hover:text-gold hover:border-gold/40 hover:shadow-[0_0_12px_rgba(196,169,106,0.2)] hover:rotate-12 transition-all duration-500"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
            <p className="text-charcoal-light/40 text-xs font-sans font-light">
              hello@yavanapushkar.com
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-charcoal-light/30 text-xs font-sans font-light tracking-wider"
          >
            &copy; 2025 Yavanā Pushkar. All rights reserved.
          </motion.p>
          <div className="flex items-center gap-6">
            <p className="text-charcoal-light/20 text-xs font-sans font-light tracking-wider">
              Crafted with stillness
            </p>
            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="group w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center text-charcoal-light/30 hover:text-gold hover:border-gold/40 hover:-translate-y-0.5 transition-all duration-500"
              aria-label="Back to top"
            >
              <ArrowUp size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
