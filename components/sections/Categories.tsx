'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/site-data';
import { IMAGES } from '@/lib/inspiration';
import { ArrowUpRight } from 'lucide-react';

const CATEGORY_IMAGES: Record<string, string> = {
  mailer: IMAGES.K1,
  rigid: IMAGES.L2,
  kraft: IMAGES.K2,
  cosmetic: IMAGES.C2,
  food: IMAGES.CG2,
  cbd: IMAGES.EM1,
  retail: IMAGES.G1,
  shipping: IMAGES.CG1,
};

function CategoryCard({ cat, i }: { cat: any; i: number }) {
  const img = CATEGORY_IMAGES[cat.slug] || IMAGES.L1;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay: i * 0.05, ease: [0.22, 0.61, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      <Link href="/product/candle-dust-covers" className="group block relative overflow-hidden rounded-2xl aspect-[5/6] bg-ink">
        <Image src={img} alt={cat.name} fill className="object-cover transition-transform duration-[900ms] group-hover:scale-110" sizes="(max-width: 768px) 50vw, 25vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent group-hover:from-black/90 transition-all" />
        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between text-ivory">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.22em] opacity-70">0{i + 1}</span>
            <ArrowUpRight className="h-4 w-4 opacity-60 group-hover:opacity-100 group-hover:rotate-12 transition-all" />
          </div>
          <div>
            <h3 className="font-display font-light text-2xl md:text-3xl leading-[0.95] mb-2">{cat.name}</h3>
            <p className="text-sm opacity-75 max-w-[85%]">{cat.tagline}</p>
          </div>
        </div>
      </Link>
    </motion.div>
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
            From boutique cosmetic runs to enterprise-scale shipping cartons &mdash; we manufacture the entire spectrum, in-house.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {CATEGORIES.map((cat, i) => <CategoryCard key={cat.slug} cat={cat} i={i} />)}
        </div>
      </div>
    </section>
  );
}
