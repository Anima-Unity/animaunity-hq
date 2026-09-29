import { FeaturesHero } from './_components/features-hero';
import { FeaturesSidebar } from './_components/features-sidebar';
import { FeatureCardFeatured } from './_components/feature-card-featured';
import { FeatureCardItem } from './_components/feature-card-item';
import { FeaturesBottomCta } from './_components/features-bottom-cta';

export default function FeaturesPage() {
  return (
    <div className="w-full bg-slate-50">
      {/* 1. HERO SECTION (FULL WIDTH) */}
      <FeaturesHero />

      {/* 2. MAIN KONTEN & SIDEBAR (WITH CONTAINER LIMIT) */}
      <div className="container mx-auto px-4 max-w-7xl pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Left */}
          <aside className="lg:col-span-3">
            <FeaturesSidebar />
          </aside>

          {/* Content Main Right */}
          <section className="lg:col-span-9 space-y-12">
            <div id="identity" className="scroll-mt-28">
              <FeatureCardFeatured />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div id="relationships" className="scroll-mt-28">
                <FeatureCardItem
                  badge="RELATIONSHIPS"
                  badgeColor="pink"
                  title="Build Meaningful Connections"
                  description="Find the right home, build lasting bonds, and be part of a caring community."
                  items={['Adoption matching', 'Foster & volunteer', 'Community events']}
                  slug="relationships"
                />
              </div>

              <div id="health" className="scroll-mt-28">
                <FeatureCardItem
                  badge="HEALTH"
                  badgeColor="emerald"
                  title="Healthier Pets, Happier Lives"
                  description="Access trusted veterinary care, track health records, and keep them in the best shape."
                  items={['Vet appointments', 'Health records', 'Vaccination reminders']}
                  slug="health"
                />
              </div>

              <div id="integration" className="scroll-mt-28">
                <FeatureCardItem
                  badge="INTEGRATION"
                  badgeColor="blue"
                  title="Physical to Digital Connectivity"
                  description="Use QR technology to bridge the real world and digital world for every animal."
                  items={['QR pet tags', 'Shelter & clinic integration', 'Government partnership']}
                  slug="integration"
                />
              </div>

              <div id="community" className="scroll-mt-28">
                <FeatureCardItem
                  badge="COMMUNITY"
                  badgeColor="purple"
                  title="Stronger Together"
                  description="A growing community of animal lovers, organizations, and changemakers working for a kinder world."
                  items={['Share stories', 'Join campaigns', 'Support each other']}
                  slug="community"
                />
              </div>
            </div>
          </section>
        </div>

        {/* CTA Banner Bawah */}
        <div className="mt-20">
          <FeaturesBottomCta />
        </div>
      </div>
    </div>
  );
}
