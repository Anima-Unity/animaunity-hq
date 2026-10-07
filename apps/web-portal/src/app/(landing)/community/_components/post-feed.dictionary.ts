import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface PostFeedText {
  role: string;
  category: string;
  title: string;
  content: string;
  tagLabel: string;
}

export interface PostFeedDictionary {
  tabs: {
    all: string;
    latest: string;
    popular: string;
    following: string;
  };
  sort: {
    recent: string;
    liked: string;
    discussed: string;
  };
  /** Placeholder {n} = jumlah jam. */
  hoursAgo: string;
  bookmarkPost: string;
  moreOptions: string;
  attachmentAlt: string;
  shareCopied: string;
  /** Placeholder {id} = nomor post. */
  openingComments: string;
  posts: {
    adoption: PostFeedText;
    health: PostFeedText;
    community: PostFeedText;
  };
}

const enUS: PostFeedDictionary = {
  tabs: { all: 'All Posts', latest: 'Latest', popular: 'Popular', following: 'Following' },
  sort: { recent: 'Most Recent', liked: 'Most Liked', discussed: 'Most Discussed' },
  hoursAgo: '{n}h ago',
  bookmarkPost: 'Bookmark post',
  moreOptions: 'More options',
  attachmentAlt: 'Post attachment',
  shareCopied: 'Post link copied to clipboard!',
  openingComments: 'Opening comments for post #{id}',
  posts: {
    adoption: {
      role: 'Pet Parent',
      category: 'Adoption Stories',
      title: 'Finally, Our Little Boy Found His Forever Home! 🐾💚',
      content:
        'After 3 months of waiting, Max has finally found his forever family! Thank you to everyone who supported our journey...',
      tagLabel: 'Adoption Story',
    },
    health: {
      role: 'Veterinarian',
      category: 'Health & Care',
      title: 'Common Signs Your Pet Needs a Vet Visit',
      content:
        "Here are some early signs that your pet might need medical attention. Don't ignore these symptoms!",
      tagLabel: 'Health & Care',
    },
    community: {
      role: 'Community Member',
      category: 'Community',
      title: 'Community Cat Feeding Drive This Weekend! 🐱🌸',
      content:
        "We're organizing a cat feeding drive at the local shelter this Saturday. All are welcome to join! Bring food, love, and good vibes. 💚",
      tagLabel: 'Event',
    },
  },
};

export const postFeedDictionaries: LocalizedDictionary<PostFeedDictionary> = {
  'id-ID': {
    tabs: { all: 'Semua Postingan', latest: 'Terbaru', popular: 'Populer', following: 'Mengikuti' },
    sort: { recent: 'Terbaru', liked: 'Paling Disukai', discussed: 'Paling Banyak Dibahas' },
    hoursAgo: '{n} jam lalu',
    bookmarkPost: 'Simpan postingan',
    moreOptions: 'Opsi lainnya',
    attachmentAlt: 'Lampiran postingan',
    shareCopied: 'Tautan postingan disalin ke clipboard!',
    openingComments: 'Membuka komentar untuk postingan #{id}',
    posts: {
      adoption: {
        role: 'Pemilik Hewan',
        category: 'Kisah Adopsi',
        title: 'Akhirnya, Si Kecil Kami Menemukan Rumah Selamanya! 🐾💚',
        content:
          'Setelah menunggu 3 bulan, Max akhirnya menemukan keluarga selamanya! Terima kasih untuk semua yang mendukung perjalanan kami...',
        tagLabel: 'Kisah Adopsi',
      },
      health: {
        role: 'Dokter Hewan',
        category: 'Kesehatan & Perawatan',
        title: 'Tanda-Tanda Umum Hewanmu Perlu ke Dokter Hewan',
        content:
          'Berikut beberapa tanda awal bahwa hewanmu mungkin memerlukan perhatian medis. Jangan abaikan gejala ini!',
        tagLabel: 'Kesehatan & Perawatan',
      },
      community: {
        role: 'Anggota Komunitas',
        category: 'Komunitas',
        title: 'Aksi Memberi Makan Kucing Komunitas Akhir Pekan Ini! 🐱🌸',
        content:
          'Kami mengadakan aksi memberi makan kucing di shelter lokal hari Sabtu ini. Semua boleh ikut! Bawa makanan, kasih sayang, dan energi positif. 💚',
        tagLabel: 'Acara',
      },
    },
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    tabs: { all: 'Все публикации', latest: 'Новые', popular: 'Популярные', following: 'Подписки' },
    sort: { recent: 'Сначала новые', liked: 'Больше всего лайков', discussed: 'Больше всего обсуждений' },
    hoursAgo: '{n} ч назад',
    bookmarkPost: 'Сохранить публикацию',
    moreOptions: 'Другие действия',
    attachmentAlt: 'Вложение публикации',
    shareCopied: 'Ссылка на публикацию скопирована!',
    openingComments: 'Открываем комментарии к публикации №{id}',
    posts: {
      adoption: {
        role: 'Владелец питомца',
        category: 'Истории усыновления',
        title: 'Наконец-то наш малыш обрёл дом навсегда! 🐾💚',
        content:
          'Спустя 3 месяца ожидания Макс наконец нашёл семью навсегда! Спасибо всем, кто поддерживал нас на этом пути...',
        tagLabel: 'История усыновления',
      },
      health: {
        role: 'Ветеринар',
        category: 'Здоровье и уход',
        title: 'Признаки того, что питомцу пора к ветеринару',
        content:
          'Вот несколько ранних признаков того, что вашему питомцу может понадобиться медицинская помощь. Не игнорируйте эти симптомы!',
        tagLabel: 'Здоровье и уход',
      },
      community: {
        role: 'Участник сообщества',
        category: 'Сообщество',
        title: 'Акция по кормлению кошек в эти выходные! 🐱🌸',
        content:
          'В эту субботу мы проводим акцию по кормлению кошек в местном приюте. Приглашаем всех! Приносите корм, любовь и хорошее настроение. 💚',
        tagLabel: 'Событие',
      },
    },
  },
  'zh-CN': {
    tabs: { all: '全部帖子', latest: '最新', popular: '热门', following: '关注' },
    sort: { recent: '最新发布', liked: '最多点赞', discussed: '最多讨论' },
    hoursAgo: '{n}小时前',
    bookmarkPost: '收藏帖子',
    moreOptions: '更多选项',
    attachmentAlt: '帖子附件',
    shareCopied: '帖子链接已复制到剪贴板！',
    openingComments: '正在打开帖子 #{id} 的评论',
    posts: {
      adoption: {
        role: '宠物主人',
        category: '领养故事',
        title: '终于，我们的小男孩找到了永远的家！🐾💚',
        content: '等待了3个月，Max 终于找到了永远的家人！感谢每一位支持我们这段旅程的人……',
        tagLabel: '领养故事',
      },
      health: {
        role: '兽医',
        category: '健康与护理',
        title: '宠物需要看兽医的常见信号',
        content: '以下是宠物可能需要就医的一些早期信号。请不要忽视这些症状！',
        tagLabel: '健康与护理',
      },
      community: {
        role: '社区成员',
        category: '社区',
        title: '本周末社区喂猫活动！🐱🌸',
        content: '本周六我们将在当地收容所举办喂猫活动，欢迎大家参加！带上食物、爱心和好心情。💚',
        tagLabel: '活动',
      },
    },
  },
  'tr-TR': {
    tabs: { all: 'Tüm Gönderiler', latest: 'En Yeni', popular: 'Popüler', following: 'Takip Edilenler' },
    sort: { recent: 'En Yeni', liked: 'En Çok Beğenilen', discussed: 'En Çok Tartışılan' },
    hoursAgo: '{n} sa önce',
    bookmarkPost: 'Gönderiyi kaydet',
    moreOptions: 'Diğer seçenekler',
    attachmentAlt: 'Gönderi eki',
    shareCopied: 'Gönderi bağlantısı panoya kopyalandı!',
    openingComments: '#{id} numaralı gönderinin yorumları açılıyor',
    posts: {
      adoption: {
        role: 'Evcil Hayvan Sahibi',
        category: 'Sahiplenme Hikâyeleri',
        title: 'Sonunda Küçük Oğlumuz Ömürlük Yuvasını Buldu! 🐾💚',
        content:
          '3 aylık bekleyişin ardından Max sonunda ömürlük ailesini buldu! Bu yolculukta bizi destekleyen herkese teşekkürler...',
        tagLabel: 'Sahiplenme Hikâyesi',
      },
      health: {
        role: 'Veteriner Hekim',
        category: 'Sağlık ve Bakım',
        title: 'Evcil Hayvanınızın Veteriner Ziyareti Gerektirdiğini Gösteren Yaygın Belirtiler',
        content:
          'İşte evcil hayvanınızın tıbbi ilgiye ihtiyaç duyabileceğine dair bazı erken belirtiler. Bu belirtileri görmezden gelmeyin!',
        tagLabel: 'Sağlık ve Bakım',
      },
      community: {
        role: 'Topluluk Üyesi',
        category: 'Topluluk',
        title: 'Bu Hafta Sonu Topluluk Kedi Besleme Etkinliği! 🐱🌸',
        content:
          'Bu Cumartesi yerel barınakta bir kedi besleme etkinliği düzenliyoruz. Herkes katılabilir! Mama, sevgi ve iyi enerji getirin. 💚',
        tagLabel: 'Etkinlik',
      },
    },
  },
  'ja-JP': {
    tabs: { all: 'すべての投稿', latest: '新着', popular: '人気', following: 'フォロー中' },
    sort: { recent: '新しい順', liked: 'いいね順', discussed: 'コメント順' },
    hoursAgo: '{n}時間前',
    bookmarkPost: '投稿を保存',
    moreOptions: 'その他のオプション',
    attachmentAlt: '投稿の添付',
    shareCopied: '投稿のリンクをコピーしました！',
    openingComments: '投稿 #{id} のコメントを開いています',
    posts: {
      adoption: {
        role: '飼い主',
        category: '譲渡ストーリー',
        title: 'ついに、うちの男の子が永遠の家を見つけました！🐾💚',
        content:
          '3か月の待機のあと、マックスがついに一生の家族と出会えました！この道のりを支えてくれたみなさん、ありがとうございます…',
        tagLabel: '譲渡ストーリー',
      },
      health: {
        role: '獣医師',
        category: '健康とケア',
        title: 'ペットに獣医の受診が必要なサイン',
        content:
          'ペットが医療的な対応を必要としているかもしれない初期サインをご紹介します。これらの症状を見逃さないでください！',
        tagLabel: '健康とケア',
      },
      community: {
        role: 'コミュニティメンバー',
        category: 'コミュニティ',
        title: '今週末、地域の猫のごはん支援活動！🐱🌸',
        content:
          '今週の土曜日、地元のシェルターで猫のごはん支援活動を行います。どなたでも参加OK！フードと愛情と笑顔を持ってきてください。💚',
        tagLabel: 'イベント',
      },
    },
  },
  'ms-MY': {
    tabs: { all: 'Semua Siaran', latest: 'Terkini', popular: 'Popular', following: 'Diikuti' },
    sort: { recent: 'Terkini', liked: 'Paling Disukai', discussed: 'Paling Dibincangkan' },
    hoursAgo: '{n} j lalu',
    bookmarkPost: 'Simpan siaran',
    moreOptions: 'Lebih banyak pilihan',
    attachmentAlt: 'Lampiran siaran',
    shareCopied: 'Pautan siaran disalin ke papan keratan!',
    openingComments: 'Membuka komen untuk siaran #{id}',
    posts: {
      adoption: {
        role: 'Pemilik Haiwan',
        category: 'Kisah Pengambilan',
        title: 'Akhirnya, Si Kecil Kami Menemui Rumah Selamanya! 🐾💚',
        content:
          'Selepas menunggu 3 bulan, Max akhirnya menemui keluarga selamanya! Terima kasih kepada semua yang menyokong perjalanan kami...',
        tagLabel: 'Kisah Pengambilan',
      },
      health: {
        role: 'Doktor Haiwan',
        category: 'Kesihatan & Penjagaan',
        title: 'Tanda Biasa Haiwan Anda Perlu Berjumpa Doktor Haiwan',
        content:
          'Berikut beberapa tanda awal haiwan anda mungkin memerlukan perhatian perubatan. Jangan abaikan gejala ini!',
        tagLabel: 'Kesihatan & Penjagaan',
      },
      community: {
        role: 'Ahli Komuniti',
        category: 'Komuniti',
        title: 'Kempen Memberi Makan Kucing Komuniti Hujung Minggu Ini! 🐱🌸',
        content:
          'Kami menganjurkan kempen memberi makan kucing di pusat perlindungan tempatan pada hari Sabtu ini. Semua dialu-alukan! Bawa makanan, kasih sayang dan semangat positif. 💚',
        tagLabel: 'Acara',
      },
    },
  },
};

export const getPostFeedDictionary = (
  locale: LocaleCode,
): PostFeedDictionary => postFeedDictionaries[locale];
