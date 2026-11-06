import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface CommunityHeroDictionary {
  badge: string;
  titleLead: string;
  titleHighlight: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
  statsMembers: string;
  statsDesc: string;
  floatingText: string;
  signboard: string[];
  signboardLast: string;
  mascotAlt: string;
  avatarAlt: string;
}

const enUS: CommunityHeroDictionary = {
  badge: 'COMMUNITY',
  titleLead: 'A Community',
  titleHighlight: 'That Cares.',
  description:
    'Connect with fellow animal lovers, share experiences, get advice, and be part of a community that\'s making a kinder world for animals.',
  ctaPrimary: 'Join Our Community',
  ctaSecondary: 'Watch Video',
  statsMembers: '850+ Active Members',
  statsDesc: 'People • Pets • A Kinder World',
  floatingText: 'Real People\nReal Stories\nReal Impact',
  signboard: ['Share', 'Learn', 'Support'],
  signboardLast: 'Together ♡',
  mascotAlt: 'Anima Unity Community Mascots',
  avatarAlt: 'User',
};

export const communityHeroDictionaries: LocalizedDictionary<CommunityHeroDictionary> = {
  'id-ID': {
    badge: 'KOMUNITAS',
    titleLead: 'Komunitas',
    titleHighlight: 'yang Peduli.',
    description:
      'Terhubung dengan sesama pecinta hewan, berbagi pengalaman, dapatkan saran, dan jadilah bagian dari komunitas yang membangun dunia lebih ramah bagi hewan.',
    ctaPrimary: 'Gabung Komunitas Kami',
    ctaSecondary: 'Tonton Video',
    statsMembers: '850+ Anggota Aktif',
    statsDesc: 'Manusia • Hewan • Dunia yang Lebih Ramah',
    floatingText: 'Orang Nyata\nCerita Nyata\nDampak Nyata',
    signboard: ['Berbagi', 'Belajar', 'Mendukung'],
    signboardLast: 'Bersama ♡',
    mascotAlt: 'Maskot Komunitas Anima Unity',
    avatarAlt: 'Pengguna',
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    badge: 'СООБЩЕСТВО',
    titleLead: 'Сообщество,',
    titleHighlight: 'которому не всё равно.',
    description:
      'Общайтесь с единомышленниками, делитесь опытом, получайте советы и станьте частью сообщества, которое делает мир добрее к животным.',
    ctaPrimary: 'Присоединиться',
    ctaSecondary: 'Смотреть видео',
    statsMembers: '850+ активных участников',
    statsDesc: 'Люди • Питомцы • Добрый мир',
    floatingText: 'Настоящие люди\nНастоящие истории\nНастоящий вклад',
    signboard: ['Делимся', 'Учимся', 'Поддерживаем'],
    signboardLast: 'Вместе ♡',
    mascotAlt: 'Маскоты сообщества Anima Unity',
    avatarAlt: 'Пользователь',
  },
  'zh-CN': {
    badge: '社区',
    titleLead: '一个有爱的',
    titleHighlight: '社区。',
    description:
      '结识志同道合的爱宠人士，分享经验，获取建议，成为让动物世界更温暖的社区的一员。',
    ctaPrimary: '加入我们的社区',
    ctaSecondary: '观看视频',
    statsMembers: '850+ 活跃成员',
    statsDesc: '人 • 宠物 • 更温暖的世界',
    floatingText: '真实的人\n真实的故事\n真实的影响',
    signboard: ['分享', '学习', '支持'],
    signboardLast: '携手 ♡',
    mascotAlt: 'Anima Unity 社区吉祥物',
    avatarAlt: '用户',
  },
  'tr-TR': {
    badge: 'TOPLULUK',
    titleLead: 'Önemseyen',
    titleHighlight: 'Bir Topluluk.',
    description:
      'Diğer hayvanseverlerle bağlantı kurun, deneyimlerinizi paylaşın, tavsiye alın ve hayvanlar için daha şefkatli bir dünya yaratan bir topluluğun parçası olun.',
    ctaPrimary: 'Topluluğumuza Katılın',
    ctaSecondary: 'Videoyu İzle',
    statsMembers: '850+ Aktif Üye',
    statsDesc: 'İnsanlar • Evcil Hayvanlar • Daha Şefkatli Bir Dünya',
    floatingText: 'Gerçek İnsanlar\nGerçek Hikâyeler\nGerçek Etki',
    signboard: ['Paylaş', 'Öğren', 'Destekle'],
    signboardLast: 'Birlikte ♡',
    mascotAlt: 'Anima Unity Topluluk maskotları',
    avatarAlt: 'Kullanıcı',
  },
  'ja-JP': {
    badge: 'コミュニティ',
    titleLead: '思いやりのある',
    titleHighlight: 'コミュニティ。',
    description:
      '動物好きの仲間とつながり、経験を分かち合い、アドバイスをもらい、動物にやさしい世界をつくるコミュニティの一員になりましょう。',
    ctaPrimary: 'コミュニティに参加',
    ctaSecondary: '動画を見る',
    statsMembers: '850人以上のアクティブメンバー',
    statsDesc: '人 • ペット • やさしい世界',
    floatingText: 'リアルな人々\nリアルなストーリー\nリアルな影響',
    signboard: ['シェア', '学ぶ', '支え合う'],
    signboardLast: 'ともに ♡',
    mascotAlt: 'Anima Unityコミュニティのマスコット',
    avatarAlt: 'ユーザー',
  },
  'ms-MY': {
    badge: 'KOMUNITI',
    titleLead: 'Komuniti',
    titleHighlight: 'Yang Prihatin.',
    description:
      'Berhubung dengan sesama pencinta haiwan, kongsi pengalaman, dapatkan nasihat, dan jadi sebahagian daripada komuniti yang membina dunia lebih prihatin untuk haiwan.',
    ctaPrimary: 'Sertai Komuniti Kami',
    ctaSecondary: 'Tonton Video',
    statsMembers: '850+ Ahli Aktif',
    statsDesc: 'Insan • Haiwan • Dunia Lebih Prihatin',
    floatingText: 'Insan Sebenar\nKisah Sebenar\nKesan Sebenar',
    signboard: ['Kongsi', 'Belajar', 'Sokong'],
    signboardLast: 'Bersama ♡',
    mascotAlt: 'Maskot Komuniti Anima Unity',
    avatarAlt: 'Pengguna',
  },
};

export const getCommunityHeroDictionary = (
  locale: LocaleCode,
): CommunityHeroDictionary => communityHeroDictionaries[locale];
