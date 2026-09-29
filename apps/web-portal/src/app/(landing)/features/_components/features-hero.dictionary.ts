import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface FeaturesHeroDictionary {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  getStarted: string;
  watchVideo: string;
  tagline: string;
  lunaAlt: string;
  identity: string;
  relationships: string;
  health: string;
  integration: string;
}

const enUS: FeaturesHeroDictionary = {
  badge: 'FEATURES OVERVIEW',
  titleLine1: 'Explore All',
  titleLine2: 'Features',
  description:
    'Everything you need for a safer, healthier, and happier life for animals. Discover how Anima Unity connects people, pets, and communities — all in one ecosystem.',
  getStarted: 'Get Started',
  watchVideo: 'Watch Video',
  tagline: 'Small steps create big changes',
  lunaAlt: 'Luna 3D Character',
  identity: 'IDENTITY',
  relationships: 'RELATIONSHIPS',
  health: 'HEALTH',
  integration: 'INTEGRATION',
};

export const featuresHeroDictionaries: LocalizedDictionary<FeaturesHeroDictionary> = {
  'id-ID': {
    badge: 'RINGKASAN FITUR',
    titleLine1: 'Jelajahi Semua',
    titleLine2: 'Fitur',
    description:
      'Semua yang kamu butuhkan untuk kehidupan hewan yang lebih aman, sehat, dan bahagia. Temukan bagaimana Anima Unity menghubungkan manusia, hewan peliharaan, dan komunitas — dalam satu ekosistem.',
    getStarted: 'Mulai Sekarang',
    watchVideo: 'Tonton Video',
    tagline: 'Langkah kecil, perubahan besar',
    lunaAlt: 'Karakter 3D Luna',
    identity: 'IDENTITAS',
    relationships: 'HUBUNGAN',
    health: 'KESEHATAN',
    integration: 'INTEGRASI',
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    badge: 'ОБЗОР ФУНКЦИЙ',
    titleLine1: 'Изучите все',
    titleLine2: 'функции',
    description:
      'Всё необходимое для более безопасной, здоровой и счастливой жизни животных. Узнайте, как Anima Unity объединяет людей, питомцев и сообщества в единой экосистеме.',
    getStarted: 'Начать',
    watchVideo: 'Смотреть видео',
    tagline: 'Маленькие шаги — большие перемены',
    lunaAlt: '3D-персонаж Луна',
    identity: 'ЛИЧНОСТЬ',
    relationships: 'ОТНОШЕНИЯ',
    health: 'ЗДОРОВЬЕ',
    integration: 'ИНТЕГРАЦИЯ',
  },
  'zh-CN': {
    badge: '功能一览',
    titleLine1: '探索全部',
    titleLine2: '功能',
    description:
      '为动物打造更安全、更健康、更快乐生活所需的一切。了解 Anima Unity 如何在同一个生态系统中连接人、宠物与社区。',
    getStarted: '立即开始',
    watchVideo: '观看视频',
    tagline: '小小的一步，大大的改变',
    lunaAlt: '露娜 3D 角色',
    identity: '身份',
    relationships: '关系',
    health: '健康',
    integration: '整合',
  },
  'tr-TR': {
    badge: 'ÖZELLİKLERE GENEL BAKIŞ',
    titleLine1: 'Tüm Özellikleri',
    titleLine2: 'Keşfedin',
    description:
      'Hayvanlar için daha güvenli, sağlıklı ve mutlu bir yaşam için ihtiyacınız olan her şey. Anima Unity insanları, evcil hayvanları ve toplulukları tek bir ekosistemde nasıl bir araya getiriyor, keşfedin.',
    getStarted: 'Başlayın',
    watchVideo: 'Videoyu İzle',
    tagline: 'Küçük adımlar büyük değişimler yaratır',
    lunaAlt: 'Luna 3D karakteri',
    identity: 'KİMLİK',
    relationships: 'İLİŞKİLER',
    health: 'SAĞLIK',
    integration: 'ENTEGRASYON',
  },
  'ja-JP': {
    badge: '機能概要',
    titleLine1: 'すべての',
    titleLine2: '機能を見る',
    description:
      '動物たちのより安全で健やかな幸せな暮らしに必要なすべてを。Anima Unityが、人とペットとコミュニティをひとつのエコシステムでつなぐ仕組みをご覧ください。',
    getStarted: 'はじめる',
    watchVideo: '動画を見る',
    tagline: '小さな一歩が大きな変化を生む',
    lunaAlt: 'ルナの3Dキャラクター',
    identity: 'アイデンティティ',
    relationships: 'つながり',
    health: '健康',
    integration: '連携',
  },
  'ms-MY': {
    badge: 'RINGKASAN CIRI',
    titleLine1: 'Terokai Semua',
    titleLine2: 'Ciri',
    description:
      'Segala yang anda perlukan untuk kehidupan haiwan yang lebih selamat, sihat dan bahagia. Ketahui bagaimana Anima Unity menghubungkan manusia, haiwan peliharaan dan komuniti dalam satu ekosistem.',
    getStarted: 'Mulakan',
    watchVideo: 'Tonton Video',
    tagline: 'Langkah kecil membawa perubahan besar',
    lunaAlt: 'Watak 3D Luna',
    identity: 'IDENTITI',
    relationships: 'HUBUNGAN',
    health: 'KESIHATAN',
    integration: 'INTEGRASI',
  },
};

export const getFeaturesHeroDictionary = (
  locale: LocaleCode,
): FeaturesHeroDictionary => featuresHeroDictionaries[locale];
