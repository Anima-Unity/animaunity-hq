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

export type { LocaleCode };

export interface Dictionary extends CommonDictionary {
  hero: HeroDictionary;
  ecosystemChapter: EcosystemChapterDictionary;
  impactChapter: ImpactChapterDictionary;
}

export function getDictionary(locale: LocaleCode): Dictionary {
  const safeLocale = resolveLocale(locale);
  return {
    ...getCommonDictionary(safeLocale),
    hero: getHeroDictionary(safeLocale),
    ecosystemChapter: getEcosystemChapterDictionary(safeLocale),
    impactChapter: getImpactChapterDictionary(safeLocale),
  };
}
