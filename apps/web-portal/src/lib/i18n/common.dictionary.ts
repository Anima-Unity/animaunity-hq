import type { LocaleCode, LocalizedDictionary } from './locales';

export interface CommonDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    ecosystem: string;
    identity: string;
    relationships: string;
    integration: string;
    community: string;
    login: string;
    explore: string;
  };
  regional: {
    regionName: string;
    currency: string;
  };
}

export const commonDictionaries: LocalizedDictionary<CommonDictionary> = {
  'id-ID': {
    meta: {
      title: 'Anima Unity — Ruang Cerita & Perawatan Hewan',
      description: 'Menghubungkan anabul sama orang-orang, riwayat kesehatan, dan komunitas yang peduli.',
    },
    nav: {
      ecosystem: 'Ekosistem',
      identity: 'Identitas',
      relationships: 'Koneksi',
      integration: 'Perawatan',
      community: 'Komunitas',
      login: 'Masuk',
      explore: 'Jelajahi Anima Unity',
    },
    regional: {
      regionName: 'Indonesia',
      currency: 'IDR',
    },
  },
  'en-US': {
    meta: {
      title: 'Anima Unity — An Ecosystem for Animal Lives',
      description: 'Connecting animals with the people, care, and communities that become part of their journey.',
    },
    nav: {
      ecosystem: 'Ecosystem',
      identity: 'Identity',
      relationships: 'Relationships',
      integration: 'Care',
      community: 'Community',
      login: 'Sign In',
      explore: 'Explore Anima Unity',
    },
    regional: {
      regionName: 'United States',
      currency: 'USD',
    },
  },
  'en-GB': {
    meta: {
      title: 'Anima Unity — An Ecosystem for Animal Lives',
      description: 'Connecting animals with the people, care, and communities that become part of their journey.',
    },
    nav: {
      ecosystem: 'Ecosystem',
      identity: 'Identity',
      relationships: 'Relationships',
      integration: 'Care',
      community: 'Community',
      login: 'Sign In',
      explore: 'Explore Anima Unity',
    },
    regional: {
      regionName: 'United Kingdom',
      currency: 'GBP',
    },
  },
  'ru-RU': {
    meta: {
      title: 'Anima Unity — Экосистема ухода за животными',
      description: 'Объединяем животных с людьми, историей здоровья и заботливым сообществом.',
    },
    nav: {
      ecosystem: 'Экосистема',
      identity: 'Идентификация',
      relationships: 'Связи',
      integration: 'Уход',
      community: 'Сообщество',
      login: 'Войти',
      explore: 'Исследовать Anima Unity',
    },
    regional: {
      regionName: 'Россия',
      currency: 'RUB',
    },
  },
  'zh-CN': {
    meta: {
      title: 'Anima Unity — 伴侣动物关爱生态系统',
      description: '连接宠物与守护者、医疗记录以及关爱社区。',
    },
    nav: {
      ecosystem: '生态系统',
      identity: '身份标识',
      relationships: '关系链',
      integration: '医疗护理',
      community: '社区',
      login: '登录',
      explore: '探索 Anima Unity',
    },
    regional: {
      regionName: '中国',
      currency: 'CNY',
    },
  },
  'tr-TR': {
    meta: {
      title: 'Anima Unity — Hayvan Yaşamı & Bakım Ekosistemi',
      description: 'Sevimli dostlarımızı insanlarla, sağlık geçmişiyle ve duyarlı topluluklarla buluşturuyoruz.',
    },
    nav: {
      ecosystem: 'Ekosistem',
      identity: 'Kimlik',
      relationships: 'Bağlantılar',
      integration: 'Bakım',
      community: 'Topluluk',
      login: 'Giriş Yap',
      explore: "Anima Unity'yi Keşfet",
    },
    regional: {
      regionName: 'Türkiye (İstanbul)',
      currency: 'TRY',
    },
  },
  'ja-JP': {
    meta: {
      title: 'Anima Unity — 動物の命とケアをつなぐエコシステム',
      description: '伴侶動物を人、医療履歴、温かいコミュニティとつなぎます。',
    },
    nav: {
      ecosystem: 'エコシステム',
      identity: 'アイデンティティ',
      relationships: 'つながり',
      integration: 'ケア',
      community: 'コミュニティ',
      login: 'ログイン',
      explore: 'Anima Unity を探索',
    },
    regional: {
      regionName: '日本',
      currency: 'JPY',
    },
  },
  'ms-MY': {
    meta: {
      title: 'Anima Unity — Ekosistem Kebajikan & Penjagaan Haiwan',
      description: 'Menghubungkan haiwan dengan penjaga, rekod kesihatan, dan komuniti yang prihatin.',
    },
    nav: {
      ecosystem: 'Ekosistem',
      identity: 'Identiti',
      relationships: 'Hubungan',
      integration: 'Penjagaan',
      community: 'Komuniti',
      login: 'Log Masuk',
      explore: 'Jelajahi Anima Unity',
    },
    regional: {
      regionName: 'Malaysia',
      currency: 'MYR',
    },
  },
};

export const getCommonDictionary = (locale: LocaleCode): CommonDictionary =>
  commonDictionaries[locale];
