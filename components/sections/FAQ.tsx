'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ as FAQ_DATA } from '@/lib/site-data';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 md:py-40 bg-ivory">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow mb-5">Frequently asked</p>
            <h2 className="h-display text-5xl md:text-7xl lg:text-[86px] text-ink text-balance">
              Everything, <em className="italic text-maroon-700">answered</em>.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ink/60 max-w-md">
            Can&apos;t find what you&apos;re looking for? Our packaging engineers are on call — book a 15-minute strategy session.
          </p>
        </div>

        <div className="max-w-4xl mx-auto border-t hairline">
          {FAQ_DATA.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b hairline">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full py-6 md:py-8 flex items-center justify-between gap-8 text-left group"
                >
                  <span className="font-display text-xl md:text-3xl font-light text-ink group-hover:text-maroon-700 transition-colors text-balance">
                    {item.q}
                  </span>
                  <span className="shrink-0 h-9 w-9 rounded-full border hairline flex items-center justify-center group-hover:bg-maroon-700 group-hover:border-maroon-700 group-hover:text-ivory transition-all">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }} className="overflow-hidden"
                    >
                      <p className="pb-6 md:pb-8 pr-16 text-[15px] text-ink/65 leading-relaxed max-w-2xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
