import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import BlogArticle from '@/components/blog/BlogArticle';
import { BLOG_POSTS } from '@/lib/content';

export async function generateStaticParams() {
  return BLOG_POSTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find(p => p.slug === slug);
  if (!post) return { title: 'Article — CPL' };
  return {
    title: `${post.title} — CPL Journal`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: 'article' },
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find(p => p.slug === slug);
  if (!post) return notFound();

  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <BlogArticle post={post} />
      <Footer />
    </main>
  );
}
