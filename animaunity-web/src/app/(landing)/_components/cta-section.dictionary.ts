import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface CtaDictionary {
  title: string;
  description: string;
  button: string;
  doodle: string;
}

export const ctaDictionaries: LocalizedDictionary<CtaDictionary> = {
  'id-ID': {
    title: 'Jadilah bagian dari dunia yang lebih ramah.',
    description: 'Bersama, kita bisa membuat perbedaan.',
    button: 'Mulai Sekarang',
    doodle: 'Setiap hewan berarti!',
  },
  'en-US': {
    title: 'Be part of a kinder world.',
    description: 'Together, we can make a difference.',
    button: 'Get Started',
    doodle: 'Every animal counts!',
  },
  'en-GB': {
    title: 'Be part of a kinder world.',
    description: 'Together, we can make a difference.',
    button: 'Get Started',
    doodle: 'Every animal counts!',
  },
  'ru-RU': {
    title: 'Станьте частью более доброго мира.',
    description: 'Вместе мы можем изменить многое.',
    button: 'Начать',
    doodle: 'Каждое животное важно!',
  },
  'zh-CN': {
    title: '成为更温暖世界的一部分。',
    description: '携手，我们能带来改变。',
    button: '立即开始',
    doodle: '每一个生命都重要！',
  },
  'tr-TR': {
    title: 'Daha şefkatli bir dünyanın parçası olun.',
    description: 'Birlikte fark yaratabiliriz.',
    button: 'Başlayın',
    doodle: 'Her can değerli!',
  },
  'ja-JP': {
    title: 'やさしい世界の一員になろう。',
    description: '一緒なら、きっと変えられる。',
    button: 'はじめる',
    doodle: 'すべての命が大切！',
  },
  'ms-MY': {
    title: 'Jadilah sebahagian daripada dunia yang lebih prihatin.',
    description: 'Bersama, kita boleh membuat perubahan.',
    button: 'Mulakan',
    doodle: 'Setiap haiwan bermakna!',
  },
};

export const getCtaDictionary = (locale: LocaleCode): CtaDictionary =>
  ctaDictionaries[locale];
