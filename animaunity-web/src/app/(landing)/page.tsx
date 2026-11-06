import React from 'react';
import { HeroSection } from './_components/hero-section';
import { FeaturesSection } from './_components/features-section';
import { CtaSection } from './_components/cta-section';

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <CtaSection />
    </>
  );
}
