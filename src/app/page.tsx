'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/yavana/Navbar';
import HeroSection from '@/components/yavana/HeroSection';
import ReservationCTA from '@/components/yavana/ReservationCTA';
import Footer from '@/components/yavana/Footer';
import ReservationModal from '@/components/yavana/ReservationModal';
import NewsletterSection from '@/components/yavana/NewsletterSection';
import SectionDivider from '@/components/yavana/SectionDivider';
import WhatsAppButton from '@/components/yavana/WhatsAppButton';

export default function Home() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress = totalHeight > 0 ? (currentScroll / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ivory-light">
      {/* Skip to content link */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-olive focus:text-ivory-light focus:px-4 focus:py-2 focus:text-sm focus:font-sans focus:tracking-wider focus:uppercase focus:rounded">
        Skip to content
      </a>



      <Navbar onReserveClick={() => setReservationOpen(true)} />

      <main role="main" id="main-content" className="flex-1">
        <HeroSection />

        <NewsletterSection />
        <ReservationCTA onReserveClick={() => setReservationOpen(true)} />
      </main>

      <Footer />

      {/* Modal & Floating UI */}
      <ReservationModal
        open={reservationOpen}
        onOpenChange={setReservationOpen}
      />
      <WhatsAppButton />
    </div>
  );
}
