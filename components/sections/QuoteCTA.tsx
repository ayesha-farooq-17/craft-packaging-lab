'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function QuoteCTA() {
  return (
    <section id="quote" className="relative py-24 md:py-40 bg-maroon-700 text-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-70" style={{
        background: 'radial-gradient(1000px 500px at 20% 0%, rgba(201,168,118,0.18), transparent 60%), radial-gradient(800px 400px at 80% 100%, rgba(46,7,16,0.6), transparent 60%)'
      }} />

      <div className="container-lux relative">
        <div className="grid grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
            className="col-span-12 md:col-span-8"
          >
            <p className="eyebrow text-gold mb-6">Start a project</p>
            <h2 className="h-display text-6xl md:text-8xl lg:text-[128px] text-ivory text-balance">
              Your packaging,<br /><em className="italic text-gold">in eight days</em>.
            </h2>
            <p className="mt-8 text-[15px] md:text-[17px] text-ivory/70 max-w-xl">
              Send us your product, quantity, and rough vision — you&apos;ll receive a personalized quote and 3D mockup within 24 hours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}
            className="col-span-12 md:col-span-4 flex flex-col gap-3"
          >
            <a href="#" className="btn-shine inline-flex items-center justify-between px-7 py-5 rounded-2xl bg-ivory text-maroon-800 hover:bg-white transition-colors group">
              <span className="text-[14px] font-medium">Request Custom Quote</span>
              <ArrowUpRight className="h-5 w-5 group-hover:rotate-12 transition-transform" />
            </a>
            <a href="#" className="inline-flex items-center justify-between px-7 py-5 rounded-2xl border border-ivory/25 hover:border-ivory/50 hover:bg-ivory/5 transition-colors group">
              <span className="text-[14px] font-medium">Book 15-min Strategy Call</span>
              <ArrowUpRight className="h-5 w-5 group-hover:rotate-12 transition-transform" />
            </a>
            <div className="pt-4 text-[12px] text-ivory/60 leading-relaxed">
              Or email us directly: <a href="mailto:hello@custompackaginglane.com" className="text-gold hover:text-gold-light underline underline-offset-4">hello@custompackaginglane.com</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
