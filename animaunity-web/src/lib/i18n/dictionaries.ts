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
  getCommunityHeroDictionary,
  type CommunityHeroDictionary,
} from '@/app/(landing)/community/_components/hero-section.dictionary';
import {
  getQuickLinksDictionary,
  type QuickLinksDictionary,
} from '@/app/(landing)/community/_components/quick-links.dictionary';
import {
  getBottomCtaDictionary,
  type BottomCtaDictionary,
} from '@/app/(landing)/community/_components/bottom-cta.dictionary';
import {
  getSidebarNavDictionary,
  type SidebarNavDictionary,
} from '@/app/(landing)/community/_components/sidebar-nav.dictionary';
import {
  getSidebarWidgetsDictionary,
  type SidebarWidgetsDictionary,
} from '@/app/(landing)/community/_components/sidebar-widgets.dictionary';
import {
  getPostFeedDictionary,
  type PostFeedDictionary,
} from '@/app/(landing)/community/_components/post-feed.dictionary';
import {
  getRelationshipHeroDictionary,
  type RelationshipHeroDictionary,
} from '@/app/(landing)/features/relationships/_components/relationship-hero.dictionary';
import {
  getRelationshipStatsDictionary,
  type RelationshipStatsDictionary,
} from '@/app/(landing)/features/relationships/_components/relationship-stats.dictionary';
import {
  getRelationshipHowItWorksDictionary,
  type RelationshipHowItWorksDictionary,
} from '@/app/(landing)/features/relationships/_components/relationship-how-it-works.dictionary';
import {
  getRelationshipTestimonialsDictionary,
  type RelationshipTestimonialsDictionary,
} from '@/app/(landing)/features/relationships/_components/relationship-testimonials.dictionary';
import {
  getRelationshipCtaDictionary,
  type RelationshipCtaDictionary,
} from '@/app/(landing)/features/relationships/_components/relationship-cta.dictionary';
import {
  getFeaturesBottomCtaDictionary,
  type FeaturesBottomCtaDictionary,
} from '@/app/(landing)/features/_components/features-bottom-cta.dictionary';
import {
  getImpactHeroDictionary,
  type ImpactHeroDictionary,
} from '@/app/(landing)/impact/_components/hero-section.dictionary';
import {
  getImpactMetricsDictionary,
  type ImpactMetricsDictionary,
} from '@/app/(landing)/impact/_components/impact-metrics.dictionary';
import {
  getImpactDashboardDictionary,
  type ImpactDashboardDictionary,
} from '@/app/(landing)/impact/_components/impact-dashboard.dictionary';
import {
  getImpactStoriesDictionary,
  type ImpactStoriesDictionary,
} from '@/app/(landing)/impact/_components/real-stories.dictionary';
import {
  getImpactBottomCtaDictionary,
  type ImpactBottomCtaDictionary,
} from '@/app/(landing)/impact/_components/bottom-cta.dictionary';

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
  communityHero: CommunityHeroDictionary;
  communityQuickLinks: QuickLinksDictionary;
  communityBottomCta: BottomCtaDictionary;
  communitySidebarNav: SidebarNavDictionary;
  communitySidebarWidgets: SidebarWidgetsDictionary;
  communityPostFeed: PostFeedDictionary;
  relationshipHero: RelationshipHeroDictionary;
  relationshipStats: RelationshipStatsDictionary;
  relationshipHowItWorks: RelationshipHowItWorksDictionary;
  relationshipTestimonials: RelationshipTestimonialsDictionary;
  relationshipCta: RelationshipCtaDictionary;
  featuresBottomCta: FeaturesBottomCtaDictionary;
  impactHero: ImpactHeroDictionary;
  impactMetrics: ImpactMetricsDictionary;
  impactDashboard: ImpactDashboardDictionary;
  impactStories: ImpactStoriesDictionary;
  impactBottomCta: ImpactBottomCtaDictionary;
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
    communityHero: getCommunityHeroDictionary(safeLocale),
    communityQuickLinks: getQuickLinksDictionary(safeLocale),
    communityBottomCta: getBottomCtaDictionary(safeLocale),
    communitySidebarNav: getSidebarNavDictionary(safeLocale),
    communitySidebarWidgets: getSidebarWidgetsDictionary(safeLocale),
    communityPostFeed: getPostFeedDictionary(safeLocale),
    relationshipHero: getRelationshipHeroDictionary(safeLocale),
    relationshipStats: getRelationshipStatsDictionary(safeLocale),
    relationshipHowItWorks: getRelationshipHowItWorksDictionary(safeLocale),
    relationshipTestimonials: getRelationshipTestimonialsDictionary(safeLocale),
    relationshipCta: getRelationshipCtaDictionary(safeLocale),
    featuresBottomCta: getFeaturesBottomCtaDictionary(safeLocale),
    impactHero: getImpactHeroDictionary(safeLocale),
    impactMetrics: getImpactMetricsDictionary(safeLocale),
    impactDashboard: getImpactDashboardDictionary(safeLocale),
    impactStories: getImpactStoriesDictionary(safeLocale),
    impactBottomCta: getImpactBottomCtaDictionary(safeLocale),
  };
}
