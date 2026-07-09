'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Calendar, Clock, ArrowUpRight, Share2, ChevronRight, BadgeCheck } from 'lucide-react';
import type { BlogPost } from '@/lib/content';
import { BLOG_POSTS } from '@/lib/content';

export default function BlogArticle({ post }: { post: BlogPost }) {
  const [activeId, setActiveId] = useState(post.content[0]?.id || '');
  const articleRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActiveId(e.target.id); });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    post.content.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [post.content]);

  const related = BLOG_POSTS.filter(p => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      {/* Reading progress bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-[3px] bg-maroon-700 z-50 origin-left" style={{ scaleX: width }} />

      {/* Article hero */}
      <article ref={articleRef}>
        <section className="relative isolate overflow-hidden" style={{ background: `linear-gradient(135deg, ${post.hero.color1} 0%, ${post.hero.color2} 100%)` }}>
          <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(900px 500px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
          {post.hero.motif === 'foil' && <div className="absolute inset-0 opacity-40" style={{ background: 'repeating-linear-gradient(115deg, transparent 0 24px, rgba(255,255,255,0.06) 24px 25px)' }} />}

          <div className="container-lux relative pt-8 pb-24 md:pb-32 text-ivory">
            <nav className="flex items-center gap-2 text-[12px] mb-10 text-ivory/70">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3 opacity-40" />
              <Link href="/blog" className="hover:text-gold transition-colors">Journal</Link>
              <ChevronRight className="h-3 w-3 opacity-40" />
              <span className="text-ivory">{post.category}</span>
            </nav>

            <div className="max-w-4xl pt-6 md:pt-12">
              <div className="flex items-center gap-3 text-[12px] text-ivory/70 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory/10 border border-ivory/20">{post.category}</span>
                <span className="inline-flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {post.publishedAt}</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="h-3 w-3" /> {post.readMinutes} min read</span>
              </div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 0.61, 0.36, 1] }}
                className="h-display text-5xl md:text-7xl lg:text-[92px] text-balance leading-[0.98]">{post.title}</motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="mt-8 text-[17px] md:text-[20px] font-display italic text-ivory/85 max-w-2xl leading-[1.4]">
                {post.excerpt}
              </motion.p>
              <div className="mt-10 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-gold text-maroon-900 flex items-center justify-center font-display text-base">{post.author.initials}</div>
                <div>
                  <div className="text-[14px] font-medium text-ivory">{post.author.name}</div>
                  <div className="text-[12px] text-ivory/60">{post.author.role}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article body with sticky TOC */}
        <section className="py-16 md:py-24 bg-ivory">
          <div className="container-lux">
            <div className="grid grid-cols-12 gap-8 lg:gap-12">
              {/* Sticky TOC */}
              <aside className="hidden lg:block col-span-3">
                <div className="sticky top-32">
                  <p className="eyebrow mb-5">On this page</p>
                  <ul className="space-y-1 border-l hairline">
                    {post.content.map((s, i) => {
                      const active = activeId === s.id;
                      return (
                        <li key={s.id}>
                          <a href={`#${s.id}`} className={`block pl-4 -ml-[1px] py-1.5 text-[13px] transition-all border-l-2 ${active ? 'border-maroon-700 text-maroon-800 font-medium' : 'border-transparent text-ink/50 hover:text-ink hover:border-ink/20'}`}>
                            <span className="opacity-40 mr-2 tabular-nums">0{i + 1}</span>{s.heading}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-8 pt-6 border-t hairline flex items-center gap-3">
                    <button className="h-9 w-9 rounded-full border hairline hover:border-maroon-700 hover:text-maroon-700 flex items-center justify-center transition-colors" aria-label="Share"><Share2 className="h-3.5 w-3.5" /></button>
                    <span className="text-[11px] text-ink/50">Share article</span>
                  </div>
                </div>
              </aside>

              {/* Body */}
              <div className="col-span-12 lg:col-span-9">
                <div className="max-w-3xl prose-lux">
                  {post.content.map((section, i) => (
                    <motion.section
                      key={section.id} id={section.id}
                      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8 }}
                      className="mb-14 scroll-mt-32"
                    >
                      <div className="flex items-baseline gap-4 mb-6">
                        <span className="font-display italic text-lg text-maroon-700">0{i + 1}</span>
                        <h2 className="font-display text-3xl md:text-4xl text-ink font-light leading-[1.1] text-balance">{section.heading}</h2>
                      </div>
                      {section.body.map((p, j) => (
                        <p key={j} className="text-[16px] md:text-[17px] text-ink/75 leading-[1.75] mb-5 text-pretty">{p}</p>
                      ))}
                      {i === 1 && (
                        <figure className="my-10">
                          <div className="aspect-[16/9] rounded-2xl overflow-hidden relative" style={{ background: `linear-gradient(135deg, ${post.hero.color1} 0%, ${post.hero.color2} 100%)` }}>
                            <div className="absolute inset-0 opacity-25 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(700px 300px at 30% 20%, rgba(255,255,255,0.5), transparent 60%)' }} />
                            <div className="absolute inset-0 flex items-center justify-center gap-6">
                              {[0.9, 1.1, 0.85].map((s, k) => (
                                <div key={k} className="bg-white/10 backdrop-blur border border-white/15 rounded-md" style={{ width: `${s * 90}px`, height: `${s * 120}px`, transform: `perspective(300px) rotateX(15deg) rotateY(${-8 + k * 8}deg)` }}>
                                  <div className="h-1 mt-3 mx-3 bg-gold/70 rounded" />
                                </div>
                              ))}
                            </div>
                          </div>
                          <figcaption className="mt-3 text-[12px] text-ink/50 italic">Fig. 0{i+1} — A material study, hand-photographed in our Newark studio.</figcaption>
                        </figure>
                      )}
                      {i === 2 && (
                        <blockquote className="my-10 border-l-2 border-maroon-700 pl-6 py-2">
                          <p className="font-display italic text-2xl md:text-3xl text-ink leading-[1.3] text-balance mb-3">&ldquo;A single premium finish upgrade delivered on time returns 4–22% on average.&rdquo;</p>
                          <cite className="not-italic text-[12px] text-ink/50">— Package Insights 2023 Industry Report</cite>
                        </blockquote>
                      )}
                    </motion.section>
                  ))}

                  {/* Tags */}
                  <div className="mt-14 pt-8 border-t hairline flex flex-wrap items-center gap-2">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-ink/50 mr-2">Tags</span>
                    {post.tags.map(t => (
                      <span key={t} className="px-3 py-1 rounded-full bg-maroon-700/5 border border-maroon-700/15 text-[12px] text-maroon-800">{t}</span>
                    ))}
                  </div>

                  {/* Author card */}
                  <div className="mt-14 p-8 rounded-2xl bg-white border hairline flex flex-col md:flex-row items-start gap-6">
                    <div className="h-16 w-16 rounded-full bg-maroon-700 text-ivory flex items-center justify-center font-display text-xl shrink-0">{post.author.initials}</div>
                    <div>
                      <div className="flex items-center gap-2 mb-1"><span className="font-display text-2xl text-ink">{post.author.name}</span><BadgeCheck className="h-4 w-4 text-maroon-700" /></div>
                      <div className="text-[13px] text-ink/50 mb-3">{post.author.role}</div>
                      <p className="text-[14px] text-ink/70 leading-relaxed max-w-lg">Fifteen years in packaging design across US and EU studios. Writes on materials, brand strategy, and the economics of manufacturing.</p>
                    </div>
                  </div>

                  {/* Newsletter inline */}
                  <div className="mt-8 p-8 rounded-2xl bg-maroon-700 text-ivory">
                    <p className="eyebrow text-gold mb-3">Get the next essay</p>
                    <div className="font-display text-2xl md:text-3xl mb-4 leading-tight">Every other Tuesday, in your inbox.</div>
                    <form className="flex items-center gap-2">
                      <input placeholder="you@brand.com" className="flex-1 bg-ivory/10 border border-ivory/20 rounded-full px-5 py-3 text-[13px] text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold" />
                      <button type="button" className="px-5 py-3 rounded-full bg-gold text-maroon-900 text-[13px] font-medium hover:bg-gold-light transition-colors">Subscribe</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related */}
        <section className="py-16 md:py-24 bg-ivory-200">
          <div className="container-lux">
            <div className="flex items-baseline justify-between mb-10">
              <h2 className="font-display text-3xl md:text-5xl font-light text-ink">Related essays</h2>
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-[13px] text-maroon-700 hover:text-maroon-900">All essays <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map(r => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="group">
                  <div className="aspect-[5/4] rounded-2xl overflow-hidden mb-4 relative" style={{ background: `linear-gradient(135deg, ${r.hero.color1} 0%, ${r.hero.color2} 100%)` }}>
                    <div className="absolute inset-0 opacity-25 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(400px 250px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 text-[10px] tracking-[0.22em] uppercase text-ivory">{r.category}</span>
                  </div>
                  <div className="text-[12px] text-ink/50 mb-2">{r.publishedAt} · {r.readMinutes} min</div>
                  <h3 className="font-display text-xl md:text-2xl text-ink leading-tight group-hover:text-maroon-700 transition-colors text-balance">{r.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
