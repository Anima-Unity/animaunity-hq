import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface SidebarNavDictionary {
  nav: {
    allPosts: string;
    adoptionStories: string;
    healthCare: string;
    petTips: string;
    community: string;
    events: string;
    volunteering: string;
  };
  searchPlaceholder: string;
  promoTitleLine1: string;
  promoTitleLine2: string;
  promoDescription: string;
  createPost: string;
  mascotAlt: string;
}

const enUS: SidebarNavDictionary = {
  nav: {
    allPosts: 'All Posts',
    adoptionStories: 'Adoption Stories',
    healthCare: 'Health & Care',
    petTips: 'Pet Tips',
    community: 'Community',
    events: 'Events',
    volunteering: 'Volunteering',
  },
  searchPlaceholder: 'Search community...',
  promoTitleLine1: 'New Here?',
  promoTitleLine2: 'Say Hello!',
  promoDescription: 'Introduce yourself and find your community.',
  createPost: 'Create Post',
  mascotAlt: 'Mascot Hello',
};

export const sidebarNavDictionaries: LocalizedDictionary<SidebarNavDictionary> = {
  'id-ID': {
    nav: {
      allPosts: 'Semua Postingan',
      adoptionStories: 'Kisah Adopsi',
      healthCare: 'Kesehatan & Perawatan',
      petTips: 'Tips Hewan',
      community: 'Komunitas',
      events: 'Acara',
      volunteering: 'Relawan',
    },
    searchPlaceholder: 'Cari di komunitas...',
    promoTitleLine1: 'Baru di Sini?',
    promoTitleLine2: 'Ayo Menyapa!',
    promoDescription: 'Perkenalkan dirimu dan temukan komunitasmu.',
    createPost: 'Buat Postingan',
    mascotAlt: 'Maskot Menyapa',
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    nav: {
      allPosts: 'Все публикации',
      adoptionStories: 'Истории усыновления',
      healthCare: 'Здоровье и уход',
      petTips: 'Советы по уходу',
      community: 'Сообщество',
      events: 'События',
      volunteering: 'Волонтёрство',
    },
    searchPlaceholder: 'Поиск по сообществу...',
    promoTitleLine1: 'Вы здесь впервые?',
    promoTitleLine2: 'Скажите привет!',
    promoDescription: 'Представьтесь и найдите своё сообщество.',
    createPost: 'Создать публикацию',
    mascotAlt: 'Маскот здоровается',
  },
  'zh-CN': {
    nav: {
      allPosts: '全部帖子',
      adoptionStories: '领养故事',
      healthCare: '健康与护理',
      petTips: '养宠贴士',
      community: '社区',
      events: '活动',
      volunteering: '志愿服务',
    },
    searchPlaceholder: '搜索社区...',
    promoTitleLine1: '新朋友？',
    promoTitleLine2: '打个招呼吧！',
    promoDescription: '介绍一下自己，找到属于你的社区。',
    createPost: '发布帖子',
    mascotAlt: '打招呼的吉祥物',
  },
  'tr-TR': {
    nav: {
      allPosts: 'Tüm Gönderiler',
      adoptionStories: 'Sahiplenme Hikâyeleri',
      healthCare: 'Sağlık ve Bakım',
      petTips: 'Evcil Hayvan İpuçları',
      community: 'Topluluk',
      events: 'Etkinlikler',
      volunteering: 'Gönüllülük',
    },
    searchPlaceholder: 'Toplulukta ara...',
    promoTitleLine1: 'Burada Yeni misiniz?',
    promoTitleLine2: 'Merhaba Deyin!',
    promoDescription: 'Kendinizi tanıtın ve topluluğunuzu bulun.',
    createPost: 'Gönderi Oluştur',
    mascotAlt: 'Merhaba diyen maskot',
  },
  'ja-JP': {
    nav: {
      allPosts: 'すべての投稿',
      adoptionStories: '譲渡ストーリー',
      healthCare: '健康とケア',
      petTips: 'ペットのヒント',
      community: 'コミュニティ',
      events: 'イベント',
      volunteering: 'ボランティア',
    },
    searchPlaceholder: 'コミュニティを検索...',
    promoTitleLine1: 'はじめまして？',
    promoTitleLine2: 'あいさつしよう！',
    promoDescription: '自己紹介して、あなたのコミュニティを見つけよう。',
    createPost: '投稿を作成',
    mascotAlt: 'あいさつするマスコット',
  },
  'ms-MY': {
    nav: {
      allPosts: 'Semua Siaran',
      adoptionStories: 'Kisah Pengambilan',
      healthCare: 'Kesihatan & Penjagaan',
      petTips: 'Tip Haiwan',
      community: 'Komuniti',
      events: 'Acara',
      volunteering: 'Kesukarelawanan',
    },
    searchPlaceholder: 'Cari dalam komuniti...',
    promoTitleLine1: 'Baru di Sini?',
    promoTitleLine2: 'Ucap Helo!',
    promoDescription: 'Perkenalkan diri anda dan cari komuniti anda.',
    createPost: 'Buat Siaran',
    mascotAlt: 'Maskot menyapa',
  },
};

export const getSidebarNavDictionary = (
  locale: LocaleCode,
): SidebarNavDictionary => sidebarNavDictionaries[locale];
