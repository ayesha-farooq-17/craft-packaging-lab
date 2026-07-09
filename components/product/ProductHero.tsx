'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { ArrowUpRight, Move3d, ShieldCheck, Truck, Zap } from 'lucide-react';
import { type ProductConfig, estimatePrice } from '@/lib/product-data';

const ProductHero3D = dynamic(() => import('./ProductHero3D'), { ssr: false, loading: () => null });

export default function ProductHero({ config, scrollRef }: { config: ProductConfig; scrollRef: React.MutableRefObject<number> }) {
  const price = estimatePrice(config);

  return (
    <section className="relative isolate overflow-hidden bg-ivory maroon-gradient">
      {/* Breadcrumb */}
      <div className="container-lux pt-8 pb-4">
        <nav className="flex items-center gap-2 text-[12px] text-ink/50">
          <a href="/" className="hover:text-maroon-700 transition-colors">Home</a>
          <span className="opacity-40">/</span>
          <a href="#" className="hover:text-maroon-700 transition-colors">Products</a>
          <span className="opacity-40">/</span>
          <span className="text-ink">Candle Dust Covers</span>
        </nav>
      </div>

      <div className="container-lux pb-16 md:pb-24">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left: 3D showcase */}
          <div className="col-span-12 lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 0.61, 0.36, 1] }}
              className="relative aspect-square md:aspect-[5/6] rounded-3xl overflow-hidden bg-gradient-to-br from-ivory-200 to-ivory"
            >
              <div className="absolute inset-0">
                <ProductHero3D material={config.material} addons={config.addons} windowCut={config.windowCut} scrollProgress={scrollRef} allowRotate />
              </div>
              <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-full bg-ivory/70 backdrop-blur border hairline text-[11px] tracking-[0.2em] uppercase text-ink/70">
                <Move3d className="h-3 w-3" /> Drag to inspect
              </div>
              <div className="pointer-events-none absolute bottom-5 right-5 flex flex-col gap-1 text-right">
                <span className="text-[10px] uppercase tracking-[0.24em] text-ink/40">Reference</span>
                <span className="font-display italic text-2xl text-maroon-700">Candle Cover ° 04</span>
              </div>
            </motion.div>

            {/* Trust stripe */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}
              className="mt-6 grid grid-cols-3 gap-3"
            >
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border hairline">
                <Truck className="h-5 w-5 text-maroon-700 shrink-0" />
                <div className="text-[12px] leading-tight"><span className="text-ink font-medium">Free shipping</span><br /><span className="text-ink/50">on 500+ units</span></div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border hairline">
                <Zap className="h-5 w-5 text-maroon-700 shrink-0" />
                <div className="text-[12px] leading-tight"><span className="text-ink font-medium">8-day turnaround</span><br /><span className="text-ink/50">rush avail. in 4</span></div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border hairline">
                <ShieldCheck className="h-5 w-5 text-maroon-700 shrink-0" />
                <div className="text-[12px] leading-tight"><span className="text-ink font-medium">Money-back</span><br /><span className="text-ink/50">quality promise</span></div>
              </div>
            </motion.div>
          </div>

          {/* Right: Product info */}
          <div className="col-span-12 lg:col-span-5 lg:pl-6 lg:pt-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1 }}>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-700 text-ivory text-[11px] tracking-[0.16em] uppercase font-medium">Best Seller</span>
                <span className="text-[12px] text-ink/50">SKU CDC-04 · Custom Candle Dust Covers</span>
              </div>
              <h1 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance mb-6">
                Candle Dust <em className="italic text-maroon-700">Covers</em>.
              </h1>
              <p className="text-[15px] md:text-[16px] leading-[1.7] text-ink/70 max-w-lg text-pretty">
                A precision-engineered rigid cover designed to shield luxury candles from dust, sunlight, and fingerprints — while doubling as a signature unboxing moment for your brand.
              </p>
            </motion.div>

            {/* Price card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.25 }}
              className="mt-8 p-6 md:p-7 rounded-2xl bg-white border hairline shadow-[0_20px_60px_-20px_rgba(91,16,32,0.15)]"
            >
              <div className="flex items-baseline justify-between mb-2">
                <div className="text-[12px] uppercase tracking-[0.22em] text-ink/50">Live estimate</div>
                <div className="text-[11px] text-ink/50">{config.quantity} units · {config.material}</div>
              </div>
              <div className="flex items-baseline gap-3 mb-4">
                <div className="font-display text-5xl md:text-6xl font-light text-maroon-700 tabular-nums">${price.unit.toFixed(2)}</div>
                <div className="text-ink/50">/ unit</div>
              </div>
              <div className="flex items-baseline gap-2 pb-5 border-b hairline">
                <span className="text-[13px] text-ink/60">Order total</span>
                <span className="font-medium text-ink tabular-nums text-lg">${price.total.toFixed(2)}</span>
              </div>
              <div className="mt-5 flex flex-col gap-2">
                <a href="#quote" className="btn-shine group inline-flex items-center justify-between px-6 py-4 rounded-full bg-maroon-700 text-ivory hover:bg-maroon-800 transition-colors">
                  <span className="text-[14px] font-medium">Get Instant Quote</span>
                  <ArrowUpRight className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                </a>
                <a href="#quote" className="inline-flex items-center justify-between px-6 py-4 rounded-full border border-ink/15 hover:border-maroon-700 text-ink transition-colors">
                  <span className="text-[14px] font-medium">Request Free Design</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-4 flex items-center gap-3 text-[12px] text-ink/50">
                <div className="flex -space-x-2">
                  {['#5B1020','#C9A876','#2E4A3D','#B08A5C'].map((c,i)=>(<div key={i} className="h-5 w-5 rounded-full border-2 border-white" style={{background:c}} />))}
                </div>
                4 material options · 8 finish add-ons · 3 print methods
              </div>
            </motion.div>

            {/* Quick specs */}
            <motion.dl
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}
              className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-[13px]"
            >
              <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">MOQ</dt><dd className="text-ink">100 units</dd></div>
              <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">Turnaround</dt><dd className="text-ink">8–12 days</dd></div>
              <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">Print</dt><dd className="text-ink">CMYK + Pantone</dd></div>
              <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">Shipping</dt><dd className="text-ink">Worldwide</dd></div>
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  );
}
