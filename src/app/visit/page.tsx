import Navbar from '@/components/yavana/Navbar';
import Footer from '@/components/yavana/Footer';
import LocationSection from '@/components/yavana/LocationSection';
import FAQSection from '@/components/yavana/FAQSection';

export const metadata = {
  title: 'Visit | YAVANĀ Pushkar',
  description: 'Find us in Pushkar. Hours, directions, and frequently asked questions.',
};

export default function VisitPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-light">
      <Navbar onReserveClick={() => {}} />
      <main className="flex-1 pt-24 pb-20">
        <LocationSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
