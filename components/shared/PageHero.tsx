'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

export interface Crumb { label: string; href?: string; }

export default function PageHero({ eyebrow, title, subtitle, crumbs, variant = 'ivory' }: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  crumbs?: Crumb[];
  variant?: 'ivory' | 'maroon' | 'ink';
}) {
  const isMaroon = variant === 'maroon';
  const isInk = variant === 'ink';
  const bgClass = isMaroon ? 'bg-maroon-700 text-ivory' : isInk ? 'bg-ink text-ivory' : 'bg-ivory text-ink maroon-gradient';

  return (
    <section className={`relative isolate overflow-hidden ${bgClass}`}>
      {(isMaroon || isInk) && (
        <div className="absolute inset-0 opacity-60" style={{
          background: isMaroon
            ? 'radial-gradient(1000px 500px at 20% 0%, rgba(201,168,118,0.18), transparent 60%), radial-gradient(800px 400px at 80% 100%, rgba(46,7,16,0.6), transparent 60%)'
            : 'radial-gradient(1000px 500px at 20% 0%, rgba(91,16,32,0.4), transparent 60%), radial-gradient(800px 400px at 80% 100%, rgba(201,168,118,0.12), transparent 60%)'
        }} />
      )}

      <div className="container-lux relative pt-8 pb-16 md:pb-24">
        {crumbs && (
          <nav className="flex items-center gap-2 text-[12px] mb-8">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                {c.href ? (
                  <Link href={c.href} className={`hover:${isMaroon || isInk ? 'text-gold' : 'text-maroon-700'} transition-colors ${isMaroon || isInk ? 'text-ivory/60' : 'text-ink/50'}`}>{c.label}</Link>
                ) : (
                  <span className={isMaroon || isInk ? 'text-ivory' : 'text-ink'}>{c.label}</span>
                )}
                {i < crumbs.length - 1 && <ChevronRight className={`h-3 w-3 ${isMaroon || isInk ? 'text-ivory/30' : 'text-ink/30'}`} />}
              </span>
            ))}
          </nav>
        )}
        <div className="pt-8 md:pt-16 pb-4 md:pb-8">
          {eyebrow && (
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className={`eyebrow mb-5 ${isMaroon || isInk ? 'text-gold' : ''}`}>
              <span className={`inline-block h-[1px] w-8 align-middle mr-3 ${isMaroon || isInk ? 'bg-gold/40' : 'bg-maroon-700/40'}`} />
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 0.61, 0.36, 1] }}
            className="h-display text-5xl md:text-7xl lg:text-[104px] text-balance leading-[0.95]"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}
              className={`mt-8 text-[16px] md:text-[18px] max-w-2xl leading-[1.6] ${isMaroon || isInk ? 'text-ivory/70' : 'text-ink/65'}`}>
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
