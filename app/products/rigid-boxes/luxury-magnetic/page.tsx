import type { Metadata } from 'next';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import LuxuryMagneticPage from '@/components/product/LuxuryMagneticPage';

export const metadata: Metadata = {
  title: 'Luxury Magnetic Rigid Box — Custom Packaging Lane',
  description: 'The signature rigid box: magnetic closure, foil-stamped identity, hand-finished. From $1.20/unit.',
};

export default function LuxuryMagnetic() {
  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <LuxuryMagneticPage />
      <Footer />
    </main>
  );
}
