'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { PRODUCT_FAQ } from '@/lib/product-data';

export default function ProductFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-24 md:py-32 bg-ivory">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-14 md:mb-16">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow mb-5">Product FAQ</p>
            <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">
              Frequently <em className="italic text-maroon-700">specified</em>.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ink/60 max-w-md">
            The specifics we get asked about most. For anything else, our packaging engineers are on call.
          </p>
        </div>

        <div className="max-w-4xl mx-auto border-t hairline">
          {PRODUCT_FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b hairline">
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full py-6 md:py-8 flex items-center justify-between gap-8 text-left group">
                  <span className="font-display text-lg md:text-2xl font-light text-ink group-hover:text-maroon-700 transition-colors text-balance">{item.q}</span>
                  <span className="shrink-0 h-9 w-9 rounded-full border hairline flex items-center justify-center group-hover:bg-maroon-700 group-hover:border-maroon-700 group-hover:text-ivory transition-all">
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.4 }}>
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </motion.span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }} className="overflow-hidden">
                      <p className="pb-6 md:pb-8 pr-16 text-[15px] text-ink/65 leading-relaxed max-w-2xl">{item.a}</p>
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
