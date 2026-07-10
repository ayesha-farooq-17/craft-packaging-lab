import type { Metadata } from 'next';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import InspirationGallery from '@/components/inspiration/InspirationGallery';

export const metadata: Metadata = {
  title: 'Packaging Inspiration — Custom Packaging Lane',
  description: 'A curated gallery of premium custom packaging. Filter by industry, box type, material, printing, and finish.',
};

export default function InspirationPage() {
  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <InspirationGallery />
      <Footer />
    </main>
  );
}
