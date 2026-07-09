import type { Metadata } from 'next';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import StoriesListing from '@/components/stories/StoriesListing';

export const metadata: Metadata = {
  title: 'Client Success Stories — Custom Packaging Lane',
  description: 'Real brands, real numbers. See how considered packaging moved AOV, conversion, and sell-through for our clients.',
};

export default function StoriesPage() {
  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <StoriesListing />
      <Footer />
    </main>
  );
}
