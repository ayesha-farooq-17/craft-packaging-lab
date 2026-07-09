import type { Metadata } from 'next';
import Link from 'next/link';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import PageHero from '@/components/shared/PageHero';
import { ArrowUpRight, Award, Leaf, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About — Custom Packaging Lane',
  description: 'A packaging manufacturer that acts like a design studio. Newark + Rotterdam. Since 2010.',
};

const TIMELINE = [
  { year: '2010', title: 'Studio founded in Newark, NJ', body: 'Two packaging engineers, one HP Indigo, and a stubborn belief that manufacturing could be beautiful.' },
  { year: '2014', title: 'First 1,000 brands', body: 'Reached our first thousand-brand milestone. Introduced dedicated packaging designers to every project.' },
  { year: '2018', title: 'Rotterdam studio opens', body: 'Expanded to the EU with a second production facility — sustainability-first sourcing from day one.' },
  { year: '2021', title: 'Heidelberg installation', body: 'Added offset printing to complement digital — enabling enterprise volumes with Pantone accuracy.' },
  { year: '2024', title: 'FSC + B Corp certified', body: 'Every stock we offer is now FSC-certified. Certified B Corporation for social and environmental performance.' },
  { year: '2025', title: '2,400+ brands. And counting.', body: 'The studio has grown — the standard has not. Every project still runs through a real packaging engineer.' },
];

const VALUES = [
  { icon: Award, title: 'Craft, not commodity', body: 'We are packaging manufacturers who behave like a design studio. Every project has a designer.' },
  { icon: Leaf, title: 'Sustainably sourced', body: 'FSC stocks, soy inks, monomaterial-first construction. B Corp certified since 2024.' },
  { icon: Users, title: 'Real humans, always', body: 'No account managers, no chatbots. Direct access to your designer, engineer, and press operator.' },
];

export default function AboutPage() {
  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <PageHero eyebrow="About" title={<>A studio that <em className="italic text-maroon-700">manufactures</em>.</>}
        subtitle="Custom Packaging Lane is a design-led manufacturer of premium custom packaging. Founded in Newark in 2010, now with production floors in Newark and Rotterdam."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

      {/* Manifesto */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-lux grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-4"><p className="eyebrow mb-4">Our belief</p></div>
          <div className="col-span-12 md:col-span-8">
            <p className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-ink leading-[1.15] text-balance">
              Most packaging is a cost line. <em className="italic text-maroon-700">Ours is the story</em>. The first impression, the second impression, the third impression — all delivered in one object your customer never expected to remember, and now will not forget.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-ivory-200">
        <div className="container-lux">
          <p className="eyebrow mb-5">Our values</p>
          <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance mb-12 md:mb-16">Three principles.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {VALUES.map((v, i) => (
              <div key={v.title} className="p-8 md:p-10 rounded-2xl bg-white border hairline">
                <div className="h-11 w-11 rounded-full bg-maroon-700/5 flex items-center justify-center mb-6"><v.icon className="h-5 w-5 text-maroon-700" /></div>
                <div className="font-display text-2xl md:text-3xl text-ink font-light mb-3">{v.title}</div>
                <p className="text-[14px] text-ink/60 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-lux">
          <div className="grid grid-cols-12 gap-8 mb-12">
            <div className="col-span-12 md:col-span-6">
              <p className="eyebrow mb-5">The story</p>
              <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">Fifteen years, <em className="italic text-maroon-700">in progress</em>.</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TIMELINE.map((t, i) => (
              <div key={t.year} className="p-8 rounded-2xl border hairline bg-white relative">
                <div className="absolute -top-3 left-8 px-4 py-1 rounded-full bg-maroon-700 text-ivory text-[12px] font-medium tabular-nums">{t.year}</div>
                <div className="font-display text-2xl md:text-3xl text-ink font-light mb-3 mt-2">{t.title}</div>
                <p className="text-[14px] text-ink/60 leading-relaxed">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-maroon-700 text-ivory">
        <div className="container-lux text-center max-w-3xl">
          <h2 className="h-display text-5xl md:text-7xl mb-8 text-balance">Work with the <em className="italic text-gold">studio</em>.</h2>
          <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-ivory text-maroon-800 hover:bg-white transition-colors"><span className="text-[14px] font-medium">Start a project</span><ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
