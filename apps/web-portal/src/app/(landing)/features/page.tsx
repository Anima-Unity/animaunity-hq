import { FeaturesHero } from './_components/features-hero';
import { FeaturesSidebar } from './_components/features-sidebar';
import { FeatureCardFeatured } from './_components/feature-card-featured';
import { FeatureCardItems } from './_components/feature-card-item';
import { FeaturesBottomCta } from './_components/features-bottom-cta';

export default function FeaturesPage() {
  return (
    <div className="w-full bg-slate-50">
      <FeaturesHero />

      <div className="container mx-auto px-4 max-w-7xl pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-3">
            <FeaturesSidebar />
          </aside>

          <section className="lg:col-span-9 space-y-12">
            <div id="identity" className="scroll-mt-28">
              <FeatureCardFeatured />
            </div>

            <FeatureCardItems />
          </section>
        </div>

        <div className="mt-20">
          <FeaturesBottomCta />
        </div>
      </div>
    </div>
  );
}
