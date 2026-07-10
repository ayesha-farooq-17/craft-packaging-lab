import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import { INSPIRATION } from '@/lib/inspiration';
import { ArrowUpRight, ChevronRight, Star } from 'lucide-react';

export async function generateStaticParams() {
  return INSPIRATION.map(i => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = INSPIRATION.find(i => i.slug === slug);
  if (!item) return { title: 'Inspiration — CPL' };
  return { title: `${item.title} — Inspiration — CPL`, description: item.description };
}

export default async function InspirationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = INSPIRATION.find(i => i.slug === slug);
  if (!item) return notFound();
  const related = INSPIRATION.filter(i => i.slug !== item.slug).slice(0, 4);

  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />

      {/* Hero */}
      <section className="relative">
        <div className="container-lux pt-8 pb-4">
          <nav className="flex items-center gap-2 text-[12px] text-ink/50">
            <Link href="/" className="hover:text-maroon-700 transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <Link href="/inspiration" className="hover:text-maroon-700 transition-colors">Inspiration</Link>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <span className="text-ink">{item.title}</span>
          </nav>
        </div>

        <div className="container-lux pb-16 md:pb-24 grid grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="col-span-12 lg:col-span-7">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-ink">
              <Image src={item.image} alt={item.title} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 60vw" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {item.gallery.map((g, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-ink">
                  <Image src={g} alt={`${item.title} view ${i+1}`} fill className="object-cover hover:scale-105 transition-transform duration-500" sizes="(max-width: 1024px) 33vw, 20vw" />
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:pl-4 lg:pt-4">
            <div className="flex items-center gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-700 text-ivory text-[11px] tracking-[0.16em] uppercase font-medium">{item.industry}</span>
              <span className="text-[12px] text-ink/50">{item.brand}</span>
            </div>
            <h1 className="h-display text-4xl md:text-5xl lg:text-6xl text-ink text-balance mb-5">{item.title}</h1>
            <p className="text-[15px] text-ink/70 leading-relaxed max-w-lg mb-8">{item.description}</p>

            {/* Details */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-[13px] mb-8">
              <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">Box Type</dt><dd className="text-ink">{item.boxType}</dd></div>
              <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">Material</dt><dd className="text-ink">{item.material}</dd></div>
              <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">Printing</dt><dd className="text-ink">{item.printing}</dd></div>
              <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">Industry</dt><dd className="text-ink">{item.industry}</dd></div>
            </dl>

            <div className="mb-8">
              <p className="eyebrow mb-3">Finishes</p>
              <div className="flex flex-wrap gap-2">
                {item.finishes.map(f => (<span key={f} className="px-3 py-1.5 rounded-full bg-maroon-700/8 border border-maroon-700/15 text-[12px] text-maroon-800">{f}</span>))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Link href="/contact" className="btn-shine group inline-flex items-center justify-between px-6 py-4 rounded-full bg-maroon-700 text-ivory hover:bg-maroon-800 transition-colors">
                <span className="text-[14px] font-medium">Get Instant Quote for This</span>
                <ArrowUpRight className="h-4 w-4 group-hover:rotate-12 transition-transform" />
              </Link>
              <Link href="/products/rigid-boxes/luxury-magnetic" className="inline-flex items-center justify-between px-6 py-4 rounded-full border border-ink/15 hover:border-maroon-700 transition-colors">
                <span className="text-[14px] font-medium">Configure Similar Product</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Review */}
            <div className="mt-8 p-6 rounded-2xl bg-white border hairline">
              <div className="flex items-center gap-1 mb-2">{Array.from({length:5}).map((_,i)=>(<Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />))}</div>
              <blockquote className="font-display italic text-lg text-ink leading-tight mb-3">&ldquo;This exact spec became the signature of our whole line.&rdquo;</blockquote>
              <div className="text-[12px] text-ink/60">— {item.brand} team</div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 md:py-24 bg-ivory-200">
        <div className="container-lux">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-display text-3xl md:text-5xl font-light text-ink">More like this</h2>
            <Link href="/inspiration" className="inline-flex items-center gap-1.5 text-[13px] text-maroon-700">Back to gallery <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map(r => (
              <Link key={r.slug} href={`/inspiration/${r.slug}`} className="group">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-3">
                  <Image src={r.image} alt={r.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 50vw, 25vw" />
                </div>
                <div className="text-[11px] text-ink/50">{r.industry}</div>
                <div className="font-display text-lg text-ink group-hover:text-maroon-700 transition-colors leading-tight">{r.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
