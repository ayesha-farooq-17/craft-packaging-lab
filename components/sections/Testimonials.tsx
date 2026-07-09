'use client';

import { motion } from 'framer-motion';
import { TESTIMONIALS } from '@/lib/site-data';

export default function Testimonials() {
  return (
    <section className="relative py-24 md:py-40 bg-ivory">
      <div className="container-lux">
        <div className="mb-14 md:mb-20">
          <p className="eyebrow mb-5">Kind words</p>
          <h2 className="h-display text-5xl md:text-7xl lg:text-[86px] text-ink text-balance max-w-4xl">
            Founders and their <em className="italic text-maroon-700">packaging</em>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className={`relative p-8 md:p-10 rounded-2xl border hairline ${i === 1 ? 'bg-maroon-700 text-ivory md:mt-8' : 'bg-white'}`}
            >
              <div className={`font-display italic text-6xl absolute top-4 left-6 ${i === 1 ? 'text-gold' : 'text-maroon-700/30'}`}>&ldquo;</div>
              <blockquote className={`relative font-display text-xl md:text-2xl font-light leading-[1.35] mt-8 mb-8 ${i === 1 ? 'text-ivory' : 'text-ink'}`}>
                {t.quote}
              </blockquote>
              <figcaption className={`flex items-center gap-4 pt-6 border-t ${i === 1 ? 'border-ivory/15' : 'hairline'}`}>
                <div className={`h-10 w-10 rounded-full flex items-center justify-center font-display text-lg ${i === 1 ? 'bg-gold text-maroon-900' : 'bg-maroon-700 text-ivory'}`}>
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className={`text-[14px] font-medium ${i === 1 ? 'text-ivory' : 'text-ink'}`}>{t.author}</div>
                  <div className={`text-[12px] ${i === 1 ? 'text-ivory/60' : 'text-ink/50'}`}>{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
