import { resolveLocale, type LocaleCode } from './locales';
import { getCommonDictionary, type CommonDictionary } from './common.dictionary';
import {
  getHeroDictionary,
  type HeroDictionary,
} from '@/app/(landing)/_components/hero-section.dictionary';
import {
  getEcosystemChapterDictionary,
  type EcosystemChapterDictionary,
} from '@/app/(landing)/_components/features-section/chapter-01-ecosystem.dictionary';
import {
  getImpactChapterDictionary,
  type ImpactChapterDictionary,
} from '@/app/(landing)/_components/features-section/chapter-02-impact.dictionary';
import {
  getCommunityChapterDictionary,
  type CommunityChapterDictionary,
} from '@/app/(landing)/_components/features-section/chapter-03-community.dictionary';

import {
  getCtaDictionary,
  type CtaDictionary,
} from '@/app/(landing)/_components/cta-section.dictionary';
import {
  getFooterDictionary,
  type FooterDictionary,
} from '@/app/(landing)/_components/footer.dictionary';
import {
  getFeaturesHeroDictionary,
  type FeaturesHeroDictionary,
} from '@/app/(landing)/features/_components/features-hero.dictionary';
import {
  getFeaturesSidebarDictionary,
  type FeaturesSidebarDictionary,
} from '@/app/(landing)/features/_components/features-sidebar.dictionary';
import {
  getFeatureCardFeaturedDictionary,
  type FeatureCardFeaturedDictionary,
} from '@/app/(landing)/features/_components/feature-card-featured.dictionary';
import {
  getFeatureCardItemDictionary,
  type FeatureCardItemDictionary,
} from '@/app/(landing)/features/_components/feature-card-item.dictionary';
import {
  getFeaturesBottomCtaDictionary,
  type FeaturesBottomCtaDictionary,
} from '@/app/(landing)/features/_components/features-bottom-cta.dictionary';

export type { LocaleCode };

export interface Dictionary extends CommonDictionary {
  hero: HeroDictionary;
  ecosystemChapter: EcosystemChapterDictionary;
  impactChapter: ImpactChapterDictionary;
  communityChapter: CommunityChapterDictionary;

  cta: CtaDictionary;
  footer: FooterDictionary;
  featuresHero: FeaturesHeroDictionary;
  featuresSidebar: FeaturesSidebarDictionary;
  featureCardFeatured: FeatureCardFeaturedDictionary;
  featureCardItem: FeatureCardItemDictionary;
  featuresBottomCta: FeaturesBottomCtaDictionary;
}

export function getDictionary(locale: LocaleCode): Dictionary {
  const safeLocale = resolveLocale(locale);
  return {
    ...getCommonDictionary(safeLocale),
    hero: getHeroDictionary(safeLocale),
    ecosystemChapter: getEcosystemChapterDictionary(safeLocale),
    impactChapter: getImpactChapterDictionary(safeLocale),
    communityChapter: getCommunityChapterDictionary(safeLocale),

    cta: getCtaDictionary(safeLocale),
    footer: getFooterDictionary(safeLocale),
    featuresHero: getFeaturesHeroDictionary(safeLocale),
    featuresSidebar: getFeaturesSidebarDictionary(safeLocale),
    featureCardFeatured: getFeatureCardFeaturedDictionary(safeLocale),
    featureCardItem: getFeatureCardItemDictionary(safeLocale),
    featuresBottomCta: getFeaturesBottomCtaDictionary(safeLocale),
  };
}
