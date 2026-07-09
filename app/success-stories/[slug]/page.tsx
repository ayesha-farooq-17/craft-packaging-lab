import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import CaseStudy from '@/components/stories/CaseStudy';
import { SUCCESS_STORIES } from '@/lib/content';

export async function generateStaticParams() {
  return SUCCESS_STORIES.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SUCCESS_STORIES.find(x => x.slug === slug);
  if (!s) return { title: 'Case Study — CPL' };
  return { title: `${s.company} — CPL Case Study`, description: s.tagline };
}

export default async function StoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = SUCCESS_STORIES.find(s => s.slug === slug);
  if (!story) return notFound();

  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <CaseStudy story={story} />
      <Footer />
    </main>
  );
}
