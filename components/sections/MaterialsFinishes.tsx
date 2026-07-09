'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MATERIALS, FINISHES } from '@/lib/site-data';
import { Sparkles, Layers, Zap, Feather, Droplet, Scissors } from 'lucide-react';

const ICONS: Record<string, any> = { sparkles: Sparkles, layers: Layers, zap: Zap, feather: Feather, droplet: Droplet, scissors: Scissors };

export default function MaterialsFinishes() {
  const [tab, setTab] = useState<'materials' | 'finishes'>('materials');

  return (
    <section id="materials" className="relative py-24 md:py-40 bg-ivory">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-8">
            <p className="eyebrow mb-5">Materials · Finishes</p>
            <h2 className="h-display text-5xl md:text-7xl lg:text-[86px] text-ink text-balance">
              The <em className="italic text-maroon-700">library</em>.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:pt-8">
            <div className="inline-flex p-1 bg-ink/[0.04] rounded-full">
              {(['materials', 'finishes'] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`px-5 py-2 text-[13px] rounded-full capitalize transition-all ${tab === t ? 'bg-maroon-700 text-ivory' : 'text-ink/70 hover:text-ink'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'materials' ? (
            <motion.div key="m" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {MATERIALS.map((m, i) => (
                <motion.div
                  key={m.name}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.06 }}
                  className="group relative rounded-2xl overflow-hidden border hairline bg-white"
                >
                  <div className="aspect-[4/5] relative overflow-hidden" style={{
                    background: i === 0 ? 'linear-gradient(135deg, #C9A876 0%, #8B6A3F 100%)'
                      : i === 1 ? 'linear-gradient(135deg, #8B7355 0%, #5C4A38 100%)'
                      : i === 2 ? 'linear-gradient(135deg, #1A1210 0%, #000000 100%)'
                      : 'linear-gradient(135deg, #FAF8F5 0%, #E8E1D5 100%)'
                  }}>
                    {/* Fiber texture */}
                    <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{
                      backgroundImage: `repeating-linear-gradient(${i * 30 + 45}deg, transparent 0 2px, rgba(0,0,0,0.06) 2px 3px)`
                    }} />
                    <div className="absolute top-5 left-5 text-[11px] uppercase tracking-[0.22em] font-medium" style={{ color: i > 1 && i < 3 ? '#FAF8F5' : i === 3 ? '#1A1210' : '#FAF8F5' }}>
                      {m.weight}
                    </div>
                    <div className="absolute bottom-5 right-5 h-9 w-9 rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-45" style={{ background: i === 3 ? '#1A1210' : '#FAF8F5' }}>
                      <span style={{ color: i === 3 ? '#FAF8F5' : '#1A1210' }}>↗</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="font-display text-2xl text-ink font-light mb-2">{m.name}</div>
                    <p className="text-[13px] text-ink/60 leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div key="f" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {FINISHES.map((f, i) => {
                const Icon = ICONS[f.icon] || Sparkles;
                return (
                  <motion.div
                    key={f.name}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.06 }}
                    className="group p-8 rounded-2xl border hairline bg-white hover:bg-maroon-700 hover:border-maroon-700 transition-all duration-500 cursor-pointer"
                  >
                    <div className="h-11 w-11 rounded-full bg-ink/[0.04] group-hover:bg-ivory/10 flex items-center justify-center mb-6 transition-all">
                      <Icon className="h-5 w-5 text-maroon-700 group-hover:text-gold transition-colors" />
                    </div>
                    <div className="font-display text-2xl text-ink group-hover:text-ivory font-light mb-2 transition-colors">{f.name}</div>
                    <p className="text-[13px] text-ink/60 group-hover:text-ivory/70 leading-relaxed transition-colors">{f.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
