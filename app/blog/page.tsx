import type { Metadata } from 'next';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import BlogListing from '@/components/blog/BlogListing';

export const metadata: Metadata = {
  title: 'Journal — Custom Packaging Lane',
  description: 'Essays, guides, and material studies from the studio behind the world’s most considered packaging.',
  openGraph: { title: 'CPL Journal', description: 'Essays, guides, and material studies on premium packaging.' },
};

export default function BlogPage() {
  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <BlogListing />
      <Footer />
    </main>
  );
}
