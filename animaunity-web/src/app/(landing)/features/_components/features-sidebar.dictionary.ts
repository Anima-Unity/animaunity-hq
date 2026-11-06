import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface FeaturesSidebarDictionary {
  categories: {
    all: string;
    identity: string;
    relationships: string;
    health: string;
    integration: string;
    community: string;
  };
  betterTogetherLine1: string;
  betterTogetherLine2: string;
  betterTogetherAlt: string;
  ecosystemTitleLine1: string;
  ecosystemTitleLine2: string;
  ecosystemDescription: string;
}

const enUS: FeaturesSidebarDictionary = {
  categories: {
    all: 'All Features',
    identity: 'Identity',
    relationships: 'Relationships',
    health: 'Health',
    integration: 'Integration',
    community: 'Community',
  },
  betterTogetherLine1: 'Better',
  betterTogetherLine2: 'Together',
  betterTogetherAlt: 'Better Together Characters',
  ecosystemTitleLine1: 'One Ecosystem.',
  ecosystemTitleLine2: 'Many Possibilities.',
  ecosystemDescription:
    'From identity to adoption, healthcare to community — Anima Unity brings it all together for every animal.',
};

export const featuresSidebarDictionaries: LocalizedDictionary<FeaturesSidebarDictionary> = {
  'id-ID': {
    categories: {
      all: 'Semua Fitur',
      identity: 'Identitas',
      relationships: 'Hubungan',
      health: 'Kesehatan',
      integration: 'Integrasi',
      community: 'Komunitas',
    },
    betterTogetherLine1: 'Lebih Baik',
    betterTogetherLine2: 'Bersama',
    betterTogetherAlt: 'Karakter Lebih Baik Bersama',
    ecosystemTitleLine1: 'Satu Ekosistem.',
    ecosystemTitleLine2: 'Banyak Kemungkinan.',
    ecosystemDescription:
      'Dari identitas hingga adopsi, layanan kesehatan hingga komunitas — Anima Unity menyatukan semuanya untuk setiap hewan.',
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    categories: {
      all: 'Все функции',
      identity: 'Личность',
      relationships: 'Отношения',
      health: 'Здоровье',
      integration: 'Интеграция',
      community: 'Сообщество',
    },
    betterTogetherLine1: 'Вместе',
    betterTogetherLine2: 'лучше',
    betterTogetherAlt: 'Персонажи «Вместе лучше»',
    ecosystemTitleLine1: 'Одна экосистема.',
    ecosystemTitleLine2: 'Множество возможностей.',
    ecosystemDescription:
      'От идентификации до усыновления, от здравоохранения до сообщества — Anima Unity объединяет всё это для каждого животного.',
  },
  'zh-CN': {
    categories: {
      all: '全部功能',
      identity: '身份',
      relationships: '关系',
      health: '健康',
      integration: '整合',
      community: '社区',
    },
    betterTogetherLine1: '携手',
    betterTogetherLine2: '更美好',
    betterTogetherAlt: '携手更美好角色',
    ecosystemTitleLine1: '一个生态系统。',
    ecosystemTitleLine2: '无限可能。',
    ecosystemDescription:
      '从身份到领养，从医疗到社区——Anima Unity 为每一只动物汇聚一切。',
  },
  'tr-TR': {
    categories: {
      all: 'Tüm Özellikler',
      identity: 'Kimlik',
      relationships: 'İlişkiler',
      health: 'Sağlık',
      integration: 'Entegrasyon',
      community: 'Topluluk',
    },
    betterTogetherLine1: 'Birlikte',
    betterTogetherLine2: 'Daha İyi',
    betterTogetherAlt: 'Birlikte Daha İyi karakterleri',
    ecosystemTitleLine1: 'Tek Ekosistem.',
    ecosystemTitleLine2: 'Sayısız Olasılık.',
    ecosystemDescription:
      'Kimlikten sahiplenmeye, sağlık hizmetlerinden topluluğa — Anima Unity her hayvan için hepsini bir araya getiriyor.',
  },
  'ja-JP': {
    categories: {
      all: 'すべての機能',
      identity: 'アイデンティティ',
      relationships: 'つながり',
      health: '健康',
      integration: '連携',
      community: 'コミュニティ',
    },
    betterTogetherLine1: 'ともに',
    betterTogetherLine2: 'よりよく',
    betterTogetherAlt: 'ともによりよくのキャラクター',
    ecosystemTitleLine1: 'ひとつのエコシステム。',
    ecosystemTitleLine2: '広がる可能性。',
    ecosystemDescription:
      'アイデンティティから譲渡、医療からコミュニティまで — Anima Unityがすべての動物のためにひとつにまとめます。',
  },
  'ms-MY': {
    categories: {
      all: 'Semua Ciri',
      identity: 'Identiti',
      relationships: 'Hubungan',
      health: 'Kesihatan',
      integration: 'Integrasi',
      community: 'Komuniti',
    },
    betterTogetherLine1: 'Lebih Baik',
    betterTogetherLine2: 'Bersama',
    betterTogetherAlt: 'Watak Lebih Baik Bersama',
    ecosystemTitleLine1: 'Satu Ekosistem.',
    ecosystemTitleLine2: 'Pelbagai Kemungkinan.',
    ecosystemDescription:
      'Daripada identiti hingga pengangkatan, penjagaan kesihatan hingga komuniti — Anima Unity menyatukan semuanya untuk setiap haiwan.',
  },
};

export const getFeaturesSidebarDictionary = (
  locale: LocaleCode,
): FeaturesSidebarDictionary => featuresSidebarDictionaries[locale];
