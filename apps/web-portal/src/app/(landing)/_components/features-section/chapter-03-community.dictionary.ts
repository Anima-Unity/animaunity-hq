import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface CommunityChapterDictionary {
  badge: string;
  chapterLabel: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  cta: string;
  togetherWeCare: string;
  roles: {
    petOwner: string;
    shelters: string;
    vet: string;
    volunteers: string;
    donors: string;
    partners: string;
  };
}

export const communityChapterDictionaries: LocalizedDictionary<CommunityChapterDictionary> = {
  'id-ID': {
    badge: 'KOMUNITAS',
    chapterLabel: 'BAB 03 / 03',
    titleLine1: 'Lebih dari Sekadar Platform.',
    titleLine2: 'Ini Sebuah Komunitas.',
    description: 'Terhubung dengan sesama pecinta hewan, shelter, dokter hewan, dan organisasi yang bekerja untuk dunia yang lebih ramah.',
    cta: 'Bergabung dengan Komunitas',
    togetherWeCare: 'Bersama Kita Peduli',
    roles: {
      petOwner: 'Pemilik & Adopter',
      shelters: 'Shelter & Penyelamat',
      vet: 'Layanan Medis / Vet',
      volunteers: 'Relawan',
      donors: 'Donatur',
      partners: 'Mitra Strategis',
    },
  },
  'en-US': {
    badge: 'COMMUNITY',
    chapterLabel: 'CHAPTER 03 / 03',
    titleLine1: 'More Than a Platform.',
    titleLine2: "It's a Community.",
    description: 'Connect with fellow animal lovers, shelters, veterinarians and organizations working for a kinder world.',
    cta: 'Join Our Community',
    togetherWeCare: 'Together We Care',
    roles: {
      petOwner: 'Pet Owner & Adopter',
      shelters: 'Shelters & Rescues',
      vet: 'Veterinary Care',
      volunteers: 'Volunteers',
      donors: 'Donors',
      partners: 'Partners',
    },
  },
  'en-GB': {
    badge: 'COMMUNITY',
    chapterLabel: 'CHAPTER 03 / 03',
    titleLine1: 'More Than a Platform.',
    titleLine2: "It's a Community.",
    description: 'Connect with fellow animal lovers, shelters, veterinarians and organisations working for a kinder world.',
    cta: 'Join Our Community',
    togetherWeCare: 'Together We Care',
    roles: {
      petOwner: 'Pet Owner & Adopter',
      shelters: 'Shelters & Rescues',
      vet: 'Veterinary Care',
      volunteers: 'Volunteers',
      donors: 'Donors',
      partners: 'Partners',
    },
  },
  'ru-RU': {
    badge: 'СООБЩЕСТВО',
    chapterLabel: 'ГЛАВА 03 / 03',
    titleLine1: 'Больше, чем платформа.',
    titleLine2: 'Это сообщество.',
    description: 'Общайтесь с любителями животных, приютами, ветеринарами и организациями, которые работают ради более доброго мира.',
    cta: 'Присоединиться к сообществу',
    togetherWeCare: 'Вместе мы заботимся',
    roles: {
      petOwner: 'Владельцы и усыновители',
      shelters: 'Приюты и спасатели',
      vet: 'Ветеринарная помощь',
      volunteers: 'Волонтёры',
      donors: 'Доноры',
      partners: 'Партнёры',
    },
  },
  'zh-CN': {
    badge: '社区',
    chapterLabel: '第 03 / 03 章',
    titleLine1: '不只是平台。',
    titleLine2: '更是一个社区。',
    description: '与爱护动物的伙伴、救助站、兽医和机构携手，共建更温暖的世界。',
    cta: '加入我们的社区',
    togetherWeCare: '一起守护',
    roles: {
      petOwner: '宠主与领养人',
      shelters: '救助站与救援者',
      vet: '兽医服务',
      volunteers: '志愿者',
      donors: '捐助者',
      partners: '合作伙伴',
    },
  },
  'tr-TR': {
    badge: 'TOPLULUK',
    chapterLabel: 'BÖLÜM 03 / 03',
    titleLine1: 'Bir Platformdan Fazlası.',
    titleLine2: 'Bir Topluluk.',
    description: 'Hayvanseverler, barınaklar, veterinerler ve daha şefkatli bir dünya için çalışan kuruluşlarla bağlantı kurun.',
    cta: 'Topluluğumuza Katılın',
    togetherWeCare: 'Birlikte Sahip Çıkıyoruz',
    roles: {
      petOwner: 'Sahip ve Sahiplenenler',
      shelters: 'Barınak ve Kurtarıcılar',
      vet: 'Veteriner Bakımı',
      volunteers: 'Gönüllüler',
      donors: 'Bağışçılar',
      partners: 'Ortaklar',
    },
  },
  'ja-JP': {
    badge: 'コミュニティ',
    chapterLabel: 'チャプター 03 / 03',
    titleLine1: 'ただのプラットフォームじゃない。',
    titleLine2: 'それは、コミュニティ。',
    description: '動物好きの仲間、シェルター、獣医師、そしてやさしい世界のために活動する団体とつながりましょう。',
    cta: 'コミュニティに参加する',
    togetherWeCare: 'みんなで守ろう',
    roles: {
      petOwner: '飼い主・里親',
      shelters: 'シェルター・保護団体',
      vet: '獣医療',
      volunteers: 'ボランティア',
      donors: '寄付者',
      partners: 'パートナー',
    },
  },
  'ms-MY': {
    badge: 'KOMUNITI',
    chapterLabel: 'BAB 03 / 03',
    titleLine1: 'Lebih Daripada Platform.',
    titleLine2: 'Ia Sebuah Komuniti.',
    description: 'Berhubung dengan pencinta haiwan, pusat perlindungan, doktor haiwan dan organisasi yang bekerja untuk dunia yang lebih prihatin.',
    cta: 'Sertai Komuniti Kami',
    togetherWeCare: 'Bersama Kita Menjaga',
    roles: {
      petOwner: 'Pemilik & Pengambil Anak Angkat',
      shelters: 'Pusat Perlindungan & Penyelamat',
      vet: 'Penjagaan Veterinar',
      volunteers: 'Sukarelawan',
      donors: 'Penderma',
      partners: 'Rakan Kongsi',
    },
  },
};

export const getCommunityChapterDictionary = (
  locale: LocaleCode,
): CommunityChapterDictionary => communityChapterDictionaries[locale];
