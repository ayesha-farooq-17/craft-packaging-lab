'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ADDONS } from '@/lib/product-data';
import { Plus, Check } from 'lucide-react';

export default function AddOns({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const toggle = (k: string) => {
    onChange(value.includes(k) ? value.filter((v) => v !== k) : [...value, k]);
  };

  return (
    <section id="addons" className="relative py-24 md:py-32 bg-ivory-200">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow mb-5">Elevate with finishes</p>
            <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">
              Layer the <em className="italic text-maroon-700">details</em>.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ink/60 max-w-md">
            Combine multiple finishes on a single design. Foil under emboss, spot UV on soft-touch — our team advises on print order.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {ADDONS.map((addon, i) => {
            const isActive = value.includes(addon.key);
            return (
              <motion.button
                key={addon.key}
                onClick={() => toggle(addon.key)}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.04 }}
                whileHover={{ y: -4 }}
                className={`relative text-left p-6 rounded-2xl border-2 transition-all overflow-hidden ${isActive ? 'border-maroon-700 bg-maroon-700 text-ivory' : 'border-ink/10 bg-white text-ink hover:border-ink/25'}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`h-9 w-9 rounded-full flex items-center justify-center transition-all ${isActive ? 'bg-gold text-maroon-900' : 'bg-ink/5 text-ink/60'}`}>
                    <AnimatePresence mode="wait">
                      {isActive ? (
                        <motion.span key="c" initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} exit={{ scale: 0 }}>
                          <Check className="h-4 w-4" />
                        </motion.span>
                      ) : (
                        <motion.span key="p" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                          <Plus className="h-4 w-4" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <span className={`text-[11px] tabular-nums ${isActive ? 'text-ivory/70' : 'text-ink/40'}`}>{addon.price}</span>
                </div>
                <div className="font-display text-xl font-light mb-1.5">{addon.label}</div>
                <p className={`text-[13px] leading-relaxed ${isActive ? 'text-ivory/75' : 'text-ink/55'}`}>{addon.desc}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
