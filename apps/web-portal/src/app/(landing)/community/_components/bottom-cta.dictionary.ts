import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface BottomCtaDictionary {
  quote: string;
  testimonialRole: string;
  floatingText: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  mascotAlt: string;
}

const enUS: BottomCtaDictionary = {
  quote:
    'This community gave me the support and knowledge I needed to give my rescue a better life.',
  testimonialRole: 'Pet Parent',
  floatingText: 'More\nKindness\nTogether',
  ctaTitle: 'Be Part of\nOur Community',
  ctaDescription: 'Because every animal deserves a community that cares.',
  ctaButton: 'Join Now',
  mascotAlt: 'Mascots looking at horizon',
};

export const bottomCtaDictionaries: LocalizedDictionary<BottomCtaDictionary> = {
  'id-ID': {
    quote:
      'Komunitas ini memberiku dukungan dan pengetahuan yang kubutuhkan untuk memberi hidup yang lebih baik bagi hewan rescue-ku.',
    testimonialRole: 'Pemilik Hewan',
    floatingText: 'Lebih Banyak\nKebaikan\nBersama',
    ctaTitle: 'Jadilah Bagian\ndari Komunitas Kami',
    ctaDescription: 'Karena setiap hewan berhak mendapat komunitas yang peduli.',
    ctaButton: 'Gabung Sekarang',
    mascotAlt: 'Maskot menatap cakrawala',
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    quote:
      'Это сообщество дало мне поддержку и знания, чтобы подарить моему спасённому питомцу лучшую жизнь.',
    testimonialRole: 'Владелец питомца',
    floatingText: 'Больше\nдоброты\nвместе',
    ctaTitle: 'Станьте частью\nнашего сообщества',
    ctaDescription: 'Ведь каждое животное заслуживает заботливого сообщества.',
    ctaButton: 'Присоединиться',
    mascotAlt: 'Маскоты смотрят на горизонт',
  },
  'zh-CN': {
    quote: '这个社区给了我所需的支持与知识，让我救助的小生命过上更好的生活。',
    testimonialRole: '宠物主人',
    floatingText: '更多\n善意\n携手同行',
    ctaTitle: '成为我们\n社区的一员',
    ctaDescription: '因为每一个生命都值得一个关爱它的社区。',
    ctaButton: '立即加入',
    mascotAlt: '眺望地平线的吉祥物',
  },
  'tr-TR': {
    quote:
      'Bu topluluk, kurtardığım dostuma daha iyi bir hayat sunmam için ihtiyacım olan destek ve bilgiyi verdi.',
    testimonialRole: 'Evcil Hayvan Sahibi',
    floatingText: 'Birlikte\nDaha Çok\nİyilik',
    ctaTitle: 'Topluluğumuzun\nParçası Olun',
    ctaDescription: 'Çünkü her hayvan, kendisini önemseyen bir topluluğu hak eder.',
    ctaButton: 'Hemen Katılın',
    mascotAlt: 'Ufka bakan maskotlar',
  },
  'ja-JP': {
    quote:
      'このコミュニティのおかげで、保護した子に、より良い暮らしを届けるための支えと知識を得られました。',
    testimonialRole: '飼い主',
    floatingText: 'もっと\nやさしさを\nともに',
    ctaTitle: 'わたしたちの\nコミュニティへ',
    ctaDescription: 'すべての動物には、思いやりのあるコミュニティが必要だから。',
    ctaButton: '今すぐ参加',
    mascotAlt: '地平線を見つめるマスコット',
  },
  'ms-MY': {
    quote:
      'Komuniti ini memberi saya sokongan dan pengetahuan yang diperlukan untuk memberi kehidupan lebih baik kepada haiwan selamatan saya.',
    testimonialRole: 'Pemilik Haiwan',
    floatingText: 'Lebih\nKebaikan\nBersama',
    ctaTitle: 'Jadi Sebahagian\nKomuniti Kami',
    ctaDescription: 'Kerana setiap haiwan layak mendapat komuniti yang prihatin.',
    ctaButton: 'Sertai Sekarang',
    mascotAlt: 'Maskot memandang ufuk',
  },
};

export const getBottomCtaDictionary = (
  locale: LocaleCode,
): BottomCtaDictionary => bottomCtaDictionaries[locale];
