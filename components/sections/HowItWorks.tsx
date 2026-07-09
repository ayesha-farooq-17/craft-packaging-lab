'use client';

import { motion } from 'framer-motion';
import { STEPS } from '@/lib/site-data';

export default function HowItWorks() {
  return (
    <section id="process" className="relative py-24 md:py-40 bg-maroon-900 text-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-40" style={{
        background: 'radial-gradient(1200px 600px at 80% 20%, rgba(201,168,118,0.15), transparent 60%), radial-gradient(800px 400px at 20% 100%, rgba(139,35,56,0.4), transparent 60%)'
      }} />

      <div className="container-lux relative">
        <div className="grid grid-cols-12 gap-6 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-8">
            <p className="eyebrow mb-5 text-gold">The Process</p>
            <h2 className="h-display text-5xl md:text-7xl lg:text-[86px] text-balance">
              Four steps.<br /><em className="italic text-gold">Eight days.</em>
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ivory/70 max-w-md">
            Structured, transparent, and fast. Our process runs on shared workspaces — you see every proof, every sample, every revision, live.
          </p>
        </div>

        <div className="relative">
          <div className="absolute top-8 left-0 right-0 h-[1px] bg-ivory/15 hidden md:block" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
                className="relative"
              >
                <div className="relative mb-8 flex items-center">
                  <div className="h-4 w-4 rounded-full bg-gold ring-8 ring-maroon-900 z-10" />
                  {i < STEPS.length - 1 && <div className="hidden md:block flex-1 h-[1px] bg-ivory/10 ml-2" />}
                </div>
                <div className="font-display italic text-xl text-gold mb-3">{step.n}</div>
                <h3 className="font-display text-3xl md:text-4xl font-light mb-3">{step.title}</h3>
                <p className="text-[14px] text-ivory/60 leading-relaxed max-w-xs">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
