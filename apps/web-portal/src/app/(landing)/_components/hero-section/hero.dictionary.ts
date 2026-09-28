import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface HeroDictionary {
  badge: string;
  titleLead: string;
  titleHighlight: string;
  titleEnd: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
  social: {
    title: string;
    subtitle: string;
  };
  mascot: {
    meet: string;
    name: string;
    tagline: string;
  };
  labels: {
    identity: string;
    identityDesc: string;
    integration: string;
    integrationItems: {
      health: string;
      relationships: string;
      community: string;
    };
    integrationShort: string;
  };
  card: {
    brand: string;
    name: string;
    breed: string;
    idLabel: string;
    idValue: string;
    bornLabel: string;
    bornValue: string;
    breedLabel: string;
    genderLabel: string;
    genderValue: string;
    tagline: string;
  };
  closing: {
    line1: string;
    line2: string;
  };
}

export const heroDictionaries: LocalizedDictionary<HeroDictionary> = {
  'id-ID': {
    badge: 'Masa Depan Yang Lebih Aman & Bijak',
    titleLead: 'Tiap Anabul',
    titleHighlight: 'Punya',
    titleEnd: 'Cerita Sendiri',
    description: 'Anima Unity menjaga cerita tersebut tetap terhubung—mulai dari identitas digital, riwayat perawatan, hingga komunitas yang peduli di sekitar mereka.',
    ctaPrimary: 'Jelajahi Ekosistem',
    ctaSecondary: 'Cara Kerja',
    social: {
      title: '1.200+ Anabul Terbantu',
      subtitle: 'Gabung komunitas peduli yang terus tumbuh',
    },
    mascot: {
      meet: 'Kenalan sama',
      name: 'Luna ♡',
      tagline: 'Identitas menyatukan kita.',
    },
    labels: {
      identity: 'Identitas',
      identityDesc: 'Pass digital yang aman',
      integration: 'Integrasi',
      integrationItems: {
        health: 'Catatan kesehatan',
        relationships: 'Koneksi',
        community: 'Dukungan komunitas',
      },
      integrationShort: 'Kesehatan, Koneksi, Komunitas',
    },
    card: {
      brand: 'Anima Unity®',
      name: 'Luna',
      breed: 'Domestic Short Hair',
      idLabel: 'ID',
      idValue: 'AU-00012345',
      bornLabel: 'Lahir',
      bornValue: '2023-04-12',
      breedLabel: 'Ras',
      genderLabel: 'Jenis Kelamin',
      genderValue: 'Betina',
      tagline: 'Scan buat terhubung sama satu kehidupan ♡',
    },
    closing: {
      line1: 'Lebih Baik',
      line2: 'Bersama ♡',
    },
  },
  'en-US': {
    badge: 'A SAFER, KINDER TOMORROW',
    titleLead: 'Every Animal',
    titleHighlight: 'Carries',
    titleEnd: 'A Story',
    description: 'Anima Unity helps keep that story connected—from identity and the people who care, to care history and the community around them.',
    ctaPrimary: 'Explore the Ecosystem',
    ctaSecondary: 'See How It Works',
    social: {
      title: '1,200+ Animals Helped',
      subtitle: 'Join a growing community of care',
    },
    mascot: {
      meet: 'Meet',
      name: 'Luna ♡',
      tagline: 'Identity brings us together.',
    },
    labels: {
      identity: 'Identity',
      identityDesc: 'Secure digital pass',
      integration: 'Integration',
      integrationItems: {
        health: 'Health records',
        relationships: 'Relationships',
        community: 'Community support',
      },
      integrationShort: 'Health, Rel, Comm',
    },
    card: {
      brand: 'Anima Unity®',
      name: 'Luna',
      breed: 'Domestic Short Hair',
      idLabel: 'ID',
      idValue: 'AU-00012345',
      bornLabel: 'Born',
      bornValue: '2023-04-12',
      breedLabel: 'Breed',
      genderLabel: 'Gender',
      genderValue: 'Female',
      tagline: 'Scan to connect a life ♡',
    },
    closing: {
      line1: 'Better',
      line2: 'Together ♡',
    },
  },
  'en-GB': {
    badge: 'A SAFER, KINDER TOMORROW',
    titleLead: 'Every Animal',
    titleHighlight: 'Carries',
    titleEnd: 'A Story',
    description: 'Anima Unity helps keep that story connected—from identity and the people who care, to care history and the community around them.',
    ctaPrimary: 'Explore the Ecosystem',
    ctaSecondary: 'See How It Works',
    social: {
      title: '1,200+ Animals Helped',
      subtitle: 'Join a growing community of care',
    },
    mascot: {
      meet: 'Meet',
      name: 'Luna ♡',
      tagline: 'Identity brings us together.',
    },
    labels: {
      identity: 'Identity',
      identityDesc: 'Secure digital pass',
      integration: 'Integration',
      integrationItems: {
        health: 'Health records',
        relationships: 'Relationships',
        community: 'Community support',
      },
      integrationShort: 'Health, Rel, Comm',
    },
    card: {
      brand: 'Anima Unity®',
      name: 'Luna',
      breed: 'Domestic Short Hair',
      idLabel: 'ID',
      idValue: 'AU-00012345',
      bornLabel: 'Born',
      bornValue: '2023-04-12',
      breedLabel: 'Breed',
      genderLabel: 'Gender',
      genderValue: 'Female',
      tagline: 'Scan to connect a life ♡',
    },
    closing: {
      line1: 'Better',
      line2: 'Together ♡',
    },
  },
  'ru-RU': {
    badge: 'БОЛЕЕ БЕЗОПАСНОЕ И ДОБРОЕ ЗАВТРА',
    titleLead: 'У каждого питомца',
    titleHighlight: 'есть',
    titleEnd: 'своя история',
    description: 'Anima Unity сохраняет эту историю связной — от цифровой идентификации и заботливых людей до истории ухода и сообщества вокруг питомца.',
    ctaPrimary: 'Исследовать экосистему',
    ctaSecondary: 'Как это работает',
    social: {
      title: 'Помогли 1 200+ животным',
      subtitle: 'Присоединяйтесь к растущему сообществу заботы',
    },
    mascot: {
      meet: 'Знакомьтесь:',
      name: 'Луна ♡',
      tagline: 'Идентификация объединяет нас.',
    },
    labels: {
      identity: 'Идентификация',
      identityDesc: 'Защищённый цифровой пропуск',
      integration: 'Интеграция',
      integrationItems: {
        health: 'Медицинская карта',
        relationships: 'Связи',
        community: 'Поддержка сообщества',
      },
      integrationShort: 'Здоровье, связи, сообщество',
    },
    card: {
      brand: 'Anima Unity®',
      name: 'Луна',
      breed: 'Домашняя короткошёрстная',
      idLabel: 'ID',
      idValue: 'AU-00012345',
      bornLabel: 'Рождена',
      bornValue: '2023-04-12',
      breedLabel: 'Порода',
      genderLabel: 'Пол',
      genderValue: 'Самка',
      tagline: 'Сканируйте, чтобы соединить жизнь ♡',
    },
    closing: {
      line1: 'Лучше',
      line2: 'Вместе ♡',
    },
  },
  'zh-CN': {
    badge: '更安全、更温暖的明天',
    titleLead: '每一个毛孩子',
    titleHighlight: '都有',
    titleEnd: '自己的故事',
    description: 'Anima Unity 让这段故事始终相连——从数字身份、守护者，到护理记录和身边的关爱社区。',
    ctaPrimary: '探索生态系统',
    ctaSecondary: '了解工作原理',
    social: {
      title: '已帮助 1,200+ 只动物',
      subtitle: '加入不断壮大的关爱社区',
    },
    mascot: {
      meet: '认识一下',
      name: 'Luna ♡',
      tagline: '身份，让我们相聚。',
    },
    labels: {
      identity: '身份标识',
      identityDesc: '安全的数字通行证',
      integration: '整合',
      integrationItems: {
        health: '健康档案',
        relationships: '关系链',
        community: '社区支持',
      },
      integrationShort: '健康、关系、社区',
    },
    card: {
      brand: 'Anima Unity®',
      name: 'Luna',
      breed: '家猫（短毛）',
      idLabel: 'ID',
      idValue: 'AU-00012345',
      bornLabel: '出生',
      bornValue: '2023-04-12',
      breedLabel: '品种',
      genderLabel: '性别',
      genderValue: '母',
      tagline: '扫码，连接一段生命 ♡',
    },
    closing: {
      line1: '携手',
      line2: '更美好 ♡',
    },
  },
  'tr-TR': {
    badge: 'DAHA GÜVENLİ, DAHA ŞEFKATLİ BİR YARIN',
    titleLead: 'Her Canlının',
    titleHighlight: 'Kendi',
    titleEnd: 'Hikayesi Var',
    description: 'Anima Unity, bu hikayeyi bir arada tutar—dijital kimlikten bakım geçmişine, çevrelerindeki duyarlı topluluğa kadar.',
    ctaPrimary: 'Ekosistemi Keşfet',
    ctaSecondary: 'Nasıl Çalışır?',
    social: {
      title: '1.200+ Can Dosta Yardım Edildi',
      subtitle: 'Büyüyen şefkat topluluğuna katılın',
    },
    mascot: {
      meet: 'Tanışın:',
      name: 'Luna ♡',
      tagline: 'Kimlik bizi bir araya getirir.',
    },
    labels: {
      identity: 'Kimlik',
      identityDesc: 'Güvenli dijital pasaport',
      integration: 'Entegrasyon',
      integrationItems: {
        health: 'Sağlık kayıtları',
        relationships: 'Bağlantılar',
        community: 'Topluluk desteği',
      },
      integrationShort: 'Sağlık, Bağ, Topluluk',
    },
    card: {
      brand: 'Anima Unity®',
      name: 'Luna',
      breed: 'Domestic Short Hair',
      idLabel: 'ID',
      idValue: 'AU-00012345',
      bornLabel: 'Doğum',
      bornValue: '2023-04-12',
      breedLabel: 'Irk',
      genderLabel: 'Cinsiyet',
      genderValue: 'Dişi',
      tagline: 'Bir hayatı bağlamak için tara ♡',
    },
    closing: {
      line1: 'Birlikte',
      line2: 'Daha İyi ♡',
    },
  },
  'ja-JP': {
    badge: 'より安全で、よりやさしい明日',
    titleLead: 'すべての命に',
    titleHighlight: 'それぞれの',
    titleEnd: '物語がある',
    description: 'Anima Unity は、デジタルID、ケアの履歴、そして周りの温かいコミュニティまで、その物語をつなぎ続けます。',
    ctaPrimary: 'エコシステムを探索',
    ctaSecondary: '仕組みを見る',
    social: {
      title: '1,200頭以上をサポート',
      subtitle: '広がり続ける思いやりのコミュニティに参加しよう',
    },
    mascot: {
      meet: '紹介します',
      name: 'ルナ ♡',
      tagline: 'IDが、私たちをつなぐ。',
    },
    labels: {
      identity: 'アイデンティティ',
      identityDesc: '安全なデジタルパス',
      integration: '統合',
      integrationItems: {
        health: '健康記録',
        relationships: 'つながり',
        community: 'コミュニティ支援',
      },
      integrationShort: '健康・つながり・地域',
    },
    card: {
      brand: 'Anima Unity®',
      name: 'ルナ',
      breed: 'ドメスティック・ショートヘア',
      idLabel: 'ID',
      idValue: 'AU-00012345',
      bornLabel: '誕生日',
      bornValue: '2023-04-12',
      breedLabel: '品種',
      genderLabel: '性別',
      genderValue: 'メス',
      tagline: 'スキャンして命をつなごう ♡',
    },
    closing: {
      line1: 'みんなで',
      line2: 'もっと良く ♡',
    },
  },
  'ms-MY': {
    badge: 'ESOK YANG LEBIH SELAMAT & PENYAYANG',
    titleLead: 'Setiap Haiwan',
    titleHighlight: 'Mempunyai',
    titleEnd: 'Kisah Sendiri',
    description: 'Anima Unity memastikan kisah itu kekal terhubung—daripada identiti digital, sejarah penjagaan, hingga komuniti prihatin di sekeliling mereka.',
    ctaPrimary: 'Jelajahi Ekosistem',
    ctaSecondary: 'Lihat Cara Ia Berfungsi',
    social: {
      title: '1,200+ Haiwan Dibantu',
      subtitle: 'Sertai komuniti penyayang yang semakin berkembang',
    },
    mascot: {
      meet: 'Kenali',
      name: 'Luna ♡',
      tagline: 'Identiti menyatukan kita.',
    },
    labels: {
      identity: 'Identiti',
      identityDesc: 'Pas digital yang selamat',
      integration: 'Integrasi',
      integrationItems: {
        health: 'Rekod kesihatan',
        relationships: 'Hubungan',
        community: 'Sokongan komuniti',
      },
      integrationShort: 'Kesihatan, Hubungan, Komuniti',
    },
    card: {
      brand: 'Anima Unity®',
      name: 'Luna',
      breed: 'Domestic Short Hair',
      idLabel: 'ID',
      idValue: 'AU-00012345',
      bornLabel: 'Lahir',
      bornValue: '2023-04-12',
      breedLabel: 'Baka',
      genderLabel: 'Jantina',
      genderValue: 'Betina',
      tagline: 'Imbas untuk menghubungkan satu kehidupan ♡',
    },
    closing: {
      line1: 'Lebih Baik',
      line2: 'Bersama ♡',
    },
  },
};

export const getHeroDictionary = (locale: LocaleCode): HeroDictionary =>
  heroDictionaries[locale];
