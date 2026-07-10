'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { BLOG_POSTS } from '@/lib/content';
import { IMAGES } from '@/lib/inspiration';
import PageHero from '@/components/shared/PageHero';
import { ArrowUpRight, Clock, Calendar } from 'lucide-react';

const BLOG_IMG: Record<string, string> = {
  'how-premium-packaging-builds-better-brands': IMAGES.L1,
  'luxury-packaging-trends-2025': IMAGES.G1,
  'choosing-the-right-packaging-material': IMAGES.K2,
  'custom-packaging-for-ecommerce': IMAGES.U3,
  'rigid-box-vs-corrugated-box': IMAGES.CG1,
  'how-foil-stamping-improves-luxury-packaging': IMAGES.F1,
};

function BlogHeroCard({ post }: { post: (typeof BLOG_POSTS)[number] }) {
  return (
    <Link href={`/blog/${post.slug}`}
      className="group grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center bg-white rounded-3xl overflow-hidden border hairline shadow-[0_30px_80px_-30px_rgba(91,16,32,0.2)]">
      <div className="relative aspect-[4/3] md:aspect-square overflow-hidden" style={{ background: `linear-gradient(135deg, ${post.hero.color1} 0%, ${post.hero.color2} 100%)` }}>
        <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(700px 400px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
        {post.hero.motif === 'foil' && <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(115deg, transparent 0 20px, rgba(255,255,255,0.06) 20px 21px)' }} />}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="transition-transform duration-700 group-hover:scale-105 group-hover:-rotate-2">
            <div className="w-56 h-72 bg-white/8 backdrop-blur-sm border border-white/15 rounded-md shadow-2xl relative" style={{ transform: 'perspective(500px) rotateX(15deg) rotateY(-10deg)' }}>
              <div className="absolute inset-x-6 top-6 h-1 bg-gold/70 rounded" />
              <div className="absolute inset-x-6 bottom-8 h-1.5 bg-white/25 rounded" />
            </div>
          </div>
        </div>
        <div className="absolute top-6 left-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 text-[10px] tracking-[0.22em] uppercase text-ivory">Featured</div>
      </div>
      <div className="p-8 md:pl-4 md:pr-10 md:py-10">
        <div className="flex items-center gap-4 text-[12px] text-ink/50 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-700/8 text-maroon-800">{post.category}</span>
          <span className="inline-flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {post.publishedAt}</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3 w-3" /> {post.readMinutes} min read</span>
        </div>
        <h2 className="h-display text-4xl md:text-5xl lg:text-6xl text-ink text-balance leading-[0.98] mb-5 group-hover:text-maroon-700 transition-colors">{post.title}</h2>
        <p className="text-[15px] text-ink/60 leading-relaxed text-pretty mb-8 max-w-lg">{post.excerpt}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-maroon-700 text-ivory flex items-center justify-center font-display text-sm">{post.author.initials}</div>
            <div>
              <div className="text-[13px] font-medium text-ink">{post.author.name}</div>
              <div className="text-[11px] text-ink/50">{post.author.role}</div>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 text-[13px] font-medium text-maroon-700">Read essay <ArrowUpRight className="h-4 w-4 group-hover:rotate-12 transition-transform" /></div>
        </div>
      </div>
    </Link>
  );
}

function BlogCard({ post, i }: { post: (typeof BLOG_POSTS)[number]; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.08 }}
      whileHover={{ y: -6 }}
    >
      <Link href={`/blog/${post.slug}`} className="group block">
        <div className="relative aspect-[5/4] rounded-2xl overflow-hidden mb-5" style={{ background: `linear-gradient(135deg, ${post.hero.color1} 0%, ${post.hero.color2} 100%)` }}>
          <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(500px 300px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
          {post.hero.motif === 'stripes' && <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(90deg, transparent 0 30px, rgba(255,255,255,0.05) 30px 32px)' }} />}
          {post.hero.motif === 'grid' && <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-2">
              <div className="w-32 h-40 bg-white/10 backdrop-blur-sm border border-white/15 rounded-md shadow-xl relative" style={{ transform: 'perspective(400px) rotateX(15deg) rotateY(-12deg)' }}>
                <div className="absolute inset-x-4 top-4 h-0.5 bg-gold/70 rounded" />
              </div>
            </div>
          </div>
          <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 text-[10px] tracking-[0.22em] uppercase text-ivory">{post.category}</span>
          <span className="absolute top-4 right-4 h-9 w-9 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 flex items-center justify-center text-ivory opacity-0 group-hover:opacity-100 transition-all">
            <ArrowUpRight className="h-4 w-4 group-hover:rotate-12 transition-transform" />
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-ink/50 mb-3">
          <span>{post.publishedAt}</span>
          <span className="opacity-40">·</span>
          <span>{post.readMinutes} min</span>
        </div>
        <h3 className="font-display text-2xl md:text-3xl text-ink text-balance leading-[1.05] mb-3 group-hover:text-maroon-700 transition-colors">{post.title}</h3>
        <p className="text-[14px] text-ink/60 leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-maroon-700 text-ivory flex items-center justify-center font-display text-xs">{post.author.initials}</div>
          <div className="text-[12px]"><span className="text-ink">{post.author.name}</span><span className="text-ink/40"> · {post.author.role}</span></div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function BlogListing() {
  const featured = BLOG_POSTS.find(p => p.featured);
  const rest = BLOG_POSTS.filter(p => p.slug !== featured?.slug);

  return (
    <>
      <PageHero
        eyebrow="The Journal"
        title={<>Words on <em className="italic text-maroon-700">craft</em>.</>}
        subtitle="Essays, material studies, and manufacturing notes from the studio behind the world’s most photographed unboxing moments."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Journal' }]}
      />

      {/* Featured hero article */}
      {featured && (
        <section className="pb-16 md:pb-24 bg-ivory">
          <div className="container-lux">
            <BlogHeroCard post={featured} />
          </div>
        </section>
      )}

      {/* Category filter strip */}
      <section className="py-6 border-y hairline bg-ivory sticky top-[112px] z-30 backdrop-blur">
        <div className="container-lux flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="eyebrow shrink-0 mr-2">Filter</span>
          {['All', 'Strategy', 'Craft', 'Trends', 'Guides', 'Materials'].map((c, i) => (
            <button key={c} className={`shrink-0 px-4 py-1.5 rounded-full text-[13px] transition-all ${i === 0 ? 'bg-maroon-700 text-ivory' : 'text-ink/60 hover:text-maroon-700 hover:bg-maroon-700/5'}`}>{c}</button>
          ))}
        </div>
      </section>

      {/* Article grid */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-lux">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-8 gap-y-14 md:gap-y-20">
            {rest.map((post, i) => <BlogCard key={post.slug} post={post} i={i} />)}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 md:py-32 bg-maroon-700 text-ivory">
        <div className="container-lux max-w-3xl text-center">
          <p className="eyebrow text-gold mb-5">Field notes, every other Tuesday</p>
          <h2 className="h-display text-5xl md:text-7xl text-balance mb-8">Written by the <em className="italic text-gold">people who print</em>.</h2>
          <p className="text-[15px] text-ivory/70 max-w-lg mx-auto mb-8">Occasional essays on materials, finishes, unboxing, and the state of the industry. No spam, no course upsells.</p>
          <form className="flex items-center gap-2 max-w-md mx-auto">
            <input placeholder="you@brand.com" className="flex-1 bg-ivory/10 border border-ivory/20 rounded-full px-6 py-3.5 text-[14px] text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold" />
            <button type="button" className="px-6 py-3.5 rounded-full bg-gold text-maroon-900 font-medium hover:bg-gold-light transition-colors">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
