import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface ImpactHeroDictionary {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
  doodleLine1: string;
  doodleLine2: string;
  imageAlt: string;
}

const en: ImpactHeroDictionary = {
  badge: 'OUR IMPACT',
  titleLine1: 'Real Change.',
  titleLine2: 'Lasting Impact.',
  description:
    "Together, we're building a kinder, healthier, and more connected world for animals. Here's how Anima Unity makes a difference, and what we've achieved so far.",
  ctaPrimary: 'See Our Progress',
  ctaSecondary: 'Watch Our Story',
  doodleLine1: 'Small Actions.',
  doodleLine2: 'Big Impact.',
  imageAlt: 'Anima Unity Impact Mascots',
};

export const impactHeroDictionaries: LocalizedDictionary<ImpactHeroDictionary> = {
  'id-ID': {
    badge: 'DAMPAK KAMI',
    titleLine1: 'Perubahan Nyata.',
    titleLine2: 'Dampak Abadi.',
    description:
      'Bersama, kita membangun dunia yang lebih ramah, sehat, dan terhubung bagi hewan. Inilah cara Anima Unity membuat perbedaan, dan apa yang telah kami capai sejauh ini.',
    ctaPrimary: 'Lihat Kemajuan Kami',
    ctaSecondary: 'Tonton Kisah Kami',
    doodleLine1: 'Aksi Kecil.',
    doodleLine2: 'Dampak Besar.',
    imageAlt: 'Maskot Dampak Anima Unity',
  },
  'en-US': en,
  'en-GB': en,
  'ru-RU': {
    badge: 'НАШЕ ВЛИЯНИЕ',
    titleLine1: 'Реальные перемены.',
    titleLine2: 'Долгосрочный эффект.',
    description:
      'Вместе мы строим более добрый, здоровый и связанный мир для животных. Вот как Anima Unity меняет жизнь к лучшему и чего мы уже достигли.',
    ctaPrimary: 'Наш прогресс',
    ctaSecondary: 'Смотреть нашу историю',
    doodleLine1: 'Маленькие шаги.',
    doodleLine2: 'Большие перемены.',
    imageAlt: 'Талисманы Anima Unity',
  },
  'zh-CN': {
    badge: '我们的影响',
    titleLine1: '真实改变。',
    titleLine2: '持久影响。',
    description:
      '我们携手为动物打造更友善、更健康、更紧密相连的世界。了解 Anima Unity 如何带来改变，以及我们迄今的成果。',
    ctaPrimary: '查看我们的进展',
    ctaSecondary: '观看我们的故事',
    doodleLine1: '小小善举。',
    doodleLine2: '大大改变。',
    imageAlt: 'Anima Unity 影响力吉祥物',
  },
  'tr-TR': {
    badge: 'ETKİMİZ',
    titleLine1: 'Gerçek Değişim.',
    titleLine2: 'Kalıcı Etki.',
    description:
      'Birlikte hayvanlar için daha şefkatli, sağlıklı ve bağlantılı bir dünya kuruyoruz. Anima Unity nasıl fark yaratıyor ve şimdiye kadar neler başardık, işte burada.',
    ctaPrimary: 'İlerlememizi Gör',
    ctaSecondary: 'Hikâyemizi İzle',
    doodleLine1: 'Küçük adımlar.',
    doodleLine2: 'Büyük etki.',
    imageAlt: 'Anima Unity Etki Maskotları',
  },
  'ja-JP': {
    badge: '私たちのインパクト',
    titleLine1: '本物の変化。',
    titleLine2: '続くインパクト。',
    description:
      '私たちは動物たちのために、よりやさしく、健やかで、つながり合う世界を一緒につくっています。Anima Unity がどのように変化を生み、これまで何を達成したかをご紹介します。',
    ctaPrimary: '進捗を見る',
    ctaSecondary: 'ストーリーを見る',
    doodleLine1: '小さな行動が、',
    doodleLine2: '大きな変化に。',
    imageAlt: 'Anima Unity インパクトのマスコット',
  },
  'ms-MY': {
    badge: 'IMPAK KAMI',
    titleLine1: 'Perubahan Nyata.',
    titleLine2: 'Impak Berkekalan.',
    description:
      'Bersama, kita membina dunia yang lebih prihatin, sihat dan berhubung untuk haiwan. Inilah cara Anima Unity membuat perubahan dan apa yang telah kami capai setakat ini.',
    ctaPrimary: 'Lihat Kemajuan Kami',
    ctaSecondary: 'Tonton Kisah Kami',
    doodleLine1: 'Tindakan kecil.',
    doodleLine2: 'Impak besar.',
    imageAlt: 'Maskot Impak Anima Unity',
  },
};

export const getImpactHeroDictionary = (locale: LocaleCode): ImpactHeroDictionary =>
  impactHeroDictionaries[locale];
