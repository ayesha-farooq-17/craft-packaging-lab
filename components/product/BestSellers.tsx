'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { BESTSELLERS } from '@/lib/product-data';
import { ArrowUpRight, ArrowLeft, ArrowRight, Eye } from 'lucide-react';

export default function BestSellers() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'l' | 'r') => {
    if (!scrollerRef.current) return;
    const step = 380;
    scrollerRef.current.scrollBy({ left: dir === 'l' ? -step : step, behavior: 'smooth' });
  };

  return (
    <section className="relative py-24 md:py-32 bg-ivory">
      <div className="container-lux">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="eyebrow mb-5">Best sellers</p>
            <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">
              Candle box <em className="italic text-maroon-700">favorites</em>.
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => scroll('l')} className="h-11 w-11 rounded-full border hairline hover:border-maroon-700 hover:text-maroon-700 transition-colors flex items-center justify-center" aria-label="Scroll left">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button onClick={() => scroll('r')} className="h-11 w-11 rounded-full border hairline hover:border-maroon-700 hover:text-maroon-700 transition-colors flex items-center justify-center" aria-label="Scroll right">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div ref={scrollerRef} className="overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory">
        <div className="flex gap-4 md:gap-5 px-6 md:pl-[max(1.5rem,calc((100vw-1360px)/2+2.5rem))] pr-6">
          {BESTSELLERS.map((p, i) => (
            <motion.a
              key={p.slug}
              href="#"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: i * 0.05 }}
              whileHover={{ y: -8, rotateY: -3, rotateX: 2 }}
              style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
              className={`snap-start shrink-0 w-[300px] md:w-[360px] group relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-br ${p.gradient}`}
            >
              <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(600px 300px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />

              {/* faux box */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-3">
                  <div className="w-40 h-52 bg-white/10 backdrop-blur-sm border border-white/15 rounded-md shadow-2xl relative" style={{ transform: 'perspective(400px) rotateX(15deg) rotateY(-14deg)' }}>
                    <div className="absolute inset-x-4 top-3 h-1 bg-gold/70 rounded" />
                    <div className="absolute bottom-5 left-4 right-4 h-2 bg-white/20 rounded" />
                  </div>
                </div>
              </div>

              <div className="absolute inset-x-6 top-6 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-ivory/10 backdrop-blur border border-ivory/20 text-[10px] uppercase tracking-[0.18em] text-ivory">{p.tag}</span>
                <span className="opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory/95 text-maroon-800 text-[11px]"><Eye className="h-3 w-3" /> Quick view</span>
              </div>

              <div className="absolute inset-x-6 bottom-6 text-ivory">
                <div className="font-display text-2xl md:text-3xl font-light leading-[1.05] mb-2">{p.name}</div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] opacity-70">From $0.42/unit</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70 group-hover:opacity-100 group-hover:rotate-12 transition-all" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
