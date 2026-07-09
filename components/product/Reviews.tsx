'use client';

import { motion } from 'framer-motion';
import { REVIEWS } from '@/lib/product-data';
import { Star, BadgeCheck } from 'lucide-react';

export default function Reviews() {
  return (
    <section className="relative py-24 md:py-32 bg-ivory">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow mb-5">Verified customer reviews</p>
            <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">
              4.9 / 5, <em className="italic text-maroon-700">from 2,400+ orders</em>.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6">
            <div className="flex items-center gap-1 mb-2">
              {Array.from({length:5}).map((_,i)=>(<Star key={i} className="h-5 w-5 fill-gold text-gold" />))}
            </div>
            <p className="text-[15px] text-ink/60">Independently verified via Order-Loop. We never edit or filter reviews.</p>
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-5 [column-fill:_balance]">
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08 }}
              className="break-inside-avoid mb-4 md:mb-5 p-6 md:p-7 rounded-2xl border hairline bg-white"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                  {Array.from({length:r.rating}).map((_,i)=>(<Star key={i} className="h-4 w-4 fill-gold text-gold" />))}
                  {Array.from({length:5-r.rating}).map((_,i)=>(<Star key={i} className="h-4 w-4 text-ink/15" />))}
                </div>
                <div className="flex items-center gap-1 text-[11px] text-maroon-700">
                  <BadgeCheck className="h-3.5 w-3.5" /> Verified
                </div>
              </div>
              <blockquote className="font-display text-lg md:text-xl font-light text-ink leading-[1.4] mb-6">
                &ldquo;{r.body}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-3 pt-5 border-t hairline">
                <div className="h-10 w-10 rounded-full bg-maroon-700 text-ivory flex items-center justify-center font-display text-sm">
                  {r.initials}
                </div>
                <div>
                  <div className="text-[13px] font-medium text-ink">{r.author}</div>
                  <div className="text-[12px] text-ink/50">{r.company}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
