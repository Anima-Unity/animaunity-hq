import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface ImpactChapterDictionary {
  badge: string;
  chapterLabel: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  cta: string;
  smallSteps: string;
  stats: {
    happyPets: string;
    activeMembers: string;
    organizations: string;
    events: string;
  };
}

export const impactChapterDictionaries: LocalizedDictionary<ImpactChapterDictionary> = {
  'id-ID': {
    badge: 'KENAPA INI PENTING',
    chapterLabel: 'BAB 02 / 03',
    titleLine1: 'Koneksi Nyata.',
    titleHighlight: 'Dampak Abadi.',
    description: 'Karena setiap hewan layak mendapatkan rumah, perawatan yang tepat, dan komunitas yang peduli.',
    cta: 'Dampak Kami',
    smallSteps: 'Langkah kecil membawa perubahan besar.',
    stats: {
      happyPets: 'Hewan Bahagia',
      activeMembers: 'Anggota Aktif',
      organizations: 'Organisasi',
      events: 'Acara & Kampanye',
    },
  },
  'en-US': {
    badge: 'WHY IT MATTERS',
    chapterLabel: 'CHAPTER 02 / 03',
    titleLine1: 'Real Connections.',
    titleHighlight: 'Lasting Impact.',
    description: 'Because every animal deserves a home, proper care and a community that cares.',
    cta: 'Our Impact',
    smallSteps: 'Small steps create big changes.',
    stats: {
      happyPets: 'Happy Pets',
      activeMembers: 'Active Members',
      organizations: 'Organizations',
      events: 'Events & Campaigns',
    },
  },
  'en-GB': {
    badge: 'WHY IT MATTERS',
    chapterLabel: 'CHAPTER 02 / 03',
    titleLine1: 'Real Connections.',
    titleHighlight: 'Lasting Impact.',
    description: 'Because every animal deserves a home, proper care and a community that cares.',
    cta: 'Our Impact',
    smallSteps: 'Small steps create big changes.',
    stats: {
      happyPets: 'Happy Pets',
      activeMembers: 'Active Members',
      organizations: 'Organisations',
      events: 'Events & Campaigns',
    },
  },
  'ru-RU': {
    badge: 'ПОЧЕМУ ЭТО ВАЖНО',
    chapterLabel: 'ГЛАВА 02 / 03',
    titleLine1: 'Настоящие связи.',
    titleHighlight: 'Долгосрочное влияние.',
    description: 'Потому что каждое животное заслуживает дом, правильный уход и заботливое сообщество.',
    cta: 'Наш вклад',
    smallSteps: 'Маленькие шаги — большие перемены.',
    stats: {
      happyPets: 'Счастливые питомцы',
      activeMembers: 'Активные участники',
      organizations: 'Организации',
      events: 'События и кампании',
    },
  },
  'zh-CN': {
    badge: '为什么这很重要',
    chapterLabel: '第 02 / 03 章',
    titleLine1: '真实的连接。',
    titleHighlight: '长久的影响。',
    description: '因为每只动物都值得拥有一个家、恰当的照护和一个关爱它的社区。',
    cta: '我们的影响力',
    smallSteps: '小小的一步，带来大大的改变。',
    stats: {
      happyPets: '快乐的宠物',
      activeMembers: '活跃成员',
      organizations: '合作机构',
      events: '活动与倡议',
    },
  },
  'tr-TR': {
    badge: 'NEDEN ÖNEMLİ',
    chapterLabel: 'BÖLÜM 02 / 03',
    titleLine1: 'Gerçek Bağlar.',
    titleHighlight: 'Kalıcı Etki.',
    description: 'Çünkü her canlı bir yuvayı, doğru bakımı ve şefkatli bir topluluğu hak eder.',
    cta: 'Etkimiz',
    smallSteps: 'Küçük adımlar büyük değişimler yaratır.',
    stats: {
      happyPets: 'Mutlu Dostlar',
      activeMembers: 'Aktif Üyeler',
      organizations: 'Kuruluşlar',
      events: 'Etkinlik ve Kampanyalar',
    },
  },
  'ja-JP': {
    badge: 'なぜ大切なのか',
    chapterLabel: 'チャプター 02 / 03',
    titleLine1: '本物のつながり。',
    titleHighlight: '続いていく力。',
    description: 'すべての動物には、家と適切なケアと、見守る地域が必要だから。',
    cta: '私たちの成果',
    smallSteps: '小さな一歩が、大きな変化を生む。',
    stats: {
      happyPets: '幸せな動物たち',
      activeMembers: 'アクティブメンバー',
      organizations: '団体・組織',
      events: 'イベント・キャンペーン',
    },
  },
  'ms-MY': {
    badge: 'KENAPA INI PENTING',
    chapterLabel: 'BAB 02 / 03',
    titleLine1: 'Hubungan Sebenar.',
    titleHighlight: 'Impak Berpanjangan.',
    description: 'Kerana setiap haiwan layak mendapat rumah, penjagaan yang sewajarnya dan komuniti yang prihatin.',
    cta: 'Impak Kami',
    smallSteps: 'Langkah kecil membawa perubahan besar.',
    stats: {
      happyPets: 'Haiwan Bahagia',
      activeMembers: 'Ahli Aktif',
      organizations: 'Organisasi',
      events: 'Acara & Kempen',
    },
  },
};

export const getImpactChapterDictionary = (
  locale: LocaleCode,
): ImpactChapterDictionary => impactChapterDictionaries[locale];
