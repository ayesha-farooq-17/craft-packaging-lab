'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const PRODUCTS = [
  { id: 'foil', label: 'Foil Stamping', title: 'Gold that catches the light.', desc: 'Real metallic foil pressed with heat and pressure onto matte or soft-touch stocks. Choose from gold, silver, rose, holographic, or Pantone-matched custom colors.', color: '#5B1020', accent: '#C9A876', badge: 'PMS 465 C' },
  { id: 'emboss', label: 'Embossing', title: 'Tactility you can feel.', desc: 'Sculpted brass dies press your logo, wordmark, or pattern into the paper — registered blind or under foil for a signature finish.', color: '#1A1210', accent: '#FAF8F5', badge: '0.6mm relief' },
  { id: 'spotuv', label: 'Spot UV', title: 'Selective gloss, striking contrast.', desc: 'A precise varnish applied only to targeted areas — logos, illustrations, borders — creating a wet-look shine against a matte laminated background.', color: '#B7526A', accent: '#FAF8F5', badge: 'High-build' },
  { id: 'softtouch', label: 'Soft Touch', title: 'Velvet in your hands.', desc: 'A matte laminate with a suede-like feel that transforms even a simple mailer into a considered, luxury object. Fingerprint-resistant.', color: '#2E4A3D', accent: '#E4B0BA', badge: '1.4 mil' },
];

export default function ProductShowcase() {
  const [active, setActive] = useState(0);
  const current = PRODUCTS[active];

  return (
    <section className="relative py-24 md:py-40 bg-ink text-ivory overflow-hidden">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow mb-5 text-ivory/50">The finishes that make it luxury</p>
            <h2 className="h-display text-5xl md:text-7xl lg:text-[86px] text-balance">
              A vocabulary of<br /><em className="italic text-gold">craft</em>.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ivory/60 max-w-md">
            Move between four signature finishes. Each is applied by hand in our Newark and Rotterdam studios, then quality-checked frame by frame.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 md:gap-10">
          {/* Tabs */}
          <div className="col-span-12 md:col-span-4 flex md:flex-col gap-2 md:gap-1 overflow-x-auto md:overflow-visible no-scrollbar">
            {PRODUCTS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                className={`text-left shrink-0 md:shrink px-5 py-4 md:py-6 rounded-xl border transition-all ${active === i ? 'bg-ivory/[0.06] border-ivory/25' : 'border-ivory/10 hover:border-ivory/20'}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-ivory/50">0{i + 1}</span>
                  {active === i && <span className="h-1.5 w-1.5 rounded-full bg-gold" />}
                </div>
                <div className="font-display text-2xl md:text-3xl font-light">{p.label}</div>
              </button>
            ))}
          </div>

          {/* Preview */}
          <div className="col-span-12 md:col-span-8 relative rounded-3xl overflow-hidden min-h-[440px] md:min-h-[560px]" style={{ background: current.color }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.7 }}
                className="absolute inset-0"
              >
                {/* Faux box artwork */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative" style={{ transform: 'perspective(1200px) rotateX(18deg) rotateY(-22deg)' }}>
                    <div className="w-[280px] h-[200px] md:w-[380px] md:h-[280px] rounded-lg shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]" style={{ background: `linear-gradient(135deg, ${current.color} 0%, ${current.color}dd 100%)` }}>
                      <div className="absolute inset-0 border border-white/10 rounded-lg" />
                      <div className="absolute top-8 left-8 right-8 flex items-center justify-between">
                        <div className="h-[2px] w-14" style={{ background: current.accent }} />
                        <span className="text-[10px] tracking-[0.22em] text-white/50 uppercase">{current.badge}</span>
                      </div>
                      <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 text-center">
                        <div className="font-display text-3xl md:text-5xl italic" style={{ color: current.accent, textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}>Custom</div>
                        <div className="font-display text-lg md:text-xl mt-1" style={{ color: current.accent }}>Packaging Lane</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 pointer-events-none" style={{
                  background: 'radial-gradient(600px 300px at 30% 20%, rgba(255,255,255,0.12), transparent 60%)'
                }} />
              </motion.div>
            </AnimatePresence>

            {/* Copy */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id + 'copy'}
                  initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.5 }}
                >
                  <h3 className="font-display text-3xl md:text-5xl font-light text-ivory max-w-md text-balance mb-3">{current.title}</h3>
                  <p className="text-[14px] md:text-[15px] text-ivory/70 max-w-lg">{current.desc}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <a href="#quote" className="absolute top-6 right-6 md:top-8 md:right-8 flex items-center gap-1.5 px-4 py-2 rounded-full bg-ivory/10 backdrop-blur border border-ivory/20 text-[12px] text-ivory hover:bg-ivory/20 transition-colors">
              Add to project <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
