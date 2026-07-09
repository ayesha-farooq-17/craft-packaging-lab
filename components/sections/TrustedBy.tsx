'use client';

import { TRUSTED_BY } from '@/lib/site-data';

export default function TrustedBy() {
  const list = [...TRUSTED_BY, ...TRUSTED_BY];
  return (
    <section className="relative py-16 md:py-20 border-y hairline bg-ivory">
      <div className="container-lux mb-8 md:mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <p className="eyebrow">Trusted by category-defining brands</p>
        <p className="text-[13px] text-ink/50">2,400+ shipped worldwide</p>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex gap-14 md:gap-20 whitespace-nowrap animate-marquee will-change-transform">
          {list.map((name, i) => (
            <span key={i} className="font-display text-[22px] md:text-[28px] text-ink/40 tracking-[0.06em]">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
