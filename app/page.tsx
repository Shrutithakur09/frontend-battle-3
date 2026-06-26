import { Hero } from '@/components/Hero';
import { BentoAccordion } from '@/components/BentoAccordion';
import { PricingMatrix } from '@/components/PricingMatrix';
import { Features } from '@/components/Features';
import { Footer } from '@/components/Footer';

export default function Page() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <BentoAccordion />
      <PricingMatrix />
      <Footer />
    </main>
  );
}
