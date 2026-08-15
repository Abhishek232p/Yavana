import Navbar from '@/components/yavana/Navbar';
import Footer from '@/components/yavana/Footer';
import MenuSection from '@/components/yavana/MenuSection';

export const metadata = {
  title: 'Menu | YAVANĀ Pushkar',
  description: 'Carefully sourced coffee, fresh food, and cold drinks.',
};

export default function MenuPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-light">
      <Navbar onReserveClick={() => {}} />
      <main className="flex-1 pt-24 pb-20">
        <MenuSection />
      </main>
      <Footer />
    </div>
  );
}
