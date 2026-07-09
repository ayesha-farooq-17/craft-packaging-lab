'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="quote" className="relative py-24 md:py-40 bg-maroon-700 text-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-70" style={{
        background: 'radial-gradient(1000px 500px at 20% 0%, rgba(201,168,118,0.2), transparent 60%), radial-gradient(800px 400px at 80% 100%, rgba(46,7,16,0.6), transparent 60%)'
      }} />
      <motion.div
        aria-hidden
        initial={{ opacity: 0.6 }} animate={{ opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 8, repeat: Infinity }}
        className="absolute inset-0" style={{
          background: 'radial-gradient(500px 300px at 50% 50%, rgba(201,168,118,0.15), transparent 70%)'
        }}
      />

      <div className="container-lux relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
          className="text-center max-w-4xl mx-auto"
        >
          <p className="eyebrow text-gold mb-6">Your candle deserves it</p>
          <h2 className="h-display text-6xl md:text-8xl lg:text-[120px] text-ivory text-balance leading-[0.95]">
            Ready to build<br />your <em className="italic text-gold">perfect packaging</em>?
          </h2>
          <p className="mt-8 text-[15px] md:text-[17px] text-ivory/70 max-w-xl mx-auto">
            Send us your product and quantity — you&apos;ll receive a personalized quote and 3D mockup within 24 hours.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.a href="#" whileHover={{ scale: 1.02 }} className="btn-shine group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-ivory text-maroon-800 hover:bg-white transition-colors">
              <span className="text-[14px] font-medium">Get Instant Quote</span>
              <ArrowUpRight className="h-5 w-5 group-hover:rotate-12 transition-transform" />
            </motion.a>
            <motion.a href="#" whileHover={{ scale: 1.02 }} className="group inline-flex items-center gap-3 px-7 py-4 rounded-full border border-ivory/25 hover:border-ivory/50 hover:bg-ivory/5 transition-colors">
              <span className="text-[14px] font-medium">Request Free Design</span>
              <ArrowUpRight className="h-5 w-5 group-hover:rotate-12 transition-transform" />
            </motion.a>
          </div>
          <div className="mt-8 text-[12px] text-ivory/50">
            No credit card. No obligations. Real humans reply.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
