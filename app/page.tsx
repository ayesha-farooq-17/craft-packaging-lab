import AnnouncementBar from '@/components/nav/AnnouncementBar';
import Navigation from '@/components/nav/Navigation';
import HeroSection from '@/components/sections/HeroSection';
import TrustedBy from '@/components/sections/TrustedBy';
import Categories from '@/components/sections/Categories';
import ProductShowcase from '@/components/sections/ProductShowcase';
import Industries from '@/components/sections/Industries';
import MaterialsFinishes from '@/components/sections/MaterialsFinishes';
import HowItWorks from '@/components/sections/HowItWorks';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Testimonials from '@/components/sections/Testimonials';
import FAQ from '@/components/sections/FAQ';
import QuoteCTA from '@/components/sections/QuoteCTA';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <main className="relative bg-ivory text-ink overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <HeroSection />
      <TrustedBy />
      <Categories />
      <ProductShowcase />
      <Industries />
      <MaterialsFinishes />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <QuoteCTA />
      <Footer />
    </main>
  );
}
