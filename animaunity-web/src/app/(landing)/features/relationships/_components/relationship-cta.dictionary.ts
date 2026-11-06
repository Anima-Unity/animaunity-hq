import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface RelationshipCtaDictionary {
  bgAlt: string;
  mascotAlt: string;
  floatingText: string;
  kicker: string;
  titleLead: string;
  titleHighlight: string;
  description: string;
  button: string;
}

const enUS: RelationshipCtaDictionary = {
  bgAlt: 'Scenic fantasy background',
  mascotAlt: 'Anima Unity Mascots',
  floatingText: 'Together\nWe Build\nBetter Tomorrows',
  kicker: 'BE PART OF THE SOLUTION',
  titleLead: 'Stronger',
  titleHighlight: 'Together',
  description:
    'Join our community of compassion. Help more animals find their people, and be part of a brighter future.',
  button: 'Join Community',
};

export const relationshipCtaDictionaries: LocalizedDictionary<RelationshipCtaDictionary> = {
  'id-ID': {
    bgAlt: 'Latar pemandangan fantasi',
    mascotAlt: 'Maskot Anima Unity',
    floatingText: 'Bersama\nKita Bangun\nHari Esok yang Lebih Baik',
    kicker: 'JADILAH BAGIAN DARI SOLUSI',
    titleLead: 'Lebih Kuat',
    titleHighlight: 'Bersama',
    description:
      'Bergabunglah dengan komunitas welas asih kami. Bantu lebih banyak hewan menemukan keluarganya, dan jadilah bagian dari masa depan yang lebih cerah.',
    button: 'Gabung Komunitas',
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    bgAlt: 'Сказочный пейзаж',
    mascotAlt: 'Маскоты Anima Unity',
    floatingText: 'Вместе\nмы строим\nлучшее завтра',
    kicker: 'СТАНЬТЕ ЧАСТЬЮ РЕШЕНИЯ',
    titleLead: 'Вместе',
    titleHighlight: 'сильнее',
    description:
      'Присоединяйтесь к нашему сообществу сострадания. Помогите большему числу животных найти свою семью и станьте частью светлого будущего.',
    button: 'Присоединиться',
  },
  'zh-CN': {
    bgAlt: '梦幻风景背景',
    mascotAlt: 'Anima Unity 吉祥物',
    floatingText: '携手\n共创\n更美好的明天',
    kicker: '成为解决方案的一部分',
    titleLead: '携手',
    titleHighlight: '更强大',
    description:
      '加入我们充满关爱的社区。帮助更多动物找到属于它们的家人，成为更光明未来的一部分。',
    button: '加入社区',
  },
  'tr-TR': {
    bgAlt: 'Fantastik manzara arka planı',
    mascotAlt: 'Anima Unity maskotları',
    floatingText: 'Birlikte\nDaha İyi Yarınlar\nİnşa Ediyoruz',
    kicker: 'ÇÖZÜMÜN BİR PARÇASI OLUN',
    titleLead: 'Birlikte',
    titleHighlight: 'Daha Güçlü',
    description:
      'Şefkat topluluğumuza katılın. Daha fazla hayvanın yuvasını bulmasına yardım edin ve daha parlak bir geleceğin parçası olun.',
    button: 'Topluluğa Katıl',
  },
  'ja-JP': {
    bgAlt: '幻想的な風景の背景',
    mascotAlt: 'Anima Unityのマスコット',
    floatingText: 'ともに\nよりよい明日を\nつくろう',
    kicker: '解決の一部になろう',
    titleLead: 'ともに、',
    titleHighlight: 'より強く',
    description:
      '思いやりのコミュニティに参加しよう。もっと多くの動物が家族を見つけられるよう手を貸し、より明るい未来の一員になりましょう。',
    button: 'コミュニティに参加',
  },
  'ms-MY': {
    bgAlt: 'Latar pemandangan fantasi',
    mascotAlt: 'Maskot Anima Unity',
    floatingText: 'Bersama\nKita Bina\nHari Esok Lebih Baik',
    kicker: 'JADI SEBAHAGIAN DARIPADA PENYELESAIAN',
    titleLead: 'Lebih Kuat',
    titleHighlight: 'Bersama',
    description:
      'Sertai komuniti belas kasihan kami. Bantu lebih ramai haiwan menemui keluarga mereka, dan jadi sebahagian daripada masa depan yang lebih cerah.',
    button: 'Sertai Komuniti',
  },
};

export const getRelationshipCtaDictionary = (
  locale: LocaleCode,
): RelationshipCtaDictionary => relationshipCtaDictionaries[locale];
