'use client';

import { motion } from 'framer-motion';
import { FEATURES } from '@/lib/product-data';
import { Shield, Printer, Leaf, Utensils, Sparkles, Pen, Zap, Truck } from 'lucide-react';

const ICONS: Record<string, any> = { shield: Shield, printer: Printer, leaf: Leaf, utensils: Utensils, sparkles: Sparkles, pen: Pen, zap: Zap, truck: Truck };

export default function ProductFeatures() {
  return (
    <section className="relative py-24 md:py-32 bg-ivory">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow mb-5">Why choose this product</p>
            <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">
              Eight reasons brands<br />return, <em className="italic text-maroon-700">every time</em>.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ink/60 max-w-md">
            Considered detailing, sustainable substrates, and hand-finished quality control on every batch. This is what makes packaging worth the premium.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {FEATURES.map((f, i) => {
            const Icon = ICONS[f.icon] || Sparkles;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: (i % 4) * 0.06, ease: [0.22, 0.61, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative p-7 rounded-2xl border hairline bg-white hover:bg-maroon-700 transition-colors duration-500 cursor-default overflow-hidden"
              >
                <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-maroon-700/[0.03] group-hover:bg-gold/10 transition-all" />
                <div className="relative">
                  <div className="h-11 w-11 rounded-full bg-ink/[0.04] group-hover:bg-ivory/10 flex items-center justify-center mb-5 transition-colors">
                    <Icon className="h-5 w-5 text-maroon-700 group-hover:text-gold transition-colors" />
                  </div>
                  <div className="font-display text-xl md:text-2xl text-ink group-hover:text-ivory font-light mb-2 transition-colors">{f.title}</div>
                  <p className="text-[13px] text-ink/60 group-hover:text-ivory/70 leading-relaxed transition-colors">{f.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
