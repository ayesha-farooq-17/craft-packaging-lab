'use client';

import { useRef, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowUpRight, Move3d, ShieldCheck, Truck, Zap, Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Configurator from './Configurator';
import MaterialSelector from './MaterialSelector';
import AddOns from './AddOns';
import ProductFeatures from './ProductFeatures';
import BestSellers from './BestSellers';
import RelatedProducts from './RelatedProducts';
import ProcessTimeline from './ProcessTimeline';
import Reviews from './Reviews';
import ProductFAQ from './ProductFAQ';
import SupportSection from './SupportSection';
import FinalCTA from './FinalCTA';
import { DEFAULT_CONFIG, type ProductConfig, estimatePrice } from '@/lib/product-data';

const MagneticBox3D = dynamic(() => import('./MagneticBox3D'), { ssr: false });

export default function LuxuryMagneticPage() {
  const [config, setConfig] = useState<ProductConfig>({ ...DEFAULT_CONFIG, material: 'rigid', size: '4x4x6' });
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollRef.current = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const patch = (p: Partial<ProductConfig>) => setConfig(c => ({ ...c, ...p }));
  const price = estimatePrice(config);

  return (
    <>
      {/* Product hero */}
      <section className="relative isolate overflow-hidden bg-ivory maroon-gradient">
        <div className="container-lux pt-8 pb-4">
          <nav className="flex items-center gap-2 text-[12px] text-ink/50">
            <Link href="/" className="hover:text-maroon-700 transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <Link href="/products" className="hover:text-maroon-700 transition-colors">Products</Link>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <Link href="/products/rigid-boxes" className="hover:text-maroon-700 transition-colors">Rigid Boxes</Link>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <span className="text-ink">Luxury Magnetic</span>
          </nav>
        </div>

        <div className="container-lux pb-16 md:pb-24">
          <div className="grid grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="col-span-12 lg:col-span-7 relative">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative aspect-square md:aspect-[5/6] rounded-3xl overflow-hidden bg-gradient-to-br from-ivory-200 to-ivory">
                <div className="absolute inset-0">
                  <MagneticBox3D material={config.material} addons={config.addons} scrollProgress={scrollRef} />
                </div>
                <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-full bg-ivory/70 backdrop-blur border hairline text-[11px] tracking-[0.2em] uppercase text-ink/70">
                  <Move3d className="h-3 w-3" /> Drag to inspect
                </div>
                <div className="pointer-events-none absolute bottom-5 right-5 text-right">
                  <div className="text-[10px] uppercase tracking-[0.24em] text-ink/40">Reference</div>
                  <div className="font-display italic text-2xl text-maroon-700">Magnetic ° 01</div>
                </div>
              </motion.div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border hairline"><Truck className="h-5 w-5 text-maroon-700 shrink-0" /><div className="text-[12px] leading-tight"><span className="text-ink font-medium">Free shipping</span><br /><span className="text-ink/50">on 500+ units</span></div></div>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border hairline"><Zap className="h-5 w-5 text-maroon-700 shrink-0" /><div className="text-[12px] leading-tight"><span className="text-ink font-medium">10-day turnaround</span><br /><span className="text-ink/50">rush avail. 5d</span></div></div>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border hairline"><ShieldCheck className="h-5 w-5 text-maroon-700 shrink-0" /><div className="text-[12px] leading-tight"><span className="text-ink font-medium">Money-back</span><br /><span className="text-ink/50">quality promise</span></div></div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:pl-6 lg:pt-4">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1 }}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-700 text-ivory text-[11px] tracking-[0.16em] uppercase font-medium">Signature</span>
                  <span className="text-[12px] text-ink/50">SKU RGD-MAG-01 · Luxury Magnetic Rigid Box</span>
                </div>
                <h1 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance mb-6">Luxury Magnetic <em className="italic text-maroon-700">Rigid Box</em>.</h1>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-1">{Array.from({length:5}).map((_,i)=>(<Star key={i} className="h-4 w-4 fill-gold text-gold" />))}</div>
                  <span className="text-[13px] text-ink/60">4.9 / 5 · 320 reviews</span>
                </div>
                <p className="text-[15px] md:text-[16px] leading-[1.7] text-ink/70 max-w-lg text-pretty">The definitive rigid magnetic box — dense chipboard construction, satin-lined interior, and hidden magnet closure that snaps with intent. The signature format for luxury cosmetics, fine jewelry, and premium D2C launches.</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.25 }}
                className="mt-8 p-6 md:p-7 rounded-2xl bg-white border hairline shadow-[0_20px_60px_-20px_rgba(91,16,32,0.15)]">
                <div className="flex items-baseline justify-between mb-2">
                  <div className="text-[12px] uppercase tracking-[0.22em] text-ink/50">Live estimate</div>
                  <div className="text-[11px] text-ink/50">{config.quantity} units · {config.material}</div>
                </div>
                <div className="flex items-baseline gap-3 mb-4">
                  <div className="font-display text-5xl md:text-6xl font-light text-maroon-700 tabular-nums">${(price.unit * 1.4).toFixed(2)}</div>
                  <div className="text-ink/50">/ unit</div>
                </div>
                <div className="flex items-baseline gap-2 pb-5 border-b hairline">
                  <span className="text-[13px] text-ink/60">Order total</span>
                  <span className="font-medium text-ink tabular-nums text-lg">${(price.total * 1.4).toFixed(2)}</span>
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  <a href="#quote" className="btn-shine group inline-flex items-center justify-between px-6 py-4 rounded-full bg-maroon-700 text-ivory hover:bg-maroon-800 transition-colors">
                    <span className="text-[14px] font-medium">Get Instant Quote</span><ArrowUpRight className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                  </a>
                  <a href="#quote" className="inline-flex items-center justify-between px-6 py-4 rounded-full border border-ink/15 hover:border-maroon-700 transition-colors">
                    <span className="text-[14px] font-medium">Download Spec Sheet (PDF)</span><ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>

              <motion.dl initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}
                className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-[13px]">
                <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">MOQ</dt><dd className="text-ink">100 units</dd></div>
                <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">Turnaround</dt><dd className="text-ink">10–14 days</dd></div>
                <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">Closure</dt><dd className="text-ink">Hidden magnet</dd></div>
                <div className="flex justify-between border-b hairline pb-2"><dt className="text-ink/50">Weight</dt><dd className="text-ink">1200–1400 gsm</dd></div>
              </motion.dl>
            </div>
          </div>
        </div>
      </section>

      {/* All product sections reused */}
      <Configurator config={config} onChange={patch} />
      <MaterialSelector value={config.material} onChange={(k) => patch({ material: k })} />
      <AddOns value={config.addons} onChange={(v) => patch({ addons: v })} />
      <ProductFeatures />
      <BestSellers />
      <ProcessTimeline />
      <Reviews />
      <RelatedProducts />
      <ProductFAQ />
      <SupportSection />
      <FinalCTA />
    </>
  );
}
