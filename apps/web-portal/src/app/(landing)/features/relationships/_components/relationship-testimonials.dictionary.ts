import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface RelationshipTestimonialText {
  badge: string;
  quote: string;
  role: string;
}

export interface RelationshipTestimonialsDictionary {
  kicker: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  ctaAll: string;
  storyAlt: string;
  items: {
    milo: RelationshipTestimonialText;
    rina: RelationshipTestimonialText;
    budi: RelationshipTestimonialText;
    elena: RelationshipTestimonialText;
  };
}

const enUS: RelationshipTestimonialsDictionary = {
  kicker: 'SUCCESS STORIES',
  titleLine1: 'Real Stories,',
  titleHighlight: 'Real Bonds',
  description: 'Behind every adoption is a story of trust, compassion, and a second chance.',
  ctaAll: 'View All Stories',
  storyAlt: 'Story image',
  items: {
    milo: {
      badge: 'Adoption',
      quote: `"Milo changed our lives. He's not just a pet, he's family."`,
      role: 'Adopter',
    },
    rina: {
      badge: 'Foster Care',
      quote: `"Fostering gave me purpose. Now I'm a proud pet parent!"`,
      role: 'Foster Parent',
    },
    budi: {
      badge: 'Reunification',
      quote: `"Thanks to Anima Unity, we found our cat after 3 months!"`,
      role: 'Pet Owner',
    },
    elena: {
      badge: 'Adoption',
      quote: `"The adoption process was so smooth and filled with love."`,
      role: 'Adopter',
    },
  },
};

export const relationshipTestimonialsDictionaries: LocalizedDictionary<RelationshipTestimonialsDictionary> = {
  'id-ID': {
    kicker: 'KISAH SUKSES',
    titleLine1: 'Kisah Nyata,',
    titleHighlight: 'Ikatan Nyata',
    description: 'Di balik setiap adopsi ada kisah kepercayaan, kasih sayang, dan kesempatan kedua.',
    ctaAll: 'Lihat Semua Kisah',
    storyAlt: 'Gambar kisah',
    items: {
      milo: {
        badge: 'Adopsi',
        quote: `"Milo mengubah hidup kami. Dia bukan sekadar hewan peliharaan, dia keluarga."`,
        role: 'Adopter',
      },
      rina: {
        badge: 'Foster',
        quote: `"Menjadi foster memberiku tujuan. Sekarang aku bangga jadi orang tua hewan!"`,
        role: 'Orang Tua Foster',
      },
      budi: {
        badge: 'Reuni',
        quote: `"Berkat Anima Unity, kami menemukan kucing kami setelah 3 bulan!"`,
        role: 'Pemilik Hewan',
      },
      elena: {
        badge: 'Adopsi',
        quote: `"Proses adopsinya sangat lancar dan penuh kasih."`,
        role: 'Adopter',
      },
    },
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    kicker: 'ИСТОРИИ УСПЕХА',
    titleLine1: 'Настоящие истории,',
    titleHighlight: 'настоящие узы',
    description: 'За каждым усыновлением стоит история доверия, сострадания и второго шанса.',
    ctaAll: 'Все истории',
    storyAlt: 'Изображение истории',
    items: {
      milo: {
        badge: 'Усыновление',
        quote: `«Майло изменил нашу жизнь. Он не просто питомец, он — член семьи.»`,
        role: 'Усыновитель',
      },
      rina: {
        badge: 'Передержка',
        quote: `«Передержка дала мне цель. Теперь я гордый хозяин питомца!»`,
        role: 'Куратор передержки',
      },
      budi: {
        badge: 'Воссоединение',
        quote: `«Благодаря Anima Unity мы нашли нашу кошку через 3 месяца!»`,
        role: 'Владелец питомца',
      },
      elena: {
        badge: 'Усыновление',
        quote: `«Процесс усыновления прошёл так гладко и с такой любовью.»`,
        role: 'Усыновитель',
      },
    },
  },
  'zh-CN': {
    kicker: '成功故事',
    titleLine1: '真实的故事，',
    titleHighlight: '真实的羁绊',
    description: '每一次领养背后，都是信任、关爱与第二次机会的故事。',
    ctaAll: '查看全部故事',
    storyAlt: '故事图片',
    items: {
      milo: { badge: '领养', quote: `“Milo 改变了我们的生活。他不只是宠物，更是家人。”`, role: '领养人' },
      rina: { badge: '寄养', quote: `“寄养让我找到了意义。现在我是一位骄傲的宠物家长！”`, role: '寄养家长' },
      budi: { badge: '重聚', quote: `“多亏了 Anima Unity，我们在3个月后找到了我们的猫！”`, role: '宠物主人' },
      elena: { badge: '领养', quote: `“领养过程非常顺利，充满了爱。”`, role: '领养人' },
    },
  },
  'tr-TR': {
    kicker: 'BAŞARI HİKÂYELERİ',
    titleLine1: 'Gerçek Hikâyeler,',
    titleHighlight: 'Gerçek Bağlar',
    description: 'Her sahiplenmenin ardında güven, şefkat ve ikinci bir şansın hikâyesi vardır.',
    ctaAll: 'Tüm Hikâyeleri Gör',
    storyAlt: 'Hikâye görseli',
    items: {
      milo: {
        badge: 'Sahiplenme',
        quote: `"Milo hayatımızı değiştirdi. O sadece bir evcil hayvan değil, ailemizden biri."`,
        role: 'Sahiplenen',
      },
      rina: {
        badge: 'Geçici Bakım',
        quote: `"Geçici bakım bana bir amaç verdi. Şimdi gururlu bir evcil hayvan ebeveyniyim!"`,
        role: 'Geçici Bakım Ebeveyni',
      },
      budi: {
        badge: 'Kavuşma',
        quote: `"Anima Unity sayesinde kedimizi 3 ay sonra bulduk!"`,
        role: 'Evcil Hayvan Sahibi',
      },
      elena: {
        badge: 'Sahiplenme',
        quote: `"Sahiplenme süreci çok sorunsuz ve sevgi doluydu."`,
        role: 'Sahiplenen',
      },
    },
  },
  'ja-JP': {
    kicker: 'サクセスストーリー',
    titleLine1: 'リアルな物語、',
    titleHighlight: 'リアルな絆',
    description: 'すべての譲渡の裏には、信頼と思いやり、そしてもう一度のチャンスの物語があります。',
    ctaAll: 'すべてのストーリーを見る',
    storyAlt: 'ストーリーの画像',
    items: {
      milo: { badge: '譲渡', quote: `「ミロは私たちの人生を変えてくれました。ただのペットではなく、家族です。」`, role: '里親' },
      rina: { badge: '預かりケア', quote: `「預かりボランティアが私に生きがいをくれました。今では誇らしい飼い主です！」`, role: '預かりボランティア' },
      budi: { badge: '再会', quote: `「Anima Unityのおかげで、3か月ぶりに猫を見つけられました！」`, role: '飼い主' },
      elena: { badge: '譲渡', quote: `「譲渡の手続きはとてもスムーズで、愛にあふれていました。」`, role: '里親' },
    },
  },
  'ms-MY': {
    kicker: 'KISAH KEJAYAAN',
    titleLine1: 'Kisah Sebenar,',
    titleHighlight: 'Ikatan Sebenar',
    description: 'Di sebalik setiap pengambilan ada kisah kepercayaan, belas kasihan dan peluang kedua.',
    ctaAll: 'Lihat Semua Kisah',
    storyAlt: 'Imej kisah',
    items: {
      milo: {
        badge: 'Pengambilan',
        quote: `"Milo mengubah hidup kami. Dia bukan sekadar haiwan peliharaan, dia keluarga."`,
        role: 'Pengambil',
      },
      rina: {
        badge: 'Jagaan Sementara',
        quote: `"Menjaga sementara memberi saya tujuan. Kini saya ibu bapa haiwan yang bangga!"`,
        role: 'Ibu Bapa Jagaan Sementara',
      },
      budi: {
        badge: 'Penyatuan Semula',
        quote: `"Terima kasih kepada Anima Unity, kami menjumpai kucing kami selepas 3 bulan!"`,
        role: 'Pemilik Haiwan',
      },
      elena: {
        badge: 'Pengambilan',
        quote: `"Proses pengambilan sangat lancar dan penuh kasih sayang."`,
        role: 'Pengambil',
      },
    },
  },
};

export const getRelationshipTestimonialsDictionary = (
  locale: LocaleCode,
): RelationshipTestimonialsDictionary => relationshipTestimonialsDictionaries[locale];
