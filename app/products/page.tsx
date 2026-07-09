import type { Metadata } from 'next';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import ProductsCollection from '@/components/collections/ProductsCollection';

export const metadata: Metadata = {
  title: 'Products — Custom Packaging Lane',
  description: 'Ten categories of premium custom packaging. Rigid, mailer, corrugated, luxury, cosmetic, food, CBD, retail, shipping, gift.',
};

export default function ProductsPage() {
  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <ProductsCollection />
      <Footer />
    </main>
  );
}
