'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const Hero3D = dynamic(() => import('@/components/hero/Hero3D'), { ssr: false, loading: () => null });

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[100vh] w-full overflow-hidden maroon-gradient">
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Hero3D />
      </div>

      {/* Overlay content */}
      <div className="relative z-10 container-lux pt-24 md:pt-28 pb-20 min-h-[92vh] flex flex-col justify-between">
        <div className="grid grid-cols-12 gap-6 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
            className="col-span-12 md:col-span-6"
          >
            <div className="eyebrow mb-6 text-maroon-700/80">
              <span className="inline-block h-[1px] w-8 bg-maroon-700/40 align-middle mr-3" />
              Est. 2010 · Made in the USA
            </div>
            <h1 className="h-display text-[54px] sm:text-[76px] md:text-[96px] lg:text-[112px] text-ink text-balance">
              Packaging<br />
              that <em className="italic font-light text-maroon-700">opens</em><br />
              like a moment.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
            className="col-span-12 md:col-span-4 md:col-start-9 mt-8 md:mt-24"
          >
            <p className="text-[15px] md:text-[16px] leading-[1.7] text-ink/70 text-pretty max-w-md">
              We design, engineer, and hand-finish custom packaging for the world&apos;s most
              considered brands. Foil, emboss, spot UV — delivered in eight days.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="btn-shine inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-maroon-700 text-ivory text-[13px] font-medium tracking-wide hover:bg-maroon-800 transition-colors">
                Start Your Project <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#categories" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-ink/15 hover:border-maroon-700 text-[13px] font-medium tracking-wide transition-colors">
                Explore Products
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 1.6 }}
          className="flex items-end justify-between text-[11px] uppercase tracking-[0.22em] text-ink/50"
        >
          <div className="flex items-center gap-3">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            Scroll to reveal
          </div>
          <div className="hidden md:flex items-center gap-8">
            <span>Mailer</span>
            <span>Rigid</span>
            <span>Kraft</span>
            <span>Foil</span>
            <span>Emboss</span>
            <span>Spot UV</span>
          </div>
          <div className="hidden md:block">N 40° 42′ 46″ W 74° 00′ 21″</div>
        </motion.div>
      </div>
    </section>
  );
}
