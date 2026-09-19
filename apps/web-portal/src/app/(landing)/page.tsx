import React from 'react';
import { HeroSection } from './_components/hero-section';
import { FeaturesSection } from './_components/features-section';
import { CTASection } from './_components/cta-section';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <CTASection />
    </div>
  );
}
