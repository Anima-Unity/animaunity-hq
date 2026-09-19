import React from 'react';
import { HeroSection } from './_components/hero-section';
import { FeaturesSection } from './_components/features-section';
import { CtaSection } from './_components/cta-section';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased selection:bg-[#059669] selection:text-white">
      <main>
        <HeroSection />
        <FeaturesSection />
        <CtaSection />
      </main>
    </div>
  );
}
