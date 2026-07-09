'use client';

import { useRef, useEffect, useState } from 'react';
import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import Footer from '@/components/Footer';
import ProductHero from '@/components/product/ProductHero';
import Configurator from '@/components/product/Configurator';
import MaterialSelector from '@/components/product/MaterialSelector';
import AddOns from '@/components/product/AddOns';
import ProductFeatures from '@/components/product/ProductFeatures';
import BestSellers from '@/components/product/BestSellers';
import RelatedProducts from '@/components/product/RelatedProducts';
import ProcessTimeline from '@/components/product/ProcessTimeline';
import Reviews from '@/components/product/Reviews';
import ProductFAQ from '@/components/product/ProductFAQ';
import SupportSection from '@/components/product/SupportSection';
import FinalCTA from '@/components/product/FinalCTA';
import { DEFAULT_CONFIG, type ProductConfig } from '@/lib/product-data';

export default function CandleDustCoversPage() {
  const [config, setConfig] = useState<ProductConfig>(DEFAULT_CONFIG);
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.querySelector('section');
      const h = heroEl?.getBoundingClientRect().height || window.innerHeight;
      scrollRef.current = Math.min(Math.max(window.scrollY / h, 0), 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const patch = (p: Partial<ProductConfig>) => setConfig((c) => ({ ...c, ...p }));

  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <ProductHero config={config} scrollRef={scrollRef} />
      <Configurator config={config} onChange={patch} />
      <MaterialSelector value={config.material} onChange={(k) => patch({ material: k })} />
      <AddOns value={config.addons} onChange={(v) => patch({ addons: v })} />
      <ProductFeatures />
      <BestSellers />
      <ProcessTimeline />
      <Reviews />
      <RelatedProducts />
      <ProductFAQ />
      <SupportSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
