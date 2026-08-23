'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';

interface NavbarProps {
  onReserveClick?: () => void;
}

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Space', href: '/space' },
  { label: 'Visit', href: '/visit' },
];

export default function Navbar({ onReserveClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollFade, setScrollFade] = useState(1);
  const [activeSection, setActiveSection] = useState('');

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

  // Track active section for gold dot indicator
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -70% 0px' }
    );

    navLinks.forEach((link) => {
      const id = link.href.replace('#', '');
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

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
      role="banner"
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled
          ? 'glass-warm shadow-[0_2px_30px_rgba(196,169,106,0.12),0_1px_8px_rgba(139,115,85,0.08)] navbar-grain'
          : 'bg-transparent'
      }`}
    >
      {/* Warm gold/amber shadow line at bottom when scrolled */}
      <div className={`absolute bottom-0 left-0 right-0 transition-opacity duration-700 ${isScrolled ? 'opacity-100' : 'opacity-0'}`}>
        <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="h-3 bg-gradient-to-b from-gold/[0.06] to-transparent" />
      </div>

      <nav role="navigation" aria-label="Main navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo — uses uploaded transparent PNG, no square box */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 group navbar-logo-glow-hover"
        >
          <div className="relative transition-all duration-500 group-hover:scale-110 group-hover:rotate-[5deg]">
            <Image
              src="/lotus-icon-transparent.png"
              alt="YAVANĀ"
              width={36}
              height={36}
              className="object-contain"
              priority
              style={{
                filter: isScrolled
                  ? 'drop-shadow(0 0 6px rgba(196,169,106,0.3))'
                  : 'drop-shadow(0 0 8px rgba(255,255,255,0.2)) brightness(0) invert(1)',
                transition: 'filter 0.5s ease',
              }}
            />
            {/* Gold glow ring on hover */}
            <div className="absolute inset-[-8px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{ boxShadow: '0 0 20px rgba(196, 169, 106, 0.4), 0 0 40px rgba(196, 169, 106, 0.15)' }}
            />
          </div>
          <span
            className="font-serif text-lg sm:text-2xl tracking-[0.25em] font-medium navbar-text-smooth group-hover:drop-shadow-[0_0_12px_rgba(196,169,106,0.2)]"
            style={{ color: isScrolled ? '#4A5640' : 'rgba(255,255,255,0.9)', textShadow: isScrolled ? 'none' : '0 0 20px rgba(255,255,255,0.1)' }}
          >
            YAVANĀ
          </span>
        </a>

        {/* Desktop Nav Links with scroll fade */}
        <div className="hidden lg:flex items-center gap-10" style={{ opacity: scrollFade }}>
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="nav-underline-center relative text-sm tracking-[0.15em] uppercase font-sans font-light transition-colors duration-500"
                style={{ color: isScrolled ? '#4A4A4A' : 'rgba(255,255,255,0.8)' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = isScrolled ? '#3A4A32' : 'rgba(255,255,255,1)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = isScrolled ? '#4A4A4A' : 'rgba(255,255,255,0.8)'; }}
              >
                {link.label}
                {/* Smooth sliding gold dot indicator for active section */}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-[2px] rounded-full bg-gold"
                    style={{
                      boxShadow: '0 0 6px rgba(196,169,106,0.5), 0 0 12px rgba(196,169,106,0.2)',
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Reserve Button + Mobile Menu */}
        <div className="flex items-center gap-4">
          <Button
            onClick={() => {
                if (onReserveClick) {
                  onReserveClick();
                } else {
                  window.location.href = '/';
                }
              }}
            className={`hidden sm:flex font-serif tracking-[0.15em] uppercase text-xs px-6 py-3 rounded-none transition-all duration-500 ${
              isScrolled
                ? 'bg-olive hover:bg-olive-dark text-ivory-light hover:shadow-[0_4px_20px_rgba(107,123,94,0.3)]'
                : 'bg-transparent border-2 border-white/70 text-white hover:bg-white/10 hover:border-white border-l-gold/80 border-l-[3px]'
            }`}
          >
            Reserve Table
          </Button>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className="lg:hidden p-2 transition-colors duration-300"
                style={{ color: isScrolled ? '#4A5640' : 'rgba(255,255,255,0.9)' }}
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-80 bg-ivory-light/95 border-l border-gold/20 backdrop-blur-xl"
            >
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col items-start pt-16 px-8">
                <div className="flex items-center gap-3 mb-12">
                  <Image
                    src="/lotus-icon-transparent.png"
                    alt="YAVANĀ"
                    width={28}
                    height={28}
                    className="object-contain"
                    style={{ filter: 'drop-shadow(0 0 4px rgba(196,169,106,0.3))' }}
                  />
                  <span
                    className="font-serif text-xl tracking-[0.25em] font-medium"
                    style={{ color: '#4A5640' }}
                  >
                    YAVANĀ
                  </span>
                </div>
                <nav className="flex flex-col gap-8 w-full">
                  {navLinks.map((link, index) => {
                    const sectionId = link.href.replace('#', '');
                    const isActive = activeSection === sectionId;
                    return (
                      <motion.a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.5,
                          ease: 'easeOut',
                          delay: 0.08 * index,
                        }}
                        className="font-serif text-2xl tracking-[0.15em] transition-colors duration-500 hover:text-olive-dark relative inline-block"
                        style={{ color: '#2C2C2C' }}
                      >
                        {link.label}
                        {/* Gold dot for active section on mobile */}
                        {isActive && (
                          <span className="absolute -left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gold" />
                        )}
                      </motion.a>
                    );
                  })}
                </nav>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="mt-12 w-full"
                >
                  <Button
                    onClick={() => {
                        setMobileOpen(false);
                        if (onReserveClick) {
                          onReserveClick();
                        } else {
                          window.location.href = '/';
                        }
                      }}
                    className="w-full bg-olive hover:bg-olive-dark text-ivory-light font-serif tracking-[0.15em] uppercase text-sm py-5 rounded-none transition-all duration-500 min-h-[48px]"
                  >
                    Reserve Table
                  </Button>
                </motion.div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
