'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Mail, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
  const [footerEmail, setFooterEmail] = useState('');
  const [footerSubmitting, setFooterSubmitting] = useState(false);
  const { toast } = useToast();

  const handleFooterNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!footerEmail) return;
    setFooterSubmitting(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: footerEmail }),
      });
      const data = await response.json();
      if (response.ok || response.status === 200) {
        setFooterEmail('');
        toast({
          title: 'Welcome to the sanctuary',
          description: data.message || 'Your first letter is on its way.',
        });
      } else {
        toast({
          title: 'Could not subscribe',
          description: data.message || 'Please try again.',
          variant: 'destructive',
        });
      }
    } catch {
      toast({
        title: 'Connection Error',
        description: 'Unable to reach our server.',
        variant: 'destructive',
      });
    } finally {
      setFooterSubmitting(false);
    }
  };
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer role="contentinfo" className="relative bg-ivory border-t border-gold/10 linen-texture overflow-hidden">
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

      {/* Decorative lotus watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[1]">
        <svg
          viewBox="0 0 200 200"
          className="w-[400px] h-[400px] opacity-[0.03]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(0 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(45 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(90 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(135 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(180 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(225 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(270 100 100)" fill="#C4A96A" />
          <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(315 100 100)" fill="#C4A96A" />
          <circle cx="100" cy="100" r="18" fill="#C4A96A" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 items-start">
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
            {/* Address & Phone */}
            <div className="space-y-1.5 pt-1">
              <p className="text-charcoal-light/40 text-xs font-sans font-light leading-relaxed">
                Near Brahma Temple, Old Pushkar,<br />
                Rajasthan 305022
              </p>
              <a
                href="tel:+919876543210"
                className="text-charcoal-light/40 text-xs font-sans font-light hover:text-gold/60 transition-colors duration-500"
              >
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col items-start md:items-center">
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-sans mb-6">
              Navigate
            </span>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative text-charcoal-light/60 text-sm font-sans font-light tracking-wider hover:text-olive-dark transition-colors duration-500 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-gold/50 transition-all duration-500 group-hover:w-full" />
                </a>
              ))}
            </nav>
          </div>

          {/* Social & Contact */}
          <div className="flex flex-col items-start md:items-end">
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-sans mb-6">
              Connect
            </span>
            <div className="flex gap-4 mb-6">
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
            <p className="text-charcoal-light/40 text-xs font-sans font-light mb-6">
              hello@yavanapushkar.com
            </p>
            {/* Compact Newsletter */}
            <div className="w-full max-w-xs">
              <span className="text-gold/60 text-[10px] tracking-[0.3em] uppercase font-sans mb-3 block">Letters from the sanctuary</span>
              <form onSubmit={handleFooterNewsletter} className="flex items-center">
                <input
                  type="email"
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  className="flex-1 bg-ivory/60 border border-gold/15 border-r-0 px-3 py-2 text-xs font-sans text-charcoal placeholder:text-charcoal-light/25 focus:outline-none focus:border-gold/30 transition-all duration-500"
                />
                <button
                  type="submit"
                  disabled={footerSubmitting}
                  className="bg-olive hover:bg-olive-dark text-ivory-light px-3 py-2 border border-olive hover:border-olive-dark transition-all duration-500 disabled:opacity-60 flex-shrink-0"
                >
                  {footerSubmitting ? (
                    <div className="w-3 h-3 border border-ivory-light/30 border-t-ivory-light rounded-full animate-spin" />
                  ) : (
                    <Send size={12} />
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="flex flex-col items-start md:items-center">
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-sans mb-6">
              Hours
            </span>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-charcoal-light/60 text-sm font-sans font-light tracking-wider">Mon — Fri</span>
                <span className="w-6 h-px bg-gold/20" />
                <span className="text-charcoal-light/50 text-sm font-sans font-light">8:00 — 22:00</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-charcoal-light/60 text-sm font-sans font-light tracking-wider">Sat — Sun</span>
                <span className="w-6 h-px bg-gold/20" />
                <span className="text-charcoal-light/50 text-sm font-sans font-light">9:00 — 23:00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col items-center gap-4">
          {/* Back to Top button with lotus icon */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex flex-col items-center gap-2 transition-all duration-500 hover:-translate-y-1"
            aria-label="Back to top"
          >
            <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center transition-all duration-500 group-hover:border-gold/60 group-hover:shadow-[0_0_12px_rgba(196,169,106,0.2)]">
              <svg
                viewBox="0 0 100 100"
                fill="currentColor"
                className="w-4 h-4 text-gold/60 group-hover:text-gold transition-colors duration-500"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse cx="50" cy="30" rx="12" ry="26" transform="rotate(0 50 50)" />
                <ellipse cx="50" cy="30" rx="12" ry="26" transform="rotate(72 50 50)" />
                <ellipse cx="50" cy="30" rx="12" ry="26" transform="rotate(144 50 50)" />
                <ellipse cx="50" cy="30" rx="12" ry="26" transform="rotate(216 50 50)" />
                <ellipse cx="50" cy="30" rx="12" ry="26" transform="rotate(288 50 50)" />
                <circle cx="50" cy="50" r="8" />
              </svg>
            </div>
            <span className="text-charcoal-light/30 text-[9px] font-sans tracking-[0.3em] uppercase group-hover:text-gold/50 transition-colors duration-500">
              Top
            </span>
          </button>

          {/* Gold decorative line */}
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-4" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-charcoal-light/30 text-xs font-sans font-light tracking-wider"
          >
            &copy; 2025 Yavanā Pushkar. All rights reserved.
          </motion.p>
          <div className="flex items-center gap-6">
            <p className="text-charcoal-light/15 text-[10px] font-sans font-light tracking-[0.3em] uppercase italic">
              Designed with stillness
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
