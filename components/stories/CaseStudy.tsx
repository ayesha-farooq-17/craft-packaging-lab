'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Star, PlayCircle, ArrowUpRight, BadgeCheck } from 'lucide-react';
import type { SuccessStory } from '@/lib/content';
import { SUCCESS_STORIES } from '@/lib/content';

export default function CaseStudy({ story }: { story: SuccessStory }) {
  const related = SUCCESS_STORIES.filter(s => s.slug !== story.slug).slice(0, 3);

  return (
    <>
      {/* Cinematic hero */}
      <section className="relative isolate overflow-hidden text-ivory" style={{ background: `linear-gradient(135deg, ${story.hero.c1} 0%, ${story.hero.c2} 100%)` }}>
        <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(1000px 500px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />

        <div className="container-lux relative pt-8 pb-24 md:pb-32">
          <nav className="flex items-center gap-2 text-[12px] mb-10 text-ivory/70">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <Link href="/success-stories" className="hover:text-gold transition-colors">Success Stories</Link>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <span className="text-ivory">{story.company}</span>
          </nav>

          <div className="grid grid-cols-12 gap-8 items-center pt-8">
            <div className="col-span-12 lg:col-span-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory/10 border border-ivory/20 text-[11px] tracking-[0.22em] uppercase">{story.industry}</span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: story.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}
                </div>
              </div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
                className="h-display text-5xl md:text-7xl lg:text-[92px] text-balance leading-[0.98] mb-6">{story.company}</motion.h1>
              <p className="font-display italic text-xl md:text-3xl text-ivory/85 leading-[1.3] text-balance max-w-2xl mb-8">{story.tagline}</p>
              <div className="flex items-center gap-4 text-[13px] text-ivory/70">
                <span>{story.location}</span>
                <span className="opacity-40">·</span>
                <span>Est. {story.established}</span>
                <span className="opacity-40">·</span>
                <span>{story.productType}</span>
              </div>
            </div>
            {/* Video placeholder */}
            <div className="col-span-12 lg:col-span-5">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-ivory/5 border border-ivory/15">
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="h-16 w-16 rounded-full bg-ivory/95 flex items-center justify-center text-maroon-700 shadow-2xl hover:scale-110 transition-transform" aria-label="Play testimonial">
                    <PlayCircle className="h-8 w-8" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 text-[11px] text-ivory/70">Video testimonial · 2:14</div>
                <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full bg-ivory/10 backdrop-blur border border-ivory/20 text-[11px]">
                  <BadgeCheck className="h-3.5 w-3.5 text-gold" /> Verified
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gold text-maroon-900 flex items-center justify-center font-display text-base">{story.founderInitials}</div>
                <div>
                  <div className="text-[13px] font-medium">{story.founder}</div>
                  <div className="text-[11px] text-ivory/60">Founder · {story.company}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results strip */}
      <section className="border-b hairline bg-ivory">
        <div className="container-lux py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {story.results.map((r, i) => (
            <motion.div key={r.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08 }}>
              <div className="font-display text-4xl md:text-5xl font-light text-maroon-700 tabular-nums">{r.value}</div>
              <div className="text-[13px] text-ink mt-1">{r.label}</div>
              {r.delta && <div className="text-[11px] text-ink/50 mt-0.5">{r.delta}</div>}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Body: Challenge / Solution / Overview */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-lux grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow mb-4">Overview</p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-ink text-balance leading-tight">The project, briefly.</h2>
          </div>
          <p className="col-span-12 lg:col-span-8 text-[16px] md:text-[17px] text-ink/70 leading-[1.75] text-pretty">{story.overview}</p>
        </div>

        <div className="container-lux mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="p-8 md:p-10 rounded-2xl bg-white border hairline">
            <p className="eyebrow text-maroon-700 mb-4">The challenge</p>
            <h3 className="font-display text-3xl md:text-4xl font-light text-ink mb-5 text-balance leading-tight">What made it hard.</h3>
            <p className="text-[15px] text-ink/70 leading-[1.75] text-pretty">{story.challenge}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }} className="p-8 md:p-10 rounded-2xl bg-maroon-700 text-ivory">
            <p className="eyebrow text-gold mb-4">The solution</p>
            <h3 className="font-display text-3xl md:text-4xl font-light mb-5 text-balance leading-tight">How we built it.</h3>
            <p className="text-[15px] text-ivory/80 leading-[1.75] text-pretty">{story.solution}</p>
          </motion.div>
        </div>
      </section>

      {/* Before/After */}
      <section className="py-16 md:py-24 bg-ivory-200">
        <div className="container-lux">
          <div className="flex items-baseline justify-between mb-10">
            <div>
              <p className="eyebrow mb-3">Before · After</p>
              <h2 className="font-display text-3xl md:text-5xl font-light text-ink text-balance">The rebrand, on the shelf.</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {['Before', 'After'].map((label, idx) => (
              <div key={label} className="relative aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden" style={{ background: idx === 0 ? '#8B7355' : `linear-gradient(135deg, ${story.hero.c1} 0%, ${story.hero.c2} 100%)` }}>
                <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(500px 300px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-64 bg-white/10 backdrop-blur-sm border border-white/15 rounded-md shadow-2xl relative" style={{ transform: 'perspective(400px) rotateX(15deg) rotateY(-12deg)' }}>
                    {idx === 1 && <div className="absolute inset-x-4 top-6 h-1 bg-gold/70 rounded" />}
                    <div className="absolute inset-x-4 bottom-8 h-1.5 bg-white/25 rounded" />
                  </div>
                </div>
                <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-ivory/95 text-maroon-800 text-[11px] tracking-[0.2em] uppercase">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-lux grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-5">
            <p className="eyebrow mb-4">Specifications</p>
            <h2 className="font-display text-3xl md:text-5xl font-light text-ink text-balance leading-tight">The <em className="italic text-maroon-700">recipe</em>.</h2>
            <div className="mt-6 text-[14px] text-ink/60 leading-relaxed">Every line item on the production sheet, published for reference.</div>
          </div>
          <div className="col-span-12 md:col-span-7 space-y-3">
            <div className="p-6 rounded-2xl bg-white border hairline">
              <p className="eyebrow mb-4">Materials</p>
              <ul className="space-y-2">{story.materials.map(m => (<li key={m} className="flex items-center gap-2 text-[14px] text-ink/80"><span className="h-1 w-1 rounded-full bg-maroon-700" />{m}</li>))}</ul>
            </div>
            <div className="p-6 rounded-2xl bg-white border hairline">
              <p className="eyebrow mb-4">Printing & Finish</p>
              <ul className="space-y-2">{story.finishes.map(m => (<li key={m} className="flex items-center gap-2 text-[14px] text-ink/80"><span className="h-1 w-1 rounded-full bg-gold" />{m}</li>))}</ul>
            </div>
            <div className="p-6 rounded-2xl bg-ink text-ivory">
              <p className="eyebrow text-gold mb-4">Production Timeline</p>
              <div className="font-display text-4xl md:text-5xl font-light">{story.timeline}</div>
              <div className="text-[13px] text-ivory/60 mt-1">From artwork approval to doorstep.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 md:py-24 bg-maroon-700 text-ivory">
        <div className="container-lux max-w-4xl">
          <div className="font-display italic text-3xl md:text-5xl text-gold mb-4">&ldquo;</div>
          <blockquote className="font-display text-3xl md:text-5xl font-light leading-[1.2] text-balance mb-8">{story.quote}</blockquote>
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-gold text-maroon-900 flex items-center justify-center font-display text-base">{story.founderInitials}</div>
            <div>
              <div className="text-[14px] font-medium">{story.founder}</div>
              <div className="text-[12px] text-ivory/60">Founder, {story.company}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Related stories */}
      <section className="py-16 md:py-24 bg-ivory-200">
        <div className="container-lux">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-display text-3xl md:text-5xl font-light text-ink">More stories</h2>
            <Link href="/success-stories" className="inline-flex items-center gap-1.5 text-[13px] text-maroon-700 hover:text-maroon-900">All stories <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map(r => (
              <Link key={r.slug} href={`/success-stories/${r.slug}`} className="group">
                <div className="relative aspect-[5/4] rounded-2xl overflow-hidden mb-4" style={{ background: `linear-gradient(135deg, ${r.hero.c1} 0%, ${r.hero.c2} 100%)` }}>
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(400px 250px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 text-[10px] tracking-[0.22em] uppercase text-ivory">{r.industry}</span>
                </div>
                <div className="font-display text-xl md:text-2xl text-ink group-hover:text-maroon-700 transition-colors">{r.company}</div>
                <div className="text-[13px] text-ink/60 mt-1">{r.tagline}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
