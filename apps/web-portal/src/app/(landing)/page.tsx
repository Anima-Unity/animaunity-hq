import React from 'react';
import { LocaleProvider } from '@/components/i18n/locale-provider';
import { Header } from './_components/header';
import { HeroSection } from './_components/hero-section';
import { FeaturesSection } from './_components/features-section';
import { ImpactStoriesSection } from './_components/impact-stories-section';
import { VetNetworkSection } from './_components/vet-network-section';
import { PawHelpSection } from './_components/pawhelp-section';
import { CommunityPreviewSection } from './_components/community-preview-section';
import { RoleGatewaySection } from './_components/role-gateway-section';
import { CtaSection } from './_components/cta-section';
import { Footer } from './_components/footer';

export const metadata = {
  title: 'Anima Unity — Platform Kesejahteraan Hewan',
  description:
    'Anima Unity menghubungkan penyelamat, shelter, adopter, dokter hewan, dan donatur agar setiap hewan dikenali, dirawat, dan dijaga sepanjang hidupnya.',
};

export default function LandingPage() {
  return (
    <LocaleProvider initialLocale="en-US">
      <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 selection:bg-primary/20 selection:text-primary">
        <Header />
        <main>
          <HeroSection />
          <FeaturesSection />
          <ImpactStoriesSection />
          <VetNetworkSection />
          <PawHelpSection />
          <CommunityPreviewSection />
          <RoleGatewaySection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </LocaleProvider>
  );
}
