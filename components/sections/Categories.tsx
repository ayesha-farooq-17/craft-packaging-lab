'use client';

import { motion } from 'framer-motion';
import { CATEGORIES } from '@/lib/site-data';
import { ArrowUpRight } from 'lucide-react';

const CATEGORY_COLORS: Record<string, { bg: string; grad: string }> = {
  mailer: { bg: '#5B1020', grad: 'from-maroon-700 to-maroon-900' },
  rigid: { bg: '#1A1210', grad: 'from-ink to-black' },
  kraft: { bg: '#B08A5C', grad: 'from-[#B08A5C] to-[#8B6A3F]' },
  cosmetic: { bg: '#E4B0BA', grad: 'from-[#E4B0BA] to-[#B7526A]' },
  food: { bg: '#2E4A3D', grad: 'from-[#2E4A3D] to-[#1F3226]' },
  cbd: { bg: '#3D4D2E', grad: 'from-[#3D4D2E] to-[#232E1B]' },
  retail: { bg: '#C9A876', grad: 'from-gold to-gold-dark' },
  shipping: { bg: '#8B7355', grad: 'from-[#8B7355] to-[#5C4A38]' },
};

function CategoryCard({ cat, i }: { cat: any; i: number }) {
  const c = CATEGORY_COLORS[cat.slug] || CATEGORY_COLORS.mailer;
  const isLarge = cat.size === 'lg';
  return (
    <motion.a
      href="/product/candle-dust-covers"
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay: i * 0.05, ease: [0.22, 0.61, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${c.grad} aspect-[5/6]`}
    >
      <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{
        backgroundImage: 'radial-gradient(600px 300px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)'
      }} />

      {/* Illustrated box shape */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-3">
          <div className="w-40 h-32 md:w-48 md:h-40 bg-white/10 backdrop-blur-sm border border-white/15 rounded-md shadow-2xl relative" style={{
            transform: 'perspective(400px) rotateX(20deg) rotateY(-12deg)'
          }}>
            <div className="absolute inset-x-4 top-2 h-1 bg-gold/70 rounded" />
            <div className="absolute bottom-3 left-4 right-4 h-2 bg-white/20 rounded" />
          </div>
        </div>
      </div>

      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between text-ivory">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.22em] opacity-70">0{i + 1}</span>
          <ArrowUpRight className="h-4 w-4 opacity-60 group-hover:opacity-100 group-hover:rotate-12 transition-all" />
        </div>
        <div>
          <h3 className={`font-display font-light ${isLarge ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl'} leading-[0.95] mb-2`}>
            {cat.name}
          </h3>
          <p className="text-sm opacity-70 max-w-[80%]">{cat.tagline}</p>
        </div>
      </div>
    </motion.a>
  );
}

export default function Categories() {
  return (
    <section id="categories" className="relative py-24 md:py-40">
      <div className="container-lux">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-20">
          <div>
            <p className="eyebrow mb-5">A catalog of considered form</p>
            <h2 className="h-display text-5xl md:text-7xl lg:text-[86px] text-ink max-w-3xl text-balance">
              Every category, <em className="italic text-maroon-700">reimagined</em>.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] text-ink/60 md:text-right md:pb-2">
            From boutique cosmetic runs to enterprise-scale shipping cartons — we manufacture the entire spectrum, in-house.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {CATEGORIES.map((cat, i) => <CategoryCard key={cat.slug} cat={cat} i={i} />)}
        </div>
      </div>
    </section>
  );
}
