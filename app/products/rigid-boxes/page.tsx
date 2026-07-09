import type { Metadata } from 'next';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import RigidBoxesCollection from '@/components/collections/RigidBoxesCollection';

export const metadata: Metadata = {
  title: 'Rigid Boxes — Custom Packaging Lane',
  description: 'Heirloom-weight rigid boxes wrapped in printed paper. The material of luxury gift, jewelry, and premium D2C.',
};

export default function RigidBoxesPage() {
  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <RigidBoxesCollection />
      <Footer />
    </main>
  );
}
