import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface QuickLinkText {
  title: string;
  description: string;
}

export interface QuickLinksDictionary {
  items: {
    groups: QuickLinkText;
    stories: QuickLinkText;
    advice: QuickLinkText;
    support: QuickLinkText;
    events: QuickLinkText;
  };
}

const enUS: QuickLinksDictionary = {
  items: {
    groups: {
      title: 'Join Groups',
      description:
        'Find your tribe — from pet parents to volunteers, from local communities to special interests.',
    },
    stories: {
      title: 'Share Stories',
      description:
        'Tell your journey, celebrate adoptions, and inspire others with your experiences.',
    },
    advice: {
      title: 'Get Advice',
      description: 'Ask questions, get tips from experts and experienced pet owners.',
    },
    support: {
      title: 'Support Each Other',
      description:
        'Be a part of a caring community that uplifts, encourages, and makes a difference.',
    },
    events: {
      title: 'Join Events',
      description:
        'From online webinars to local meetups — meet, learn, and make an impact.',
    },
  },
};

export const quickLinksDictionaries: LocalizedDictionary<QuickLinksDictionary> = {
  'id-ID': {
    items: {
      groups: {
        title: 'Gabung Grup',
        description:
          'Temukan kelompokmu — dari pemilik hewan hingga relawan, dari komunitas lokal hingga minat khusus.',
      },
      stories: {
        title: 'Bagikan Cerita',
        description:
          'Ceritakan perjalananmu, rayakan adopsi, dan inspirasi orang lain lewat pengalamanmu.',
      },
      advice: {
        title: 'Dapatkan Saran',
        description:
          'Ajukan pertanyaan, dapatkan tips dari para ahli dan pemilik hewan berpengalaman.',
      },
      support: {
        title: 'Saling Mendukung',
        description:
          'Jadilah bagian dari komunitas peduli yang menguatkan, memberi semangat, dan membawa perubahan.',
      },
      events: {
        title: 'Ikuti Acara',
        description:
          'Dari webinar online hingga kopdar lokal — bertemu, belajar, dan beri dampak.',
      },
    },
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    items: {
      groups: {
        title: 'Вступайте в группы',
        description:
          'Найдите своих — от владельцев питомцев до волонтёров, от местных сообществ до узких интересов.',
      },
      stories: {
        title: 'Делитесь историями',
        description:
          'Расскажите о своём пути, отметьте усыновление и вдохновите других своим опытом.',
      },
      advice: {
        title: 'Получайте советы',
        description:
          'Задавайте вопросы и получайте советы от экспертов и опытных владельцев питомцев.',
      },
      support: {
        title: 'Поддерживайте друг друга',
        description:
          'Станьте частью заботливого сообщества, которое вдохновляет, поддерживает и меняет мир.',
      },
      events: {
        title: 'Участвуйте в событиях',
        description:
          'От онлайн-вебинаров до местных встреч — знакомьтесь, учитесь и меняйте мир к лучшему.',
      },
    },
  },
  'zh-CN': {
    items: {
      groups: {
        title: '加入小组',
        description: '找到属于你的圈子——从宠物主人到志愿者，从本地社区到特定兴趣。',
      },
      stories: {
        title: '分享故事',
        description: '讲述你的旅程，庆祝领养，用你的经历激励他人。',
      },
      advice: {
        title: '获取建议',
        description: '提出问题，获得专家和经验丰富的宠物主人的建议。',
      },
      support: {
        title: '互相支持',
        description: '成为充满关爱的社区一员，彼此鼓舞、鼓励，带来改变。',
      },
      events: {
        title: '参加活动',
        description: '从线上研讨会到本地聚会——相识、学习，创造影响。',
      },
    },
  },
  'tr-TR': {
    items: {
      groups: {
        title: 'Gruplara Katılın',
        description:
          'Kendi topluluğunuzu bulun — evcil hayvan sahiplerinden gönüllülere, yerel topluluklardan özel ilgi alanlarına.',
      },
      stories: {
        title: 'Hikâye Paylaşın',
        description:
          'Yolculuğunuzu anlatın, sahiplendirmeleri kutlayın ve deneyimlerinizle başkalarına ilham verin.',
      },
      advice: {
        title: 'Tavsiye Alın',
        description:
          'Sorular sorun, uzmanlardan ve deneyimli hayvan sahiplerinden ipuçları alın.',
      },
      support: {
        title: 'Birbirinize Destek Olun',
        description:
          'Cesaretlendiren, destekleyen ve fark yaratan şefkatli bir topluluğun parçası olun.',
      },
      events: {
        title: 'Etkinliklere Katılın',
        description:
          'Online web seminerlerinden yerel buluşmalara — tanışın, öğrenin ve etki yaratın.',
      },
    },
  },
  'ja-JP': {
    items: {
      groups: {
        title: 'グループに参加',
        description: '仲間を見つけよう——ペットの飼い主からボランティア、地域コミュニティから専門分野まで。',
      },
      stories: {
        title: 'ストーリーをシェア',
        description: 'あなたの歩みを語り、譲渡を祝い、体験で誰かを勇気づけよう。',
      },
      advice: {
        title: 'アドバイスをもらう',
        description: '質問したり、専門家や経験豊富な飼い主からヒントをもらおう。',
      },
      support: {
        title: '支え合う',
        description: '励まし合い、力づけ、変化を生むあたたかいコミュニティの一員に。',
      },
      events: {
        title: 'イベントに参加',
        description: 'オンラインのウェビナーから地域の交流会まで——出会い、学び、影響を生み出そう。',
      },
    },
  },
  'ms-MY': {
    items: {
      groups: {
        title: 'Sertai Kumpulan',
        description:
          'Cari kumpulan anda — daripada pemilik haiwan hingga sukarelawan, daripada komuniti setempat hingga minat khas.',
      },
      stories: {
        title: 'Kongsi Kisah',
        description:
          'Ceritakan perjalanan anda, raikan pengambilan, dan inspirasikan orang lain dengan pengalaman anda.',
      },
      advice: {
        title: 'Dapatkan Nasihat',
        description:
          'Tanya soalan, dapatkan tip daripada pakar dan pemilik haiwan berpengalaman.',
      },
      support: {
        title: 'Saling Menyokong',
        description:
          'Jadi sebahagian daripada komuniti prihatin yang memberi semangat, galakan dan membawa perubahan.',
      },
      events: {
        title: 'Sertai Acara',
        description:
          'Daripada webinar dalam talian hingga pertemuan setempat — bertemu, belajar dan beri impak.',
      },
    },
  },
};

export const getQuickLinksDictionary = (
  locale: LocaleCode,
): QuickLinksDictionary => quickLinksDictionaries[locale];
