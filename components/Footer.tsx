'use client';

import { Instagram, Linkedin, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-ink text-ivory">
      <div className="container-lux pt-20 md:pt-28 pb-8">
        <div className="grid grid-cols-12 gap-8 mb-16 md:mb-20">
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <svg width="32" height="32" viewBox="0 0 32 32">
                <path d="M4 10 L16 4 L28 10 L28 22 L16 28 L4 22 Z" fill="none" stroke="#FAF8F5" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M4 10 L16 16 L28 10 M16 16 L16 28" fill="none" stroke="#FAF8F5" strokeWidth="1.5" strokeLinejoin="round" />
                <circle cx="16" cy="16" r="1.5" fill="#C9A876" />
              </svg>
              <div className="font-display text-xl">
                <span className="text-ivory">Custom Packaging</span>
                <span className="text-ivory/50 italic"> Lane</span>
              </div>
            </div>
            <p className="font-display text-3xl md:text-4xl font-light text-ivory leading-[1.15] max-w-md text-balance">
              Packaging that opens like a moment.
            </p>
            <form className="mt-8 flex items-center gap-2 max-w-md">
              <input placeholder="you@brand.com" className="flex-1 bg-ivory/5 border border-ivory/15 rounded-full px-5 py-3 text-[13px] text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold" />
              <button type="button" className="h-11 w-11 rounded-full bg-gold text-maroon-900 flex items-center justify-center hover:bg-gold-light transition-colors">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="col-span-6 md:col-span-2">
            <p className="eyebrow text-ivory/40 mb-5">Products</p>
            <ul className="space-y-3 text-[13px] text-ivory/70">
              {['Mailer Boxes', 'Rigid Boxes', 'Kraft Boxes', 'Cosmetic', 'Food', 'CBD'].map((l) => (
                <li key={l}><a href="#" className="hover:text-gold transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 md:col-span-2">
            <p className="eyebrow text-ivory/40 mb-5">Studio</p>
            <ul className="space-y-3 text-[13px] text-ivory/70">
              {['About', 'Process', 'Journal', 'Careers', 'Contact'].map((l) => (
                <li key={l}><a href="#" className="hover:text-gold transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-3">
            <p className="eyebrow text-ivory/40 mb-5">Locations</p>
            <div className="text-[13px] text-ivory/70 leading-relaxed space-y-4">
              <div>
                <div className="text-ivory/90 mb-1">Newark Studio</div>
                14 Ferry Street, Newark NJ 07105<br />
                +1 (973) 555-0142
              </div>
              <div>
                <div className="text-ivory/90 mb-1">Rotterdam Studio</div>
                Wilhelminakade 91, 3072 AP<br />
                +31 (0)10 555 0142
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-ivory/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12px] text-ivory/50">
          <div>© {new Date().getFullYear()} Custom Packaging Lane. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gold transition-colors flex items-center gap-2"><Instagram className="h-4 w-4" /> Instagram</a>
            <a href="#" className="hover:text-gold transition-colors flex items-center gap-2"><Linkedin className="h-4 w-4" /> LinkedIn</a>
          </div>
          <div className="opacity-70">Designed & manufactured in NJ + NL</div>
        </div>
      </div>

      {/* Massive wordmark */}
      <div className="overflow-hidden select-none">
        <div className="font-display font-light text-[16vw] leading-[0.9] text-ivory/[0.04] tracking-[-0.03em] whitespace-nowrap px-6 -mb-4">
          Custom Packaging Lane
        </div>
      </div>
    </footer>
  );
}
