import React from 'react';
import { HeroSection } from './_components/hero-section';
import { FeaturesSection } from './_components/features-section';
import { CtaSection } from './_components/cta-section';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F6] text-[#111827] font-sans antialiased selection:bg-[#059669] selection:text-white">
      <main>
        <HeroSection />
        <FeaturesSection />
        <CtaSection />
      </main>
    </div>
  );
}
