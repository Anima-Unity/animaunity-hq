import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

interface PillarText {
  title: string;
  desc: string;
}

export interface EcosystemChapterDictionary {
  badge: string;
  chapterLabel: string;
  titleLine1: string;
  titleLine2: string;
  titleHighlight: string;
  description: string;
  cta: string;
  learnMore: string;
  pillars: {
    identity: PillarText;
    relationships: PillarText;
    health: PillarText;
    integration: PillarText;
  };
}

export const ecosystemChapterDictionaries: LocalizedDictionary<EcosystemChapterDictionary> = {
  'id-ID': {
    badge: 'KENAPA ANIMA UNITY',
    chapterLabel: 'BAB 01 / 04',
    titleLine1: 'Satu Ekosistem,',
    titleLine2: 'Banyak Cara',
    titleHighlight: 'untuk Berdampak.',
    description: 'Dari identitas hewan hingga adopsi, perawatan kesehatan, komunitas, dan lainnya — semua terhubung di satu tempat.',
    cta: 'Jelajahi Semua Fitur',
    learnMore: 'Pelajari Lebih Lanjut',
    pillars: {
      identity: { title: 'Identitas', desc: 'Setiap hewan mendapatkan identitas unik dan rekam digital.' },
      relationships: { title: 'Koneksi', desc: 'Membangun ikatan abadi antara hewan, manusia, dan komunitas.' },
      health: { title: 'Kesehatan', desc: 'Lacak rekam medis, janji temu, dan riwayat kesehatan.' },
      integration: { title: 'Integrasi', desc: 'Konektivitas fisik-digital berbasis QR untuk masa depan yang lebih aman.' },
    },
  },
  'en-US': {
    badge: 'WHY ANIMA UNITY',
    chapterLabel: 'CHAPTER 01 / 04',
    titleLine1: 'One Ecosystem,',
    titleLine2: 'Many Ways',
    titleHighlight: 'to Make an Impact.',
    description: 'From pet identity to adoption, healthcare, community and more — all connected in one place.',
    cta: 'Explore All Features',
    learnMore: 'Learn More',
    pillars: {
      identity: { title: 'Identity', desc: 'Every pet gets a unique identity and a digital record.' },
      relationships: { title: 'Relationships', desc: 'Build lasting bonds between animals, people and communities.' },
      health: { title: 'Health', desc: 'Track medical records, appointments and wellness history.' },
      integration: { title: 'Integration', desc: 'QR-based physical-digital connectivity for a safer future.' },
    },
  },
  'en-GB': {
    badge: 'WHY ANIMA UNITY',
    chapterLabel: 'CHAPTER 01 / 04',
    titleLine1: 'One Ecosystem,',
    titleLine2: 'Many Ways',
    titleHighlight: 'to Make an Impact.',
    description: 'From pet identity to adoption, healthcare, community and more — all connected in one place.',
    cta: 'Explore All Features',
    learnMore: 'Learn More',
    pillars: {
      identity: { title: 'Identity', desc: 'Every pet gets a unique identity and a digital record.' },
      relationships: { title: 'Relationships', desc: 'Build lasting bonds between animals, people and communities.' },
      health: { title: 'Health', desc: 'Track medical records, appointments and wellness history.' },
      integration: { title: 'Integration', desc: 'QR-based physical-digital connectivity for a safer future.' },
    },
  },
  'ru-RU': {
    badge: 'ПОЧЕМУ ANIMA UNITY',
    chapterLabel: 'ГЛАВА 01 / 04',
    titleLine1: 'Одна экосистема,',
    titleLine2: 'множество способов',
    titleHighlight: 'изменить мир к лучшему.',
    description: 'От идентификации питомца до усыновления, ветеринарной помощи и сообщества — всё связано в одном месте.',
    cta: 'Все возможности',
    learnMore: 'Узнать больше',
    pillars: {
      identity: { title: 'Идентификация', desc: 'Каждый питомец получает уникальный ID и цифровую карту.' },
      relationships: { title: 'Связи', desc: 'Создавайте прочные связи между животными, людьми и сообществами.' },
      health: { title: 'Здоровье', desc: 'Отслеживайте медицинские записи, визиты и историю здоровья.' },
      integration: { title: 'Интеграция', desc: 'Связь физического и цифрового мира на основе QR — для более безопасного будущего.' },
    },
  },
  'zh-CN': {
    badge: '为什么选择 ANIMA UNITY',
    chapterLabel: '第 01 / 04 章',
    titleLine1: '一个生态，',
    titleLine2: '多种方式',
    titleHighlight: '创造影响力。',
    description: '从宠物身份到领养、医疗、社区等——一切都连接在同一个地方。',
    cta: '探索全部功能',
    learnMore: '了解更多',
    pillars: {
      identity: { title: '身份标识', desc: '每只宠物都拥有唯一身份和数字档案。' },
      relationships: { title: '关系链', desc: '在动物、人与社区之间建立持久的纽带。' },
      health: { title: '健康', desc: '追踪病历、预约与健康历史。' },
      integration: { title: '整合', desc: '基于二维码的线上线下连接，迈向更安全的未来。' },
    },
  },
  'tr-TR': {
    badge: 'NEDEN ANIMA UNITY',
    chapterLabel: 'BÖLÜM 01 / 04',
    titleLine1: 'Tek Ekosistem,',
    titleLine2: 'Etki Yaratmanın',
    titleHighlight: 'Birçok Yolu.',
    description: 'Hayvan kimliğinden sahiplenmeye, sağlık hizmetlerinden topluluğa kadar — hepsi tek bir yerde bağlı.',
    cta: 'Tüm Özellikleri Keşfet',
    learnMore: 'Daha Fazla Bilgi',
    pillars: {
      identity: { title: 'Kimlik', desc: 'Her canlı benzersiz bir kimlik ve dijital kayıt alır.' },
      relationships: { title: 'Bağlantılar', desc: 'Hayvanlar, insanlar ve topluluklar arasında kalıcı bağlar kurun.' },
      health: { title: 'Sağlık', desc: 'Tıbbi kayıtları, randevuları ve sağlık geçmişini takip edin.' },
      integration: { title: 'Entegrasyon', desc: 'Daha güvenli bir gelecek için QR tabanlı fiziksel-dijital bağlantı.' },
    },
  },
  'ja-JP': {
    badge: 'なぜ ANIMA UNITY か',
    chapterLabel: 'チャプター 01 / 04',
    titleLine1: 'ひとつのエコシステム、',
    titleLine2: 'たくさんの方法で',
    titleHighlight: '社会に貢献。',
    description: '動物のID管理から譲渡、医療、コミュニティまで、すべてが一か所でつながります。',
    cta: 'すべての機能を見る',
    learnMore: '詳しく見る',
    pillars: {
      identity: { title: 'アイデンティティ', desc: 'すべての動物に固有のIDとデジタル記録を。' },
      relationships: { title: 'つながり', desc: '動物・人・地域のあいだに、長く続く絆を育みます。' },
      health: { title: '健康', desc: '診療記録、予約、健康履歴を一元管理。' },
      integration: { title: '統合', desc: 'QRでリアルとデジタルをつなぎ、より安全な未来へ。' },
    },
  },
  'ms-MY': {
    badge: 'KENAPA ANIMA UNITY',
    chapterLabel: 'BAB 01 / 04',
    titleLine1: 'Satu Ekosistem,',
    titleLine2: 'Pelbagai Cara',
    titleHighlight: 'untuk Memberi Impak.',
    description: 'Daripada identiti haiwan hingga adopsi, penjagaan kesihatan, komuniti dan banyak lagi — semuanya terhubung di satu tempat.',
    cta: 'Jelajahi Semua Ciri',
    learnMore: 'Ketahui Lebih Lanjut',
    pillars: {
      identity: { title: 'Identiti', desc: 'Setiap haiwan mendapat identiti unik dan rekod digital.' },
      relationships: { title: 'Hubungan', desc: 'Membina ikatan berpanjangan antara haiwan, manusia dan komuniti.' },
      health: { title: 'Kesihatan', desc: 'Jejaki rekod perubatan, temu janji dan sejarah kesihatan.' },
      integration: { title: 'Integrasi', desc: 'Ketersambungan fizikal-digital berasaskan QR untuk masa depan yang lebih selamat.' },
    },
  },
};

export const getEcosystemChapterDictionary = (
  locale: LocaleCode,
): EcosystemChapterDictionary => ecosystemChapterDictionaries[locale];
