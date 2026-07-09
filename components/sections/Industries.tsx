'use client';

import { motion } from 'framer-motion';
import { INDUSTRIES } from '@/lib/site-data';

export default function Industries() {
  return (
    <section id="industries" className="relative py-24 md:py-40 bg-ivory">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow mb-5">Industries we quietly define</p>
            <h2 className="h-display text-5xl md:text-7xl lg:text-[86px] text-ink text-balance">
              We&apos;re the studio behind the shelf.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ink/60 max-w-md">
            From bootstrap D2C launches to Fortune 500 rebrands, we&apos;ve engineered packaging across every vertical that lives on a shelf, in a mailer, or on a doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t hairline">
          {INDUSTRIES.map((ind, i) => (
            <motion.a
              href="#"
              key={ind.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.08 }}
              className={`group py-8 md:py-10 px-1 md:px-6 border-b hairline flex items-center justify-between hover:pl-4 md:hover:pl-8 transition-all duration-500 ${i % 2 === 0 ? 'md:border-r' : ''}`}
            >
              <div className="flex items-baseline gap-6 md:gap-10">
                <span className="text-[11px] uppercase tracking-[0.22em] text-ink/40">0{i + 1}</span>
                <span className="font-display text-2xl md:text-4xl font-light text-ink group-hover:text-maroon-700 transition-colors">{ind.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden md:inline text-[12px] text-ink/50">{ind.count}</span>
                <span className="h-[1px] w-6 md:w-10 bg-ink/20 group-hover:w-16 md:group-hover:w-24 group-hover:bg-maroon-700 transition-all duration-500" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
