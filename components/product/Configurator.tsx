'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { SIZES, QUANTITIES, PRINTING, type ProductConfig, type PrintingKey } from '@/lib/product-data';
import { Check } from 'lucide-react';

export default function Configurator({ config, onChange }: {
  config: ProductConfig;
  onChange: (patch: Partial<ProductConfig>) => void;
}) {
  return (
    <section id="configure" className="relative py-24 md:py-32 bg-ink text-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-40" style={{
        background: 'radial-gradient(1000px 500px at 20% 0%, rgba(91,16,32,0.4), transparent 60%), radial-gradient(800px 400px at 80% 100%, rgba(201,168,118,0.12), transparent 60%)'
      }} />

      <div className="container-lux relative">
        <div className="grid grid-cols-12 gap-6 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow text-gold mb-5">Configure your order</p>
            <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-balance">
              Build it, <em className="italic text-gold">live</em>.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ivory/70 max-w-md">
            Every selection instantly updates the 3D preview and live pricing above. No forms, no waiting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Size */}
          <div>
            <div className="flex items-baseline justify-between mb-5">
              <h3 className="font-display text-2xl font-light">Dimensions</h3>
              <span className="text-[11px] uppercase tracking-[0.18em] text-ivory/40">L × W × H</span>
            </div>
            <div className="space-y-2">
              {SIZES.map((s) => {
                const isActive = config.size === s.key;
                return (
                  <button key={s.key} onClick={() => onChange({ size: s.key })}
                    className={`w-full text-left flex items-center justify-between px-5 py-4 rounded-xl border transition-all ${isActive ? 'bg-maroon-700 border-maroon-700' : 'border-ivory/10 hover:border-ivory/25'}`}>
                    <div>
                      <div className="text-[15px] font-medium">{s.label}</div>
                      <div className={`text-[12px] ${isActive ? 'text-ivory/70' : 'text-ivory/50'}`}>{s.use}</div>
                    </div>
                    {isActive && <Check className="h-4 w-4 text-gold" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <div className="flex items-baseline justify-between mb-5">
              <h3 className="font-display text-2xl font-light">Quantity</h3>
              <span className="text-[11px] uppercase tracking-[0.18em] text-ivory/40">Units</span>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-5">
              {QUANTITIES.map((q) => {
                const isActive = config.quantity === q;
                return (
                  <button key={q} onClick={() => onChange({ quantity: q })}
                    className={`px-3 py-3 rounded-xl border text-[14px] font-medium transition-all ${isActive ? 'bg-maroon-700 border-maroon-700' : 'border-ivory/10 hover:border-ivory/25 text-ivory/80'}`}>
                    {q.toLocaleString()}
                  </button>
                );
              })}
            </div>
            <div className="mt-6">
              <label className="block text-[12px] uppercase tracking-[0.18em] text-ivory/40 mb-3">Custom qty ({config.quantity.toLocaleString()})</label>
              <input type="range" min={100} max={10000} step={50} value={config.quantity}
                onChange={(e) => onChange({ quantity: parseInt(e.target.value) })}
                className="w-full accent-gold" />
              <div className="flex justify-between text-[11px] text-ivory/40 mt-1.5 tabular-nums">
                <span>100</span><span>10,000</span>
              </div>
            </div>
            <label className="mt-6 flex items-center gap-3 cursor-pointer group">
              <div className={`h-5 w-9 rounded-full transition-colors relative ${config.windowCut ? 'bg-gold' : 'bg-ivory/15'}`}>
                <motion.div layout className={`absolute top-0.5 h-4 w-4 rounded-full bg-ivory transition-all ${config.windowCut ? 'left-4' : 'left-0.5'}`} />
              </div>
              <input type="checkbox" className="sr-only" checked={config.windowCut} onChange={(e) => onChange({ windowCut: e.target.checked })} />
              <span className="text-[14px]">Add window cut-out</span>
            </label>
          </div>

          {/* Printing */}
          <div>
            <div className="flex items-baseline justify-between mb-5">
              <h3 className="font-display text-2xl font-light">Printing</h3>
              <span className="text-[11px] uppercase tracking-[0.18em] text-ivory/40">Method</span>
            </div>
            <div className="space-y-2">
              {PRINTING.map((p) => {
                const isActive = config.printing === p.key;
                const disabled = config.quantity < p.minQty;
                return (
                  <button key={p.key} onClick={() => !disabled && onChange({ printing: p.key as PrintingKey })}
                    disabled={disabled}
                    className={`w-full text-left px-5 py-4 rounded-xl border transition-all ${isActive ? 'bg-maroon-700 border-maroon-700' : disabled ? 'border-ivory/5 opacity-40 cursor-not-allowed' : 'border-ivory/10 hover:border-ivory/25'}`}>
                    <div className="flex items-baseline justify-between">
                      <div className="text-[15px] font-medium">{p.label}</div>
                      {isActive && <Check className="h-4 w-4 text-gold" />}
                    </div>
                    <div className={`text-[12px] mt-1 ${isActive ? 'text-ivory/70' : 'text-ivory/50'}`}>{p.desc}</div>
                    {disabled && <div className="text-[10px] mt-1 text-gold/80">Min {p.minQty} units</div>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
