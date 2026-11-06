import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface RelationshipHeroDictionary {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
  floatingText: string;
  pills: {
    adoption: string;
    fosterCare: string;
    community: string;
    lifelongBond: string;
  };
  mascotAlt: string;
}

const enUS: RelationshipHeroDictionary = {
  badge: 'FEATURES • RELATIONSHIPS',
  titleLine1: 'Real Connections.',
  titleLine2: 'Lasting Bonds.',
  description:
    'The Relationship System helps animals find their forever homes, connects adopters with trusted shelters, and builds lifelong relationships between people and their pets — because every bond matters.',
  ctaPrimary: 'Explore Relationship Features',
  ctaSecondary: 'Watch Video',
  floatingText: 'Real Homes\nReal Hearts',
  pills: {
    adoption: 'Adoption',
    fosterCare: 'Foster Care',
    community: 'Community',
    lifelongBond: 'Lifelong Bond',
  },
  mascotAlt: 'Relationship Mascots',
};

export const relationshipHeroDictionaries: LocalizedDictionary<RelationshipHeroDictionary> = {
  'id-ID': {
    badge: 'FITUR • HUBUNGAN',
    titleLine1: 'Koneksi Nyata.',
    titleLine2: 'Ikatan Abadi.',
    description:
      'Sistem Hubungan membantu hewan menemukan rumah selamanya, menghubungkan calon adopter dengan shelter tepercaya, dan membangun hubungan seumur hidup antara manusia dan hewan peliharaannya — karena setiap ikatan berarti.',
    ctaPrimary: 'Jelajahi Fitur Hubungan',
    ctaSecondary: 'Tonton Video',
    floatingText: 'Rumah Nyata\nHati Nyata',
    pills: {
      adoption: 'Adopsi',
      fosterCare: 'Foster',
      community: 'Komunitas',
      lifelongBond: 'Ikatan Seumur Hidup',
    },
    mascotAlt: 'Maskot Hubungan',
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    badge: 'ФУНКЦИИ • ОТНОШЕНИЯ',
    titleLine1: 'Настоящие связи.',
    titleLine2: 'Крепкие узы.',
    description:
      'Система отношений помогает животным найти дом навсегда, связывает усыновителей с надёжными приютами и выстраивает пожизненные отношения между людьми и их питомцами — ведь каждая связь важна.',
    ctaPrimary: 'Узнать о функциях отношений',
    ctaSecondary: 'Смотреть видео',
    floatingText: 'Настоящие дома\nНастоящие сердца',
    pills: {
      adoption: 'Усыновление',
      fosterCare: 'Передержка',
      community: 'Сообщество',
      lifelongBond: 'Связь на всю жизнь',
    },
    mascotAlt: 'Маскоты отношений',
  },
  'zh-CN': {
    badge: '功能 • 关系',
    titleLine1: '真诚的连接。',
    titleLine2: '持久的羁绊。',
    description:
      '关系系统帮助动物找到永远的家，让领养人与可信赖的收容所相连，并在人与宠物之间建立终身的关系——因为每一份羁绊都很重要。',
    ctaPrimary: '探索关系功能',
    ctaSecondary: '观看视频',
    floatingText: '真正的家\n真正的爱',
    pills: {
      adoption: '领养',
      fosterCare: '寄养',
      community: '社区',
      lifelongBond: '终身羁绊',
    },
    mascotAlt: '关系吉祥物',
  },
  'tr-TR': {
    badge: 'ÖZELLİKLER • İLİŞKİLER',
    titleLine1: 'Gerçek Bağlantılar.',
    titleLine2: 'Kalıcı Bağlar.',
    description:
      'İlişki Sistemi, hayvanların ömürlük yuvalarını bulmasına yardımcı olur, sahiplenenleri güvenilir barınaklarla buluşturur ve insanlarla evcil hayvanları arasında ömür boyu sürecek ilişkiler kurar — çünkü her bağ önemlidir.',
    ctaPrimary: 'İlişki Özelliklerini Keşfedin',
    ctaSecondary: 'Videoyu İzle',
    floatingText: 'Gerçek Yuvalar\nGerçek Kalpler',
    pills: {
      adoption: 'Sahiplenme',
      fosterCare: 'Geçici Bakım',
      community: 'Topluluk',
      lifelongBond: 'Ömür Boyu Bağ',
    },
    mascotAlt: 'İlişki maskotları',
  },
  'ja-JP': {
    badge: '機能 • つながり',
    titleLine1: '本物のつながり。',
    titleLine2: '続いていく絆。',
    description:
      'つながりシステムは、動物たちが一生の家を見つけ、里親希望者と信頼できるシェルターを結び、人とペットの生涯にわたる関係を育みます — どんな絆も大切だから。',
    ctaPrimary: 'つながり機能を見る',
    ctaSecondary: '動画を見る',
    floatingText: '本当の家\n本当の気持ち',
    pills: {
      adoption: '譲渡',
      fosterCare: '預かりケア',
      community: 'コミュニティ',
      lifelongBond: '生涯の絆',
    },
    mascotAlt: 'つながりのマスコット',
  },
  'ms-MY': {
    badge: 'CIRI • HUBUNGAN',
    titleLine1: 'Hubungan Sebenar.',
    titleLine2: 'Ikatan Berkekalan.',
    description:
      'Sistem Hubungan membantu haiwan menemui rumah selamanya, menghubungkan pengambil dengan pusat perlindungan dipercayai, dan membina hubungan seumur hidup antara manusia dan haiwan peliharaan mereka — kerana setiap ikatan bermakna.',
    ctaPrimary: 'Terokai Ciri Hubungan',
    ctaSecondary: 'Tonton Video',
    floatingText: 'Rumah Sebenar\nHati Sebenar',
    pills: {
      adoption: 'Pengambilan',
      fosterCare: 'Jagaan Sementara',
      community: 'Komuniti',
      lifelongBond: 'Ikatan Seumur Hidup',
    },
    mascotAlt: 'Maskot Hubungan',
  },
};

export const getRelationshipHeroDictionary = (
  locale: LocaleCode,
): RelationshipHeroDictionary => relationshipHeroDictionaries[locale];
