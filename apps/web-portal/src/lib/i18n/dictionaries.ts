import { resolveLocale, type LocaleCode } from './locales';
import { getCommonDictionary, type CommonDictionary } from './common.dictionary';
import {
  getHeroDictionary,
  type HeroDictionary,
} from '@/app/(landing)/_components/hero-section/hero.dictionary';
import {
  getEcosystemChapterDictionary,
  type EcosystemChapterDictionary,
} from '@/app/(landing)/_components/features-section/ecosystem-chapter.dictionary';
import {
  getImpactChapterDictionary,
  type ImpactChapterDictionary,
} from '@/app/(landing)/_components/features-section/impact-chapter.dictionary';
import {
  getCommunityChapterDictionary,
  type CommunityChapterDictionary,
} from '@/app/(landing)/_components/features-section/community-chapter.dictionary';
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
  };
}
