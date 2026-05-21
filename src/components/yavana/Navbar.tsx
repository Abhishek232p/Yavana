'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';

interface NavbarProps {
  onReserveClick: () => void;
}

const navLinks = [
  { label: 'Story', href: '#story' },
  { label: 'Experience', href: '#experience' },
  { label: 'Menu', href: '#menu' },
  { label: 'Space', href: '#space' },
  { label: 'Journal', href: '#journal' },
  { label: 'Visit', href: '#visit' },
];

export default function Navbar({ onReserveClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollFade, setScrollFade] = useState(1);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    setIsScrolled(currentScrollY > 50);

    // Fade nav links as user scrolls
    const maxFadeScroll = 300;
    const fade = Math.max(0.4, 1 - (currentScrollY / maxFadeScroll) * 0.6);
    setScrollFade(fade);

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled
          ? 'glass-warm shadow-[0_1px_20px_rgba(196,169,106,0.1)]'
          : 'bg-transparent'
      }`}
    >
      {/* Gold line at bottom when scrolled */}
      <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent transition-opacity duration-700 ${isScrolled ? 'opacity-100' : 'opacity-0'}`} />

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo with glow effect */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 group"
        >
          <div className="relative">
            <Image
              src="/lotus-icon.png"
              alt="Yavanā Lotus"
              width={36}
              height={36}
              className="transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(196,169,106,0.4)]"
            />
            {/* Subtle glow ring on hover */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ boxShadow: '0 0 15px rgba(196, 169, 106, 0.2)' }}
            />
          </div>
          <span
            className="font-serif text-2xl tracking-[0.25em] font-medium transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(196,169,106,0.15)]"
            style={{ color: isScrolled ? '#4A5640' : '#2C2C2C' }}
          >
            YAVANĀ
          </span>
        </a>

        {/* Desktop Nav Links with scroll fade */}
        <div className="hidden lg:flex items-center gap-10" style={{ opacity: scrollFade }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative text-sm tracking-[0.15em] uppercase font-sans font-light transition-colors duration-500 hover:text-olive-dark group"
              style={{ color: isScrolled ? '#4A4A4A' : '#2C2C2C' }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Reserve Button + Mobile Menu */}
        <div className="flex items-center gap-4">
          <Button
            onClick={onReserveClick}
            className="hidden sm:flex bg-olive hover:bg-olive-dark text-ivory-light font-serif tracking-[0.15em] uppercase text-xs px-6 py-3 rounded-none transition-all duration-500 hover:shadow-[0_4px_20px_rgba(107,123,94,0.3)]"
          >
            Reserve Table
          </Button>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className="lg:hidden p-2 transition-colors duration-300"
                style={{ color: isScrolled ? '#4A5640' : '#2C2C2C' }}
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-80 bg-ivory-light border-l border-gold/20"
            >
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col items-start pt-16 px-8">
                <div className="flex items-center gap-3 mb-12">
                  <Image
                    src="/lotus-icon.png"
                    alt="Yavanā Lotus"
                    width={28}
                    height={28}
                  />
                  <span
                    className="font-serif text-xl tracking-[0.25em] font-medium"
                    style={{ color: '#4A5640' }}
                  >
                    YAVANĀ
                  </span>
                </div>
                <nav className="flex flex-col gap-8 w-full">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="font-serif text-2xl tracking-[0.15em] transition-colors duration-500 hover:text-olive-dark"
                      style={{ color: '#2C2C2C' }}
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
                <div className="mt-12 w-full">
                  <Button
                    onClick={() => {
                      setMobileOpen(false);
                      onReserveClick();
                    }}
                    className="w-full bg-olive hover:bg-olive-dark text-ivory-light font-serif tracking-[0.15em] uppercase text-sm py-4 rounded-none transition-all duration-500"
                  >
                    Reserve Table
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
