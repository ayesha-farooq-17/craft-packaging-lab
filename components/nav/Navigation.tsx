'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Products', href: '/products' },
  { label: 'Inspiration', href: '/inspiration' },
  { label: 'Materials', href: '/#materials' },
  { label: 'Blog', href: '/blog' },
  { label: 'Stories', href: '/success-stories' },
  { label: 'About', href: '/about' },
  { label: 'AI Assistant', href: '/ai-assistant' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
      className={`sticky top-0 z-40 transition-all duration-500 ${scrolled ? 'glass border-b hairline' : 'bg-transparent'}`}
    >
      <nav className="container-lux flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <svg width="28" height="28" viewBox="0 0 32 32" className="transition-transform duration-500 group-hover:rotate-12">
            <path d="M4 10 L16 4 L28 10 L28 22 L16 28 L4 22 Z" fill="none" stroke="#5B1020" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M4 10 L16 16 L28 10 M16 16 L16 28" fill="none" stroke="#5B1020" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="16" cy="16" r="1.5" fill="#C9A876" />
          </svg>
          <div className="font-display text-[19px] tracking-[-0.01em] leading-none">
            <span className="text-maroon-700 font-medium">Custom Packaging</span>
            <span className="text-ink/50 font-light italic"> Lane</span>
          </div>
        </a>

        {/* Center nav */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8 text-[13px] tracking-wide">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="group relative text-ink/75 hover:text-maroon-700 transition-colors">
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-maroon-700 transition-all duration-500 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <a href="#quote" className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-maroon-700 text-ivory text-[13px] font-medium tracking-wide btn-shine hover:bg-maroon-800 transition-colors">
            Get a Quote
          </a>
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-ivory/95 backdrop-blur border-t hairline"
          >
            <ul className="container-lux py-6 flex flex-col gap-4">
              {NAV_LINKS.map((l) => (
                <li key={l.label}><a href={l.href} onClick={() => setOpen(false)} className="text-lg font-display text-ink">{l.label}</a></li>
              ))}
              <li><a href="#quote" onClick={() => setOpen(false)} className="inline-flex px-5 py-3 rounded-full bg-maroon-700 text-ivory text-sm mt-2">Get a Quote</a></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
