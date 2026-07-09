'use client';

import { motion } from 'framer-motion';
import { RELATED } from '@/lib/product-data';
import { ArrowUpRight } from 'lucide-react';

export default function RelatedProducts() {
  return (
    <section className="relative py-24 md:py-32 bg-ivory-200">
      <div className="container-lux">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="eyebrow mb-5">You may also like</p>
            <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">
              <em className="italic text-maroon-700">Related</em> packaging.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] text-ink/60 md:text-right md:pb-3">
            Complete your brand system — pair candle dust covers with soap, lip balm, or diffuser packaging.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
          {RELATED.map((p, i) => (
            <motion.a
              key={p.slug}
              href="#"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-maroon-700 to-maroon-900 relative overflow-hidden mb-3">
                <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(400px 200px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-20 md:w-20 md:h-24 bg-white/10 backdrop-blur-sm border border-white/15 rounded transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3" style={{ transform: 'perspective(300px) rotateX(15deg) rotateY(-12deg)' }}>
                    <div className="absolute inset-x-2 top-1.5 h-0.5 bg-gold/70" />
                  </div>
                </div>
                <div className="absolute top-3 right-3 h-7 w-7 rounded-full bg-ivory/10 backdrop-blur border border-ivory/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="h-3.5 w-3.5 text-ivory" />
                </div>
              </div>
              <div className="font-display text-[15px] md:text-lg text-ink group-hover:text-maroon-700 transition-colors leading-tight">{p.name}</div>
              <div className="text-[12px] text-ink/50 mt-1">from {p.priceFrom}/unit</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
