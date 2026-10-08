import React from 'react';
import { RelationshipHero } from './_components/relationship-hero';
import { RelationshipStats } from './_components/relationship-stats';
import { RelationshipHowItWorks } from './_components/relationship-how-it-works';
import { RelationshipTestimonials } from './_components/relationship-testimonials';
import { RelationshipCta } from './_components/relationship-cta';

export default function RelationshipsFeaturePage() {
  return (
    <main className="relative flex w-full flex-col overflow-hidden bg-white">
      <RelationshipHero />
      <RelationshipStats />
      <RelationshipHowItWorks />
      <RelationshipTestimonials />
      <RelationshipCta />
    </main>
  );
}
