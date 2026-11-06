import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface FeatureCardText {
  badge: string;
  title: string;
  description: string;
  items: string[];
  cta: string;
  doodle: string;
}

export interface FeatureCardItemDictionary {
  cards: {
    relationships: FeatureCardText;
    health: FeatureCardText;
    integration: FeatureCardText;
    community: FeatureCardText;
  };
}

const enUS: FeatureCardItemDictionary = {
  cards: {
    relationships: {
      badge: 'RELATIONSHIPS',
      title: 'Build Meaningful Connections',
      description: 'Find the right home, build lasting bonds, and be part of a caring community.',
      items: ['Adoption matching', 'Foster & volunteer', 'Community events'],
      cta: 'Explore Relationships',
      doodle: 'Find a home,\nfind a friend ♡',
    },
    health: {
      badge: 'HEALTH',
      title: 'Healthier Pets, Happier Lives',
      description:
        'Access trusted veterinary care, track health records, and keep them in the best shape.',
      items: ['Vet appointments', 'Health records', 'Vaccination reminders'],
      cta: 'Explore Health',
      doodle: 'Healthy pets,\nhappy hearts ♡',
    },
    integration: {
      badge: 'INTEGRATION',
      title: 'Physical to Digital Connectivity',
      description:
        'Use QR technology to bridge the real world and digital world for every animal.',
      items: ['QR pet tags', 'Shelter & clinic integration', 'Government partnership'],
      cta: 'Explore Integration',
      doodle: 'Scan\nConnect\nCare ♡',
    },
    community: {
      badge: 'COMMUNITY',
      title: 'Stronger Together',
      description:
        'A growing community of animal lovers, organizations, and changemakers working for a kinder world.',
      items: ['Share stories', 'Join campaigns', 'Support each other'],
      cta: 'Explore Community',
      doodle: 'Real people.\nReal impact. ♡',
    },
  },
};

export const featureCardItemDictionaries: LocalizedDictionary<FeatureCardItemDictionary> = {
  'id-ID': {
    cards: {
      relationships: {
        badge: 'HUBUNGAN',
        title: 'Bangun Hubungan Bermakna',
        description:
          'Temukan rumah yang tepat, jalin ikatan yang langgeng, dan jadilah bagian dari komunitas yang peduli.',
        items: ['Pencocokan adopsi', 'Foster & relawan', 'Acara komunitas'],
        cta: 'Jelajahi Hubungan',
        doodle: 'Temukan rumah,\ntemukan sahabat ♡',
      },
      health: {
        badge: 'KESEHATAN',
        title: 'Hewan Lebih Sehat, Hidup Lebih Bahagia',
        description:
          'Akses layanan dokter hewan tepercaya, pantau rekam kesehatan, dan jaga mereka tetap prima.',
        items: ['Janji temu dokter hewan', 'Rekam kesehatan', 'Pengingat vaksinasi'],
        cta: 'Jelajahi Kesehatan',
        doodle: 'Hewan sehat,\nhati bahagia ♡',
      },
      integration: {
        badge: 'INTEGRASI',
        title: 'Konektivitas Fisik ke Digital',
        description:
          'Gunakan teknologi QR untuk menjembatani dunia nyata dan dunia digital bagi setiap hewan.',
        items: ['Tag QR hewan', 'Integrasi shelter & klinik', 'Kemitraan pemerintah'],
        cta: 'Jelajahi Integrasi',
        doodle: 'Pindai\nHubungkan\nPeduli ♡',
      },
      community: {
        badge: 'KOMUNITAS',
        title: 'Lebih Kuat Bersama',
        description:
          'Komunitas pecinta hewan, organisasi, dan agen perubahan yang terus tumbuh demi dunia yang lebih ramah.',
        items: ['Bagikan cerita', 'Ikut kampanye', 'Saling mendukung'],
        cta: 'Jelajahi Komunitas',
        doodle: 'Orang nyata.\nDampak nyata. ♡',
      },
    },
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    cards: {
      relationships: {
        badge: 'ОТНОШЕНИЯ',
        title: 'Стройте значимые связи',
        description:
          'Найдите подходящий дом, создайте крепкие узы и станьте частью заботливого сообщества.',
        items: ['Подбор для усыновления', 'Передержка и волонтёрство', 'События сообщества'],
        cta: 'Узнать об отношениях',
        doodle: 'Найди дом,\nнайди друга ♡',
      },
      health: {
        badge: 'ЗДОРОВЬЕ',
        title: 'Здоровее питомцы — счастливее жизнь',
        description:
          'Получайте доступ к надёжной ветеринарной помощи, ведите медкарты и поддерживайте их в отличной форме.',
        items: ['Запись к ветеринару', 'Медицинские записи', 'Напоминания о прививках'],
        cta: 'Узнать о здоровье',
        doodle: 'Здоровые питомцы,\nсчастливые сердца ♡',
      },
      integration: {
        badge: 'ИНТЕГРАЦИЯ',
        title: 'Связь физического и цифрового',
        description:
          'Используйте QR-технологии, чтобы соединить реальный и цифровой миры для каждого животного.',
        items: ['QR-жетоны для питомцев', 'Интеграция с приютами и клиниками', 'Партнёрство с государством'],
        cta: 'Узнать об интеграции',
        doodle: 'Скан\nСвязь\nЗабота ♡',
      },
      community: {
        badge: 'СООБЩЕСТВО',
        title: 'Вместе сильнее',
        description:
          'Растущее сообщество любителей животных, организаций и тех, кто меняет мир к лучшему.',
        items: ['Делитесь историями', 'Участвуйте в кампаниях', 'Поддерживайте друг друга'],
        cta: 'Узнать о сообществе',
        doodle: 'Настоящие люди.\nНастоящий вклад. ♡',
      },
    },
  },
  'zh-CN': {
    cards: {
      relationships: {
        badge: '关系',
        title: '建立有意义的连接',
        description: '找到合适的家，建立持久的羁绊，成为充满关爱的社区的一员。',
        items: ['领养匹配', '寄养与志愿者', '社区活动'],
        cta: '探索关系',
        doodle: '找个家，\n交个朋友 ♡',
      },
      health: {
        badge: '健康',
        title: '宠物更健康，生活更快乐',
        description: '获取可信赖的兽医服务，追踪健康记录，让它们保持最佳状态。',
        items: ['兽医预约', '健康记录', '疫苗提醒'],
        cta: '探索健康',
        doodle: '宠物健康，\n心情开心 ♡',
      },
      integration: {
        badge: '整合',
        title: '从实体到数字的连接',
        description: '借助二维码技术，为每只动物连接现实世界与数字世界。',
        items: ['宠物二维码标签', '收容所与诊所对接', '政府合作'],
        cta: '探索整合',
        doodle: '扫描\n连接\n关爱 ♡',
      },
      community: {
        badge: '社区',
        title: '携手更强大',
        description: '一个不断壮大的社区，汇聚动物爱好者、组织与改变者，共同打造更温暖的世界。',
        items: ['分享故事', '参与活动', '互相支持'],
        cta: '探索社区',
        doodle: '真实的人。\n真实的影响。 ♡',
      },
    },
  },
  'tr-TR': {
    cards: {
      relationships: {
        badge: 'İLİŞKİLER',
        title: 'Anlamlı Bağlar Kurun',
        description:
          'Doğru yuvayı bulun, kalıcı bağlar kurun ve şefkatli bir topluluğun parçası olun.',
        items: ['Sahiplendirme eşleştirme', 'Geçici bakım ve gönüllülük', 'Topluluk etkinlikleri'],
        cta: 'İlişkileri Keşfedin',
        doodle: 'Bir yuva bul,\nbir dost bul ♡',
      },
      health: {
        badge: 'SAĞLIK',
        title: 'Daha Sağlıklı Dostlar, Daha Mutlu Hayatlar',
        description:
          'Güvenilir veteriner hizmetlerine ulaşın, sağlık kayıtlarını takip edin ve onları en iyi formda tutun.',
        items: ['Veteriner randevuları', 'Sağlık kayıtları', 'Aşı hatırlatmaları'],
        cta: 'Sağlığı Keşfedin',
        doodle: 'Sağlıklı dostlar,\nmutlu kalpler ♡',
      },
      integration: {
        badge: 'ENTEGRASYON',
        title: 'Fizikselden Dijitale Bağlantı',
        description:
          'Her hayvan için gerçek dünya ile dijital dünya arasında köprü kurmak üzere QR teknolojisini kullanın.',
        items: ['QR evcil hayvan etiketleri', 'Barınak ve klinik entegrasyonu', 'Kamu ortaklığı'],
        cta: 'Entegrasyonu Keşfedin',
        doodle: 'Tara\nBağlan\nÖnemse ♡',
      },
      community: {
        badge: 'TOPLULUK',
        title: 'Birlikte Daha Güçlü',
        description:
          'Daha şefkatli bir dünya için çalışan hayvanseverlerden, kuruluşlardan ve değişim yaratanlardan oluşan büyüyen bir topluluk.',
        items: ['Hikâyeleri paylaşın', 'Kampanyalara katılın', 'Birbirinize destek olun'],
        cta: 'Topluluğu Keşfedin',
        doodle: 'Gerçek insanlar.\nGerçek etki. ♡',
      },
    },
  },
  'ja-JP': {
    cards: {
      relationships: {
        badge: 'つながり',
        title: '意味のあるつながりを',
        description: 'ぴったりの家族を見つけ、長く続く絆を育み、思いやりあるコミュニティの一員に。',
        items: ['譲渡マッチング', '預かり・ボランティア', 'コミュニティイベント'],
        cta: 'つながりを見る',
        doodle: 'おうちを見つけて、\n友だちを見つけよう ♡',
      },
      health: {
        badge: '健康',
        title: '健やかなペット、幸せな毎日',
        description: '信頼できる獣医療にアクセスし、健康記録を管理して、いつも元気に。',
        items: ['獣医の予約', '健康記録', 'ワクチン接種のリマインダー'],
        cta: '健康を見る',
        doodle: '元気なペット、\n幸せな心 ♡',
      },
      integration: {
        badge: '連携',
        title: 'リアルとデジタルをつなぐ',
        description: 'QR技術で、すべての動物のために現実世界とデジタル世界をつなぎます。',
        items: ['QRペットタグ', 'シェルター・クリニック連携', '行政との連携'],
        cta: '連携を見る',
        doodle: 'スキャン\nつながる\nいたわる ♡',
      },
      community: {
        badge: 'コミュニティ',
        title: 'ともに、より強く',
        description: '動物好きの人々、団体、変革者が集い、やさしい世界をめざして広がるコミュニティ。',
        items: ['ストーリーをシェア', 'キャンペーンに参加', '支え合う'],
        cta: 'コミュニティを見る',
        doodle: 'リアルな人々。\nリアルな影響。 ♡',
      },
    },
  },
  'ms-MY': {
    cards: {
      relationships: {
        badge: 'HUBUNGAN',
        title: 'Bina Hubungan Bermakna',
        description:
          'Cari rumah yang sesuai, jalin ikatan berkekalan, dan jadi sebahagian daripada komuniti yang prihatin.',
        items: ['Padanan pengambilan', 'Jagaan sementara & sukarelawan', 'Acara komuniti'],
        cta: 'Terokai Hubungan',
        doodle: 'Cari rumah,\ncari sahabat ♡',
      },
      health: {
        badge: 'KESIHATAN',
        title: 'Haiwan Lebih Sihat, Hidup Lebih Bahagia',
        description:
          'Akses penjagaan veterinar yang dipercayai, jejaki rekod kesihatan, dan pastikan mereka sentiasa segar.',
        items: ['Temu janji veterinar', 'Rekod kesihatan', 'Peringatan vaksinasi'],
        cta: 'Terokai Kesihatan',
        doodle: 'Haiwan sihat,\nhati gembira ♡',
      },
      integration: {
        badge: 'INTEGRASI',
        title: 'Sambungan Fizikal ke Digital',
        description:
          'Gunakan teknologi QR untuk menghubungkan dunia nyata dan dunia digital bagi setiap haiwan.',
        items: ['Tag QR haiwan', 'Integrasi pusat perlindungan & klinik', 'Kerjasama kerajaan'],
        cta: 'Terokai Integrasi',
        doodle: 'Imbas\nHubungkan\nPrihatin ♡',
      },
      community: {
        badge: 'KOMUNITI',
        title: 'Lebih Kuat Bersama',
        description:
          'Komuniti yang semakin berkembang bagi pencinta haiwan, organisasi, dan pembawa perubahan demi dunia yang lebih prihatin.',
        items: ['Kongsi kisah', 'Sertai kempen', 'Saling menyokong'],
        cta: 'Terokai Komuniti',
        doodle: 'Insan sebenar.\nKesan sebenar. ♡',
      },
    },
  },
};

export const getFeatureCardItemDictionary = (
  locale: LocaleCode,
): FeatureCardItemDictionary => featureCardItemDictionaries[locale];
