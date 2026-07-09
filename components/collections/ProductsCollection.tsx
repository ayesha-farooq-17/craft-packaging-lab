'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { COLLECTIONS } from '@/lib/content';
import PageHero from '@/components/shared/PageHero';
import { ArrowUpRight } from 'lucide-react';

export default function ProductsCollection() {
  return (
    <>
      <PageHero
        eyebrow="The full catalog"
        title={<>Every category, <em className="italic text-maroon-700">reimagined</em>.</>}
        subtitle="Ten packaging categories, hundreds of custom SKUs, one uncompromising standard."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Products' }]}
      />

      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-lux">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {COLLECTIONS.map((c, i) => (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.06 }}
                whileHover={{ y: -6 }}
              >
                <Link href={c.slug === 'rigid-boxes' ? '/products/rigid-boxes' : '/products'} className="group block relative rounded-2xl overflow-hidden aspect-[4/5]" style={{ background: `linear-gradient(135deg, ${c.c1} 0%, ${c.c2} 100%)` }}>
                  <div className="absolute inset-0 opacity-25 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(600px 350px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-3">
                      <div className="w-40 h-52 bg-white/10 backdrop-blur-sm border border-white/15 rounded-md shadow-2xl relative" style={{ transform: 'perspective(500px) rotateX(15deg) rotateY(-14deg)' }}>
                        <div className="absolute inset-x-4 top-4 h-1 bg-gold/70 rounded" />
                        <div className="absolute inset-x-4 bottom-6 h-2 bg-white/20 rounded" />
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-ivory">
                    <span className="text-[11px] tracking-[0.24em] uppercase opacity-70">0{i + 1}</span>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-ivory/10 backdrop-blur border border-ivory/20 text-[10px] tracking-[0.2em] uppercase">{c.count} SKUs</span>
                      <span className="h-8 w-8 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"><ArrowUpRight className="h-3.5 w-3.5" /></span>
                    </div>
                  </div>
                  <div className="absolute inset-x-6 bottom-6 text-ivory">
                    <div className="font-display text-3xl md:text-4xl font-light leading-[0.95] mb-2">{c.name}</div>
                    <p className="text-[13px] opacity-70 line-clamp-2 max-w-xs">{c.desc}</p>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-[12px] opacity-80 group-hover:opacity-100 group-hover:gap-2.5 transition-all">Explore collection <ArrowUpRight className="h-3.5 w-3.5" /></div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-maroon-700 text-ivory">
        <div className="container-lux text-center max-w-3xl">
          <p className="eyebrow text-gold mb-6">Can’t find what you need?</p>
          <h2 className="h-display text-5xl md:text-7xl mb-8 text-balance">We build <em className="italic text-gold">anything</em>.</h2>
          <p className="text-[15px] md:text-[16px] text-ivory/70 mb-10 max-w-xl mx-auto">Bespoke die-lines, unusual materials, sculptural forms. If you can dream it, our engineers can print it.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-ivory text-maroon-800 hover:bg-white transition-colors">
            <span className="text-[14px] font-medium">Talk to an engineer</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
