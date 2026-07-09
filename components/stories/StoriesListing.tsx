'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { SUCCESS_STORIES } from '@/lib/content';
import PageHero from '@/components/shared/PageHero';
import { ArrowUpRight, Star, PlayCircle, BadgeCheck } from 'lucide-react';

function StoryHeroCard({ story }: { story: (typeof SUCCESS_STORIES)[number] }) {
  return (
    <Link href={`/success-stories/${story.slug}`} className="group grid grid-cols-1 md:grid-cols-5 gap-6 items-stretch rounded-3xl overflow-hidden border hairline bg-white">
      <div className="md:col-span-3 relative aspect-[16/10] md:aspect-auto" style={{ background: `linear-gradient(135deg, ${story.hero.c1} 0%, ${story.hero.c2} 100%)` }}>
        <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(800px 400px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="transition-transform duration-700 group-hover:scale-105 group-hover:-rotate-2">
            <div className="w-56 h-72 bg-white/10 backdrop-blur-sm border border-white/15 rounded-md shadow-2xl relative" style={{ transform: 'perspective(500px) rotateX(15deg) rotateY(-12deg)' }}>
              <div className="absolute inset-x-6 top-6 h-1 bg-gold/70 rounded" />
              <div className="absolute inset-x-6 bottom-8 h-1.5 bg-white/25 rounded" />
            </div>
          </div>
        </div>
        <div className="absolute top-6 left-6 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 text-[10px] tracking-[0.22em] uppercase text-ivory">Featured</span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 text-[10px] tracking-[0.22em] uppercase text-ivory">{story.industry}</span>
        </div>
        <button className="absolute inset-0 m-auto h-16 w-16 rounded-full bg-ivory/90 backdrop-blur flex items-center justify-center text-maroon-700 opacity-0 group-hover:opacity-100 transition-opacity self-center justify-self-center" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, margin: 'auto' }} aria-label="Play video">
          <PlayCircle className="h-8 w-8" />
        </button>
      </div>
      <div className="md:col-span-2 p-8 md:p-10 flex flex-col">
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: story.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}
        </div>
        <div className="font-display text-2xl md:text-3xl text-ink font-light mb-1">{story.company}</div>
        <div className="text-[12px] text-ink/50 mb-6">{story.location} · Est. {story.established}</div>
        <blockquote className="font-display text-xl md:text-2xl italic text-ink leading-[1.35] mb-6 text-balance">&ldquo;{story.tagline}&rdquo;</blockquote>
        <div className="grid grid-cols-2 gap-3 mt-auto pt-6 border-t hairline">
          {story.results.slice(0, 4).map(r => (
            <div key={r.label}>
              <div className="font-display text-2xl md:text-3xl font-light text-maroon-700 tabular-nums">{r.value}</div>
              <div className="text-[11px] text-ink/50">{r.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-maroon-700 group-hover:gap-3 transition-all">Read the case study <ArrowUpRight className="h-4 w-4" /></div>
      </div>
    </Link>
  );
}

function StoryCard({ story, i }: { story: (typeof SUCCESS_STORIES)[number]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.06 }}
      whileHover={{ y: -6 }}
    >
      <Link href={`/success-stories/${story.slug}`} className="group block">
        <div className="relative aspect-[5/4] rounded-2xl overflow-hidden mb-5" style={{ background: `linear-gradient(135deg, ${story.hero.c1} 0%, ${story.hero.c2} 100%)` }}>
          <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(500px 300px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-2">
              <div className="w-32 h-40 bg-white/10 backdrop-blur-sm border border-white/15 rounded-md shadow-xl relative" style={{ transform: 'perspective(400px) rotateX(15deg) rotateY(-12deg)' }}>
                <div className="absolute inset-x-4 top-3 h-0.5 bg-gold/70 rounded" />
              </div>
            </div>
          </div>
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 text-[10px] tracking-[0.22em] uppercase text-ivory">{story.industry}</span>
          <span className="absolute top-4 right-4 h-9 w-9 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 flex items-center justify-center text-ivory opacity-0 group-hover:opacity-100 transition-all"><ArrowUpRight className="h-4 w-4" /></span>
        </div>
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: story.rating }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />)}
          <span className="inline-flex items-center gap-1 ml-2 text-[10px] text-maroon-700"><BadgeCheck className="h-3 w-3" /> Verified</span>
        </div>
        <h3 className="font-display text-2xl text-ink font-light mb-1 group-hover:text-maroon-700 transition-colors">{story.company}</h3>
        <div className="text-[12px] text-ink/50 mb-3">{story.location} · {story.productType}</div>
        <p className="text-[14px] text-ink/60 leading-relaxed line-clamp-2">{story.tagline}</p>
      </Link>
    </motion.div>
  );
}

export default function StoriesListing() {
  const featured = SUCCESS_STORIES.find(s => s.featured);
  const rest = SUCCESS_STORIES.filter(s => s.slug !== featured?.slug);

  // Aggregate stats
  const totalStories = SUCCESS_STORIES.length;

  return (
    <>
      <PageHero
        eyebrow="Client Success Stories"
        title={<>The brands<br />we quietly <em className="italic text-maroon-700">launched</em>.</>}
        subtitle="Case studies with real numbers, real materials, and real production timelines. Nothing hypothetical."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Success Stories' }]}
      />

      {/* Stats strip */}
      <section className="border-y hairline py-10 md:py-14 bg-ivory">
        <div className="container-lux grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { k: '2,400+', v: 'Brands trusted' },
            { k: '4.9/5', v: 'Average rating' },
            { k: '+22%', v: 'Avg AOV lift' },
            { k: '11', v: 'Countries served' },
          ].map((s, i) => (
            <motion.div key={s.v} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08 }}>
              <div className="font-display text-4xl md:text-5xl font-light text-maroon-700">{s.k}</div>
              <div className="text-[12px] text-ink/50 mt-1">{s.v}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured hero */}
      {featured && (
        <section className="py-16 md:py-24 bg-ivory">
          <div className="container-lux">
            <StoryHeroCard story={featured} />
          </div>
        </section>
      )}

      {/* Grid */}
      <section className="pb-24 md:pb-32 bg-ivory">
        <div className="container-lux">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-display text-3xl md:text-5xl font-light text-ink">All stories <span className="text-ink/40 text-lg align-middle">({totalStories})</span></h2>
            <div className="hidden md:flex items-center gap-2 text-[12px]">
              {['All industries', 'Beauty', 'Subscription', 'Retail', 'Wellness', 'Home Fragrance'].map((f, i) => (
                <button key={f} className={`px-3 py-1.5 rounded-full ${i === 0 ? 'bg-maroon-700 text-ivory' : 'text-ink/60 hover:text-maroon-700'}`}>{f}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {rest.map((s, i) => <StoryCard key={s.slug} story={s} i={i} />)}
          </div>
        </div>
      </section>
    </>
  );
}
