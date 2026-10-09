import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface RelationshipStatText {
  label: string;
  desc: string;
}

export interface RelationshipStatsDictionary {
  kicker: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  quoteLine1: string;
  quoteLine2: string;
  items: {
    adoptions: RelationshipStatText;
    foster: RelationshipStatText;
    users: RelationshipStatText;
    reunification: RelationshipStatText;
  };
}

const enUS: RelationshipStatsDictionary = {
  kicker: 'WHY RELATIONSHIPS MATTER',
  titleLine1: 'Why Relationships',
  titleLine2: 'Matter',
  description:
    'Every adoption, foster, and connection creates a safer, healthier, and happier future for animals — and a more compassionate world for all.',
  quoteLine1: 'A home is more than a place.',
  quoteLine2: "It's a relationship.",
  items: {
    adoptions: { label: 'Adoptions', desc: 'Animals found their forever families.' },
    foster: { label: 'Foster Families', desc: 'Temporary care, lasting impact.' },
    users: { label: 'Active Users', desc: 'Building a community of animal lovers.' },
    reunification: { label: 'Reunification Rate', desc: 'Lost pets found and reunited.' },
  },
};

export const relationshipStatsDictionaries: LocalizedDictionary<RelationshipStatsDictionary> = {
  'id-ID': {
    kicker: 'MENGAPA HUBUNGAN PENTING',
    titleLine1: 'Mengapa Hubungan',
    titleLine2: 'Penting',
    description:
      'Setiap adopsi, foster, dan koneksi menciptakan masa depan yang lebih aman, sehat, dan bahagia bagi hewan — serta dunia yang lebih penuh kasih bagi semua.',
    quoteLine1: 'Rumah lebih dari sekadar tempat.',
    quoteLine2: 'Rumah adalah sebuah hubungan.',
    items: {
      adoptions: { label: 'Adopsi', desc: 'Hewan menemukan keluarga selamanya.' },
      foster: { label: 'Keluarga Foster', desc: 'Perawatan sementara, dampak abadi.' },
      users: { label: 'Pengguna Aktif', desc: 'Membangun komunitas pecinta hewan.' },
      reunification: { label: 'Tingkat Reuni', desc: 'Hewan hilang ditemukan dan dipertemukan kembali.' },
    },
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    kicker: 'ПОЧЕМУ ВАЖНЫ ОТНОШЕНИЯ',
    titleLine1: 'Почему отношения',
    titleLine2: 'важны',
    description:
      'Каждое усыновление, передержка и новая связь создают более безопасное, здоровое и счастливое будущее для животных — и более сострадательный мир для всех.',
    quoteLine1: 'Дом — это больше, чем место.',
    quoteLine2: 'Это отношения.',
    items: {
      adoptions: { label: 'Усыновления', desc: 'Животные нашли семью навсегда.' },
      foster: { label: 'Семьи на передержке', desc: 'Временная забота, долгий след.' },
      users: { label: 'Активные пользователи', desc: 'Растущее сообщество любителей животных.' },
      reunification: { label: 'Доля воссоединений', desc: 'Потерявшиеся питомцы найдены и возвращены.' },
    },
  },
  'zh-CN': {
    kicker: '为什么关系很重要',
    titleLine1: '为什么关系',
    titleLine2: '很重要',
    description:
      '每一次领养、寄养与连接，都在为动物创造更安全、更健康、更快乐的未来——也让世界对所有人更有爱。',
    quoteLine1: '家不只是一个地方。',
    quoteLine2: '它是一段关系。',
    items: {
      adoptions: { label: '领养', desc: '动物找到了永远的家人。' },
      foster: { label: '寄养家庭', desc: '临时照顾，长久影响。' },
      users: { label: '活跃用户', desc: '汇聚爱动物人士的社区。' },
      reunification: { label: '重聚率', desc: '走失宠物被找回并团聚。' },
    },
  },
  'tr-TR': {
    kicker: 'İLİŞKİLER NEDEN ÖNEMLİ',
    titleLine1: 'İlişkiler Neden',
    titleLine2: 'Önemli',
    description:
      'Her sahiplenme, geçici bakım ve bağlantı; hayvanlar için daha güvenli, sağlıklı ve mutlu bir gelecek — herkes için daha şefkatli bir dünya yaratır.',
    quoteLine1: 'Yuva bir yerden fazlasıdır.',
    quoteLine2: 'Bir ilişkidir.',
    items: {
      adoptions: { label: 'Sahiplenme', desc: 'Hayvanlar ömürlük ailelerini buldu.' },
      foster: { label: 'Geçici Bakım Aileleri', desc: 'Geçici bakım, kalıcı etki.' },
      users: { label: 'Aktif Kullanıcılar', desc: 'Hayvanseverlerden oluşan bir topluluk kuruyor.' },
      reunification: { label: 'Kavuşma Oranı', desc: 'Kayıp hayvanlar bulundu ve sahiplerine kavuştu.' },
    },
  },
  'ja-JP': {
    kicker: 'つながりが大切な理由',
    titleLine1: 'なぜつながりが',
    titleLine2: '大切なのか',
    description:
      '一つひとつの譲渡、預かり、出会いが、動物たちにより安全で健やかな幸せな未来を、そしてすべての人にやさしい世界をもたらします。',
    quoteLine1: '家は、ただの場所じゃない。',
    quoteLine2: 'それは、関係です。',
    items: {
      adoptions: { label: '譲渡', desc: '動物たちが一生の家族と出会いました。' },
      foster: { label: '預かり家庭', desc: '一時的なケアが、長く続く力に。' },
      users: { label: 'アクティブユーザー', desc: '動物好きのコミュニティを築いています。' },
      reunification: { label: '再会率', desc: '迷子のペットが見つかり、再会しました。' },
    },
  },
  'ms-MY': {
    kicker: 'MENGAPA HUBUNGAN PENTING',
    titleLine1: 'Mengapa Hubungan',
    titleLine2: 'Penting',
    description:
      'Setiap pengambilan, jagaan sementara dan hubungan mencipta masa depan yang lebih selamat, sihat dan bahagia untuk haiwan — dan dunia yang lebih penyayang untuk semua.',
    quoteLine1: 'Rumah lebih daripada sekadar tempat.',
    quoteLine2: 'Ia adalah satu hubungan.',
    items: {
      adoptions: { label: 'Pengambilan', desc: 'Haiwan menemui keluarga selamanya.' },
      foster: { label: 'Keluarga Jagaan Sementara', desc: 'Jagaan sementara, impak berkekalan.' },
      users: { label: 'Pengguna Aktif', desc: 'Membina komuniti pencinta haiwan.' },
      reunification: { label: 'Kadar Penyatuan Semula', desc: 'Haiwan hilang ditemui dan disatukan semula.' },
    },
  },
};

export const getRelationshipStatsDictionary = (
  locale: LocaleCode,
): RelationshipStatsDictionary => relationshipStatsDictionaries[locale];
