'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { STATS } from '@/lib/site-data';

function Counter({ target }: { target: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Extract numeric portion
    const match = target.match(/([\d,.]+)/);
    if (!match) { el.textContent = target; return; }
    const numStr = match[1].replace(/,/g, '');
    const num = parseFloat(numStr);
    if (isNaN(num)) { el.textContent = target; return; }
    const prefix = target.slice(0, match.index!);
    const suffix = target.slice(match.index! + match[1].length);
    let done = false;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !done) {
        done = true;
        const controls = animate(0, num, {
          duration: 1.6,
          ease: [0.22, 0.61, 0.36, 1],
          onUpdate: (v) => {
            const formatted = num >= 1000 ? Math.round(v).toLocaleString() : v.toFixed(0);
            if (el) el.textContent = prefix + formatted + suffix;
          },
        });
        return () => controls.stop();
      }
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{target}</span>;
}

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-40 bg-ivory">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow mb-5">Why brands stay</p>
            <h2 className="h-display text-5xl md:text-7xl lg:text-[86px] text-ink text-balance">
              We&apos;re a studio<br />that <em className="italic text-maroon-700">manufactures</em>.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 md:pt-8 space-y-5 text-[15px] text-ink/70 leading-relaxed">
            <p>Most packaging vendors are middlemen. We&apos;re not. We own our print floors in Newark and Rotterdam — which means we control quality, speed, and price, end to end.</p>
            <p>Every order is engineered by a real packaging designer, printed on our HP Indigo and Heidelberg presses, and hand-inspected before it ships.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 border-y hairline">
          {STATS.map((s, i) => (
            <motion.div
              key={s.v}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
              className={`py-10 md:py-14 px-2 md:px-6 ${i < 2 ? 'border-b md:border-b-0' : ''} ${i % 2 === 0 ? 'border-r' : ''} md:border-r ${i === 3 ? 'md:border-r-0' : ''} hairline`}
            >
              <div className="font-display text-5xl md:text-7xl font-light text-maroon-700 mb-3">
                <Counter target={s.k} />
              </div>
              <div className="text-[13px] text-ink/60">{s.v}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
