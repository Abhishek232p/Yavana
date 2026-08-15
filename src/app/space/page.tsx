import Navbar from '@/components/yavana/Navbar';
import Footer from '@/components/yavana/Footer';
import StorySection from '@/components/yavana/StorySection';
import SpaceSection from '@/components/yavana/SpaceSection';

export const metadata = {
  title: 'Space | YAVANĀ Pushkar',
  description: 'Thick stone walls, soft light, and a shaded courtyard.',
};

export default function SpacePage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-light">
      <Navbar onReserveClick={() => {}} />
      <main className="flex-1 pt-24 pb-20">
        <StorySection />
        <SpaceSection />
      </main>
      <Footer />
    </div>
  );
}
