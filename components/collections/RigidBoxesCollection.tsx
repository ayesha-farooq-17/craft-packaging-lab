'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import PageHero from '@/components/shared/PageHero';
import { ArrowUpRight, Star, BadgeCheck, Sparkles, Layers, Zap, Feather, Droplet, Scissors, ShieldCheck, Truck } from 'lucide-react';
import { BLOG_POSTS, SUCCESS_STORIES } from '@/lib/content';

const RIGID_BENEFITS = [
  { icon: ShieldCheck, title: 'Premium heft', body: '1200–1400 gsm chipboard construction that lands with intent. This is the box brands use when the product is the gift.' },
  { icon: Sparkles, title: 'Foil-ready surface', body: 'Coated wrap paper accepts hot-stamp foil, emboss, and spot UV with mirror-clean registration.' },
  { icon: Layers, title: 'Sculptural construction', body: 'Magnetic, drawer, hinged, telescopic — all engineered in-house by our structural team.' },
  { icon: Feather, title: 'Interior craft', body: 'Flocked velvet, printed liner, custom foam inserts, ribbon pulls — no detail overlooked.' },
];

const APPLICATIONS = ['Luxury Cosmetics', 'Premium Candles', 'Fragrance', 'Fine Jewelry', 'Confectionery', 'Wine & Spirits', 'Tech Accessories', 'Editorial Gift'];
const MATERIALS = [
  { name: 'Rigid Chipboard', spec: '1200 gsm' }, { name: 'Wrapped Card', spec: '130 gsm C1S' },
  { name: 'Flocked Interior', spec: 'Velvet 400 gsm' }, { name: 'Foam Insert', spec: 'EVA / EPE' },
];
const FINISHES = [
  { icon: Sparkles, name: 'Foil Stamping' }, { icon: Layers, name: 'Embossing / Debossing' },
  { icon: Zap, name: 'Spot UV' }, { icon: Feather, name: 'Soft Touch Lamination' },
  { icon: Droplet, name: 'Gloss Lamination' }, { icon: Scissors, name: 'Custom Die-Cut' },
];

const BESTSELLERS = [
  { name: 'Luxury Magnetic Rigid Box', href: '/products/rigid-boxes/luxury-magnetic', tag: 'Best-seller', c1: '#5B1020', c2: '#2E0710' },
  { name: 'Drawer Rigid Box', href: '/products', tag: 'Elegant', c1: '#1A1210', c2: '#000000' },
  { name: 'Hinged Lid Rigid', href: '/products', tag: 'Heritage', c1: '#3D0A15', c2: '#1B040A' },
  { name: 'Telescopic Two-Piece', href: '/products', tag: 'Sculptural', c1: '#8B2338', c2: '#5B1020' },
];

export default function RigidBoxesCollection() {
  const relatedBlogs = BLOG_POSTS.filter(p => p.tags.includes('Luxury') || p.tags.includes('Materials')).slice(0, 3);
  const relatedStories = SUCCESS_STORIES.filter(s => s.productType.toLowerCase().includes('rigid')).slice(0, 2);

  return (
    <>
      <PageHero
        variant="maroon"
        eyebrow="Rigid Box Collection"
        title={<>The heirloom<br /><em className="italic text-gold">material</em>.</>}
        subtitle="Dense chipboard, wrapped in printed paper, hand-finished with foil and emboss. This is the box that stops the shelf."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, { label: 'Rigid Boxes' }]}
      />

      {/* Intro + hero product */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-lux grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-6">
            <p className="eyebrow mb-5">Category introduction</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-ink leading-[1.05] text-balance mb-6">The most photographed box <em className="italic text-maroon-700">in the world</em> is rigid.</h2>
            <p className="text-[16px] md:text-[17px] text-ink/70 leading-[1.7] max-w-lg">A century ago it was reserved for jewelers. Today it defines the D2C unboxing playbook. When your product needs to feel like a gift before it even opens — this is the substrate.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-1">{Array.from({length:5}).map((_,i)=>(<Star key={i} className="h-5 w-5 fill-gold text-gold" />))}<span className="ml-2 text-[13px] text-ink/60">4.9 / 5 across 640+ orders</span></div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-maroon-700 to-maroon-900">
              <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(700px 400px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-40 bg-white/10 backdrop-blur border border-white/15 rounded-md shadow-2xl relative" style={{ transform: 'perspective(500px) rotateX(20deg) rotateY(-14deg)' }}>
                  <div className="absolute inset-x-6 top-4 h-1 bg-gold/70 rounded" />
                  <div className="absolute inset-x-6 bottom-6 h-1.5 bg-white/25 rounded" />
                </div>
              </div>
              <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 text-[10px] tracking-[0.22em] uppercase text-ivory">Signature range</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-ivory-200">
        <div className="container-lux">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div>
              <p className="eyebrow mb-5">Why rigid</p>
              <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">Four <em className="italic text-maroon-700">essentials</em>.</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {RIGID_BENEFITS.map((b, i) => (
              <motion.div key={b.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: (i % 4) * 0.06 }} whileHover={{ y: -4 }}
                className="group p-7 rounded-2xl bg-white border hairline hover:bg-maroon-700 transition-colors">
                <div className="h-11 w-11 rounded-full bg-maroon-700/5 group-hover:bg-ivory/10 flex items-center justify-center mb-5 transition-colors">
                  <b.icon className="h-5 w-5 text-maroon-700 group-hover:text-gold transition-colors" />
                </div>
                <div className="font-display text-xl md:text-2xl text-ink group-hover:text-ivory font-light mb-2 transition-colors">{b.title}</div>
                <p className="text-[13px] text-ink/60 group-hover:text-ivory/70 leading-relaxed transition-colors">{b.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications + Materials + Finishes */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-lux grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <p className="eyebrow mb-4">Applications</p>
            <h3 className="font-display text-2xl md:text-3xl text-ink font-light mb-5">Industries served.</h3>
            <div className="flex flex-wrap gap-2">{APPLICATIONS.map(a => (<span key={a} className="px-3 py-1.5 rounded-full bg-maroon-700/5 border border-maroon-700/15 text-[13px] text-maroon-800">{a}</span>))}</div>
          </div>
          <div>
            <p className="eyebrow mb-4">Materials</p>
            <h3 className="font-display text-2xl md:text-3xl text-ink font-light mb-5">Substrates.</h3>
            <ul className="space-y-3">{MATERIALS.map(m => (
              <li key={m.name} className="flex items-center justify-between py-2 border-b hairline text-[14px]"><span className="text-ink">{m.name}</span><span className="text-ink/50 tabular-nums">{m.spec}</span></li>
            ))}</ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Printing & Finishing</p>
            <h3 className="font-display text-2xl md:text-3xl text-ink font-light mb-5">Available options.</h3>
            <ul className="space-y-3">{FINISHES.map(f => (
              <li key={f.name} className="flex items-center gap-3 text-[14px] text-ink">
                <span className="h-8 w-8 rounded-full bg-maroon-700/5 flex items-center justify-center"><f.icon className="h-4 w-4 text-maroon-700" /></span>{f.name}
              </li>
            ))}</ul>
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="py-16 md:py-24 bg-ivory-200">
        <div className="container-lux">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div><p className="eyebrow mb-5">Best sellers</p><h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">Rigid <em className="italic text-maroon-700">favorites</em>.</h2></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {BESTSELLERS.map((p, i) => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.8, delay: i * 0.06 }} whileHover={{ y: -6, rotate: -0.5 }}>
                <Link href={p.href} className="group block relative rounded-2xl overflow-hidden aspect-[4/5]" style={{ background: `linear-gradient(135deg, ${p.c1} 0%, ${p.c2} 100%)` }}>
                  <div className="absolute inset-0 opacity-25 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(500px 250px at 30% 20%, rgba(255,255,255,0.4), transparent 60%)' }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-40 bg-white/10 backdrop-blur border border-white/15 rounded-md shadow-2xl transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-3" style={{ transform: 'perspective(400px) rotateX(15deg) rotateY(-12deg)' }}>
                      <div className="absolute inset-x-3 top-3 h-0.5 bg-gold/70 rounded" />
                    </div>
                  </div>
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ivory/15 backdrop-blur border border-ivory/25 text-[10px] tracking-[0.22em] uppercase text-ivory">{p.tag}</span>
                  <div className="absolute bottom-4 left-4 right-4 text-ivory">
                    <div className="font-display text-lg md:text-xl leading-tight mb-1">{p.name}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] opacity-70">From $1.20/unit</span>
                      <ArrowUpRight className="h-4 w-4 opacity-70 group-hover:rotate-12 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related resources */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-lux grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="font-display text-3xl md:text-4xl font-light text-ink">Related essays</h3>
              <Link href="/blog" className="text-[13px] text-maroon-700">All essays</Link>
            </div>
            <div className="space-y-4">
              {relatedBlogs.map(b => (
                <Link key={b.slug} href={`/blog/${b.slug}`} className="group flex items-center gap-4 p-4 rounded-2xl border hairline hover:bg-maroon-700/5 transition-colors">
                  <div className="h-16 w-20 shrink-0 rounded-lg overflow-hidden" style={{ background: `linear-gradient(135deg, ${b.hero.color1} 0%, ${b.hero.color2} 100%)` }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] text-ink/50 mb-1">{b.category} · {b.readMinutes} min</div>
                    <div className="font-display text-lg text-ink group-hover:text-maroon-700 leading-tight line-clamp-2">{b.title}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink/40 group-hover:text-maroon-700 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="font-display text-3xl md:text-4xl font-light text-ink">Client stories</h3>
              <Link href="/success-stories" className="text-[13px] text-maroon-700">All stories</Link>
            </div>
            <div className="space-y-4">
              {relatedStories.map(s => (
                <Link key={s.slug} href={`/success-stories/${s.slug}`} className="group flex items-center gap-4 p-4 rounded-2xl border hairline hover:bg-maroon-700/5 transition-colors">
                  <div className="h-16 w-20 shrink-0 rounded-lg overflow-hidden" style={{ background: `linear-gradient(135deg, ${s.hero.c1} 0%, ${s.hero.c2} 100%)` }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 mb-1">{Array.from({ length: s.rating }).map((_, i) => <Star key={i} className="h-3 w-3 fill-gold text-gold" />)}</div>
                    <div className="font-display text-lg text-ink group-hover:text-maroon-700 leading-tight">{s.company}</div>
                    <div className="text-[12px] text-ink/50 line-clamp-1">{s.tagline}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink/40 group-hover:text-maroon-700 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section className="py-24 md:py-32 bg-maroon-700 text-ivory">
        <div className="container-lux text-center max-w-3xl">
          <p className="eyebrow text-gold mb-6">Ready to spec your rigid box?</p>
          <h2 className="h-display text-5xl md:text-7xl mb-8 text-balance">Build yours in <em className="italic text-gold">eight days</em>.</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/products/rigid-boxes/luxury-magnetic" className="btn-shine inline-flex items-center gap-2 px-7 py-4 rounded-full bg-ivory text-maroon-800 hover:bg-white transition-colors"><span className="text-[14px] font-medium">Configure a Rigid Box</span><ArrowUpRight className="h-4 w-4" /></Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-ivory/25 hover:border-ivory/50 transition-colors"><span className="text-[14px] font-medium">Request Free Design</span><ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
