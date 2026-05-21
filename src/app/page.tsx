'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/yavana/Navbar';
import HeroSection from '@/components/yavana/HeroSection';
import StorySection from '@/components/yavana/StorySection';
import SpaceSection from '@/components/yavana/SpaceSection';
import MenuSection from '@/components/yavana/MenuSection';
import AtmosphereSection from '@/components/yavana/AtmosphereSection';
import RooftopSection from '@/components/yavana/RooftopSection';
import JournalSection from '@/components/yavana/JournalSection';
import SocialSection from '@/components/yavana/SocialSection';
import LocationSection from '@/components/yavana/LocationSection';
import ReservationCTA from '@/components/yavana/ReservationCTA';
import Footer from '@/components/yavana/Footer';
import ReservationModal from '@/components/yavana/ReservationModal';
import AmbientPlayer from '@/components/yavana/AmbientPlayer';
import PageLoader from '@/components/yavana/PageLoader';
import LuxuryCursor from '@/components/yavana/LuxuryCursor';
import NewsletterSection from '@/components/yavana/NewsletterSection';
import TestimonialsSection from '@/components/yavana/TestimonialsSection';
import FAQSection from '@/components/yavana/FAQSection';
import WhatsAppButton from '@/components/yavana/WhatsAppButton';
import GiftCardSection from '@/components/yavana/GiftCardSection';
import StatsCounter from '@/components/yavana/StatsCounter';
import WarmModeToggle from '@/components/yavana/WarmModeToggle';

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
      {/* Page loader overlay */}
      <PageLoader />

      {/* Luxury cursor effect */}
      <LuxuryCursor />

      {/* Scroll progress indicator with subtle glow */}
      <div
        className="scroll-progress-bar scroll-progress-glow"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar onReserveClick={() => setReservationOpen(true)} />

      <main className="flex-1">
        <HeroSection />

        <div className="section-divider" />
        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <StorySection />
        </div>

        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <StatsCounter />
        </div>

        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <MenuSection />
        </div>

        <div className="section-divider" />
        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <AtmosphereSection />
        </div>

        <div className="section-divider" />
        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <SpaceSection />
        </div>

        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <RooftopSection />
        </div>

        <div className="section-divider" />
        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <JournalSection />
        </div>

        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <SocialSection />
        </div>

        <div className="section-divider" />
        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <TestimonialsSection />
        </div>

        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <GiftCardSection />
        </div>

        <div className="section-divider" />
        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <LocationSection />
        </div>

        <div style={{ animation: 'section-fade-in 1s ease-out' }}>
          <FAQSection />
        </div>

        <NewsletterSection />

        <ReservationCTA onReserveClick={() => setReservationOpen(true)} />
      </main>

      <Footer />

      {/* Modal & Floating UI */}
      <ReservationModal
        open={reservationOpen}
        onOpenChange={setReservationOpen}
      />
      <AmbientPlayer />
      <WhatsAppButton />
      <WarmModeToggle />
    </div>
  );
}
