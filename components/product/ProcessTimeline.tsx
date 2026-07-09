'use client';

import { motion } from 'framer-motion';
import { PROCESS } from '@/lib/product-data';

export default function ProcessTimeline() {
  return (
    <section className="relative py-24 md:py-32 bg-maroon-900 text-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-40" style={{
        background: 'radial-gradient(1200px 600px at 80% 20%, rgba(201,168,118,0.15), transparent 60%)'
      }} />
      <div className="container-lux relative">
        <div className="grid grid-cols-12 gap-6 mb-16 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow mb-5 text-gold">The packaging process</p>
            <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-balance">
              From concept<br />to <em className="italic text-gold">doorstep</em>.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ivory/70 max-w-md">
            Six checkpoints. Full transparency. Every stage tracked in your shared client dashboard.
          </p>
        </div>

        {/* Horizontal scroll timeline */}
        <div className="relative overflow-x-auto no-scrollbar -mx-6 md:mx-0">
          <div className="absolute top-[68px] left-0 right-0 h-[1px] bg-ivory/15" />
          <div className="flex gap-6 md:gap-8 min-w-max px-6 md:px-0">
            {PROCESS.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
                className="w-[280px] md:w-[300px] shrink-0 relative"
              >
                <div className="relative mb-8 flex items-center">
                  <div className="h-4 w-4 rounded-full bg-gold ring-8 ring-maroon-900 z-10" />
                  <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.1 + 0.3 }} className="origin-left flex-1 h-[1px] bg-gold/40 ml-2" />
                </div>
                <div className="font-display italic text-xl text-gold mb-3">{step.n}</div>
                <h3 className="font-display text-3xl md:text-4xl font-light mb-3">{step.k}</h3>
                <p className="text-[14px] text-ivory/60 leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
