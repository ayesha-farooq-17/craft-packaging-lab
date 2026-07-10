'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Filter, ArrowUpRight, Sparkles } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import { INSPIRATION, INDUSTRY_FILTERS, BOXTYPE_FILTERS, MATERIAL_FILTERS, PRINTING_FILTERS, FINISH_FILTERS, IMAGES } from '@/lib/inspiration';

type FilterState = { industry: string[]; boxType: string[]; material: string[]; printing: string[]; finishes: string[] };

const emptyFilters: FilterState = { industry: [], boxType: [], material: [], printing: [], finishes: [] };

function FilterGroup({ title, options, value, onToggle }: { title: string; options: string[]; value: string[]; onToggle: (v: string) => void }) {
  return (
    <div className="pb-6 border-b hairline last:border-b-0">
      <p className="eyebrow mb-4">{title}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map(o => {
          const active = value.includes(o);
          return (
            <button key={o} onClick={() => onToggle(o)}
              className={`px-3 py-1.5 rounded-full text-[12px] transition-all ${active ? 'bg-maroon-700 text-ivory' : 'bg-white border hairline text-ink/70 hover:border-maroon-700 hover:text-maroon-700'}`}>
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function InspirationGallery() {
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [openMobile, setOpenMobile] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    if (lightbox) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);

  const toggle = (key: keyof FilterState, v: string) => {
    setFilters(f => ({ ...f, [key]: f[key].includes(v) ? f[key].filter(x => x !== v) : [...f[key], v] }));
  };

  const filtered = useMemo(() => INSPIRATION.filter(item => {
    if (filters.industry.length && !filters.industry.includes(item.industry)) return false;
    if (filters.boxType.length && !filters.boxType.includes(item.boxType)) return false;
    if (filters.material.length && !filters.material.includes(item.material)) return false;
    if (filters.printing.length && !filters.printing.includes(item.printing)) return false;
    if (filters.finishes.length && !filters.finishes.some(f => item.finishes.includes(f))) return false;
    return true;
  }), [filters]);

  const activeCount = Object.values(filters).reduce((n, arr) => n + arr.length, 0);

  return (
    <>
      {/* Cinematic hero */}
      <section className="relative isolate overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0">
          <Image src={IMAGES.L1} alt="Luxury packaging inspiration" fill priority className="object-cover opacity-40" sizes="100vw" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(26,18,16,0.75) 0%, rgba(91,16,32,0.65) 50%, rgba(26,18,16,0.85) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(1000px 500px at 30% 20%, rgba(201,168,118,0.15), transparent 60%)' }} />
        </div>

        <div className="container-lux relative pt-8 pb-24 md:pb-32">
          <nav className="flex items-center gap-2 text-[12px] text-ivory/60 mb-10">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span className="opacity-40">/</span>
            <span className="text-ivory">Packaging Inspiration</span>
          </nav>

          <div className="max-w-4xl pt-6 md:pt-12">
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="eyebrow mb-5 text-gold">
              <span className="inline-block h-[1px] w-8 bg-gold/40 align-middle mr-3" />
              A curated inspiration library
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
              className="h-display text-5xl md:text-7xl lg:text-[104px] text-balance leading-[0.95]">
              Beautiful packaging,<br /><em className="italic text-gold">discovered</em>.
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
              className="mt-8 text-[16px] md:text-[18px] max-w-2xl leading-[1.6] text-ivory/75">
              Hundreds of packaging projects across every industry, filterable by box type, material, printing, and finish. Save the ones you love and request an instant quote in a click.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Filters + Gallery */}
      <section className="relative py-12 md:py-16 bg-ivory">
        <div className="container-lux grid grid-cols-12 gap-6 lg:gap-8">
          {/* Filter rail */}
          <aside className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <button onClick={() => setOpenMobile(!openMobile)} className="lg:hidden w-full flex items-center justify-between px-5 py-3 rounded-full border hairline mb-4">
                <span className="inline-flex items-center gap-2 text-[13px]"><Filter className="h-4 w-4" /> Filters {activeCount > 0 && <span className="h-5 min-w-[20px] rounded-full bg-maroon-700 text-ivory text-[11px] flex items-center justify-center px-1.5">{activeCount}</span>}</span>
              </button>
              <div className={`${openMobile ? 'block' : 'hidden'} lg:block bg-white lg:bg-transparent p-5 lg:p-0 rounded-2xl border lg:border-0 hairline space-y-6`}>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-2xl font-light text-ink">Refine</h3>
                  {activeCount > 0 && <button onClick={() => setFilters(emptyFilters)} className="text-[12px] text-maroon-700">Clear all</button>}
                </div>
                <FilterGroup title="Industry" options={INDUSTRY_FILTERS} value={filters.industry} onToggle={v => toggle('industry', v)} />
                <FilterGroup title="Box Type" options={BOXTYPE_FILTERS} value={filters.boxType} onToggle={v => toggle('boxType', v)} />
                <FilterGroup title="Material" options={MATERIAL_FILTERS} value={filters.material} onToggle={v => toggle('material', v)} />
                <FilterGroup title="Printing" options={PRINTING_FILTERS} value={filters.printing} onToggle={v => toggle('printing', v)} />
                <FilterGroup title="Finishes" options={FINISH_FILTERS} value={filters.finishes} onToggle={v => toggle('finishes', v)} />
              </div>
            </div>
          </aside>

          {/* Masonry */}
          <div className="col-span-12 lg:col-span-9">
            <div className="flex items-baseline justify-between mb-6">
              <p className="text-[13px] text-ink/60">{filtered.length} {filtered.length === 1 ? 'result' : 'results'}</p>
              <Link href="/ai-assistant" className="inline-flex items-center gap-1.5 text-[13px] text-maroon-700 hover:text-maroon-900"><Sparkles className="h-3.5 w-3.5" /> Try the AI recommendation quiz</Link>
            </div>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
              <AnimatePresence>
                {filtered.map((item, i) => (
                  <motion.div
                    key={item.slug}
                    layout
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6, delay: (i % 6) * 0.05, ease: [0.22, 0.61, 0.36, 1] }}
                    className="mb-4 break-inside-avoid"
                  >
                    <div className="group relative rounded-2xl overflow-hidden bg-ink">
                      <Link href={`/inspiration/${item.slug}`} className="block relative overflow-hidden">
                        <div className={`relative w-full ${item.height === 'tall' ? 'aspect-[3/4]' : item.height === 'lg' ? 'aspect-[4/5]' : item.height === 'md' ? 'aspect-[5/4]' : 'aspect-[7/5]'}`}>
                          <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                        </div>
                        <div className="absolute inset-0 p-5 flex flex-col justify-between text-ivory pointer-events-none">
                          <div className="flex items-start justify-between">
                            <span className="px-2.5 py-1 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 text-[10px] tracking-[0.18em] uppercase">{item.industry}</span>
                          </div>
                          <div>
                            <div className="font-display text-xl md:text-2xl font-light leading-tight mb-1">{item.title}</div>
                            <div className="text-[11px] opacity-75">{item.brand} · {item.boxType}</div>
                          </div>
                        </div>
                      </Link>
                      <button onClick={() => setLightbox(item.image)} aria-label="Open lightbox" className="absolute top-4 right-4 h-9 w-9 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 flex items-center justify-center text-ivory opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            {filtered.length === 0 && (
              <div className="py-24 text-center">
                <div className="font-display text-3xl text-ink font-light mb-3">No matches yet.</div>
                <p className="text-[14px] text-ink/60 mb-6">Try loosening a filter or ask our AI to recommend something.</p>
                <button onClick={() => setFilters(emptyFilters)} className="px-5 py-2.5 rounded-full bg-maroon-700 text-ivory text-[13px]">Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <button aria-label="Close" className="absolute top-6 right-6 h-11 w-11 rounded-full bg-ivory/10 hover:bg-ivory/20 border border-ivory/20 text-ivory flex items-center justify-center transition-colors"><X className="h-5 w-5" /></button>
            <motion.img src={lightbox} alt="Full size" initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-maroon-700 text-ivory">
        <div className="container-lux grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow text-gold mb-5">Inspired? Let’s build.</p>
            <h2 className="h-display text-5xl md:text-7xl mb-6 text-balance">Turn inspiration into <em className="italic text-gold">production</em>.</h2>
            <p className="text-[15px] text-ivory/70 max-w-lg mb-8">Save any inspiration item and we’ll spec it, sample it, and produce it — in your brand.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="btn-shine inline-flex items-center justify-between px-6 py-4 rounded-full bg-ivory text-maroon-800 hover:bg-white transition-colors"><span className="text-[14px] font-medium">Get Instant Quote</span><ArrowUpRight className="h-4 w-4 ml-2" /></Link>
              <Link href="/ai-assistant" className="inline-flex items-center justify-between px-6 py-4 rounded-full border border-ivory/25 hover:border-ivory/50 transition-colors"><span className="text-[14px] font-medium inline-flex items-center gap-2"><Sparkles className="h-4 w-4" /> Try AI Recommendation</span><ArrowUpRight className="h-4 w-4 ml-2" /></Link>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <Image src={IMAGES.L2} alt="Premium packaging" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
