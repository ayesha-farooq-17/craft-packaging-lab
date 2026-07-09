import type { Metadata } from 'next';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import ContactPage from '@/components/pages/ContactPage';

export const metadata: Metadata = {
  title: 'Contact — Custom Packaging Lane',
  description: 'Talk to a real packaging engineer. Newark, NJ or Rotterdam, NL. Free 15-minute strategy call.',
};

export default function Page() {
  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <ContactPage />
      <Footer />
    </main>
  );
}
