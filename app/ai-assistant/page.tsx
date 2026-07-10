import type { Metadata } from 'next';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import AiQuiz from '@/components/ai/AiQuiz';

export const metadata: Metadata = {
  title: 'AI Packaging Assistant — Custom Packaging Lane',
  description: 'Five smart questions. A personalized packaging recommendation. Powered by our packaging experts + AI.',
};

export default function AiAssistantPage() {
  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <AiQuiz />
      <Footer />
    </main>
  );
}
