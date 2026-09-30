import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface FeaturesBottomCtaDictionary {
  doodleLine1: string;
  doodleLine2: string;
  title: string;
  description: string;
  button: string;
  imageAlt: string;
}

const en: FeaturesBottomCtaDictionary = {
  doodleLine1: 'Small Actions.',
  doodleLine2: 'Big Impact.',
  title: 'Be Part of a Kinder World',
  description: 'Together, we can make a difference for every animal.',
  button: 'Get Started',
  imageAlt: 'Mascots: Be Part of a Kinder World',
};

export const featuresBottomCtaDictionaries: LocalizedDictionary<FeaturesBottomCtaDictionary> = {
  'id-ID': {
    doodleLine1: 'Aksi Kecil.',
    doodleLine2: 'Dampak Besar.',
    title: 'Jadilah Bagian dari Dunia yang Lebih Ramah',
    description: 'Bersama, kita bisa membuat perbedaan untuk setiap hewan.',
    button: 'Mulai Sekarang',
    imageAlt: 'Maskot: Jadilah bagian dari dunia yang lebih ramah',
  },
  'en-US': en,
  'en-GB': en,
  'ru-RU': {
    doodleLine1: 'Маленькие шаги.',
    doodleLine2: 'Большие перемены.',
    title: 'Станьте частью более доброго мира',
    description: 'Вместе мы можем изменить жизнь каждого животного.',
    button: 'Начать',
    imageAlt: 'Талисманы: станьте частью более доброго мира',
  },
  'zh-CN': {
    doodleLine1: '小小善举。',
    doodleLine2: '大大改变。',
    title: '成为更温暖世界的一部分',
    description: '携手，我们能为每一个生命带来改变。',
    button: '立即开始',
    imageAlt: '吉祥物：成为更温暖世界的一部分',
  },
  'tr-TR': {
    doodleLine1: 'Küçük adımlar.',
    doodleLine2: 'Büyük etki.',
    title: 'Daha Şefkatli Bir Dünyanın Parçası Olun',
    description: 'Birlikte her hayvan için fark yaratabiliriz.',
    button: 'Başlayın',
    imageAlt: 'Maskotlar: Daha şefkatli bir dünyanın parçası olun',
  },
  'ja-JP': {
    doodleLine1: '小さな行動が、',
    doodleLine2: '大きな変化に。',
    title: 'やさしい世界の一員になろう',
    description: '一緒なら、すべての動物のために変えられる。',
    button: 'はじめる',
    imageAlt: 'マスコット：やさしい世界の一員になろう',
  },
  'ms-MY': {
    doodleLine1: 'Tindakan kecil.',
    doodleLine2: 'Impak besar.',
    title: 'Jadilah Sebahagian daripada Dunia yang Lebih Prihatin',
    description: 'Bersama, kita boleh membuat perubahan untuk setiap haiwan.',
    button: 'Mulakan',
    imageAlt: 'Maskot: Jadilah sebahagian daripada dunia yang lebih prihatin',
  },
};

export const getFeaturesBottomCtaDictionary = (locale: LocaleCode): FeaturesBottomCtaDictionary =>
  featuresBottomCtaDictionaries[locale];
