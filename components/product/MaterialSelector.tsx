'use client';

import { motion } from 'framer-motion';
import { MATERIALS, type MaterialKey } from '@/lib/product-data';
import { Check } from 'lucide-react';

export default function MaterialSelector({ value, onChange }: { value: MaterialKey; onChange: (k: MaterialKey) => void }) {
  const list = Object.values(MATERIALS);
  const active = MATERIALS[value];

  return (
    <section id="material" className="relative py-24 md:py-32 bg-ivory">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow mb-5">Choose your material</p>
            <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">
              The <em className="italic text-maroon-700">substrate</em> defines the story.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ink/60 max-w-md">
            Every material transforms how your candle box feels, smells, and photographs. Select one to preview it on the 3D model above.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {list.map((m, i) => {
            const isActive = m.key === value;
            return (
              <motion.button
                key={m.key}
                onClick={() => onChange(m.key)}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className={`relative text-left rounded-2xl overflow-hidden border-2 transition-all ${isActive ? 'border-maroon-700 shadow-[0_20px_50px_-20px_rgba(91,16,32,0.4)]' : 'border-ink/8 hover:border-ink/20'}`}
              >
                <div className="aspect-[4/3] relative" style={{
                  background: m.key === 'kraft' ? 'linear-gradient(135deg,#C9A876 0%,#8B6A3F 100%)'
                    : m.key === 'rigid' ? 'linear-gradient(135deg,#5B1020 0%,#2E0710 100%)'
                    : m.key === 'corrugated' ? 'linear-gradient(135deg,#8B7355 0%,#5C4A38 100%)'
                    : 'linear-gradient(135deg,#FAF8F5 0%,#E8E1D5 100%)'
                }}>
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{
                    backgroundImage: `repeating-linear-gradient(${i * 30 + 45}deg, transparent 0 2px, rgba(0,0,0,0.06) 2px 3px)`
                  }} />
                  {isActive && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-4 right-4 h-8 w-8 rounded-full bg-maroon-700 text-ivory flex items-center justify-center shadow-lg">
                      <Check className="h-4 w-4" />
                    </motion.div>
                  )}
                  <div className="absolute bottom-3 left-4 text-[11px] uppercase tracking-[0.2em]" style={{ color: m.key === 'coated' ? '#1A1210' : '#FAF8F5' }}>{m.weight}</div>
                </div>
                <div className={`p-5 ${isActive ? 'bg-maroon-50' : 'bg-white'} transition-colors`}>
                  <div className="flex items-baseline justify-between mb-2">
                    <div className="font-display text-2xl text-ink font-light">{m.name}</div>
                    <div className="text-[11px] text-ink/40 tabular-nums">eco {m.ecoScore}/100</div>
                  </div>
                  <p className="text-[13px] text-ink/60 leading-relaxed line-clamp-3">{m.description}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active material benefits */}
        <motion.div key={active.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10 flex flex-wrap gap-2">
          {active.benefits.map((b) => (
            <span key={b} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-maroon-700/5 border border-maroon-700/15 text-[13px] text-maroon-800">
              <Check className="h-3.5 w-3.5" /> {b}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
