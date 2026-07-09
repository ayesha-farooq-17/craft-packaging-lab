'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="relative z-50 bg-maroon-700 text-ivory">
      <div className="container-lux flex items-center justify-center gap-3 py-2.5 text-[12px] tracking-[0.12em] uppercase">
        <motion.span
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
          className="hidden md:inline-block h-1 w-1 rounded-full bg-gold"
        />
        <span className="font-medium">Free die-line proofs</span>
        <span className="opacity-40">/</span>
        <span className="hidden sm:inline">Complimentary domestic shipping on 500+ units</span>
        <a href="#quote" className="ml-3 inline-flex items-center gap-1.5 text-gold hover:text-gold-light transition-colors">
          Request Quote <ArrowRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
