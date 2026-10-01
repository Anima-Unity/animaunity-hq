import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface ImpactStoryItem {
  quote: string;
  role: string;
}

export interface ImpactStoriesDictionary {
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  cta: string;
  prev: string;
  next: string;
  stories: ImpactStoryItem[];
}

const en: ImpactStoriesDictionary = {
  badge: 'REAL STORIES',
  titleLine1: 'Voices of',
  titleHighlight: 'Change',
  description:
    'From adopters to volunteers, from shelters to partners, hear how Anima Unity is making a difference in real lives.',
  cta: 'Share Your Story',
  prev: 'Previous story',
  next: 'Next story',
  stories: [
    {
      quote: 'Anima Unity made the adoption process so easy and transparent. Now Luna is part of our family!',
      role: 'Adopter',
    },
    {
      quote:
        'The platform helps us manage records, appointments, and connect with more pet owners in our community.',
      role: 'Veterinarian',
    },
    {
      quote: 'Volunteering with Anima Unity has given me a new perspective on how much we can do together.',
      role: 'Community Volunteer',
    },
  ],
};

export const impactStoriesDictionaries: LocalizedDictionary<ImpactStoriesDictionary> = {
  'id-ID': {
    badge: 'KISAH NYATA',
    titleLine1: 'Suara',
    titleHighlight: 'Perubahan',
    description:
      'Dari adopter hingga relawan, dari shelter hingga mitra, dengarkan bagaimana Anima Unity membuat perbedaan dalam kehidupan nyata.',
    cta: 'Bagikan Kisahmu',
    prev: 'Kisah sebelumnya',
    next: 'Kisah berikutnya',
    stories: [
      {
        quote: 'Anima Unity membuat proses adopsi begitu mudah dan transparan. Kini Luna menjadi bagian dari keluarga kami!',
        role: 'Adopter',
      },
      {
        quote:
          'Platform ini membantu kami mengelola rekam medis, janji temu, dan terhubung dengan lebih banyak pemilik hewan di komunitas kami.',
        role: 'Dokter Hewan',
      },
      {
        quote: 'Menjadi relawan di Anima Unity memberi saya sudut pandang baru tentang betapa banyak yang bisa kita lakukan bersama.',
        role: 'Relawan Komunitas',
      },
    ],
  },
  'en-US': en,
  'en-GB': en,
  'ru-RU': {
    badge: 'РЕАЛЬНЫЕ ИСТОРИИ',
    titleLine1: 'Голоса',
    titleHighlight: 'перемен',
    description:
      'От усыновителей до волонтёров, от приютов до партнёров — узнайте, как Anima Unity меняет реальные жизни.',
    cta: 'Поделитесь историей',
    prev: 'Предыдущая история',
    next: 'Следующая история',
    stories: [
      {
        quote: 'Anima Unity сделала усыновление таким простым и прозрачным. Теперь Луна — часть нашей семьи!',
        role: 'Усыновитель',
      },
      {
        quote:
          'Платформа помогает нам вести записи, управлять приёмами и находить больше владельцев питомцев в нашем сообществе.',
        role: 'Ветеринар',
      },
      {
        quote: 'Волонтёрство в Anima Unity подарило мне новый взгляд на то, как много мы можем сделать вместе.',
        role: 'Волонтёр сообщества',
      },
    ],
  },
  'zh-CN': {
    badge: '真实故事',
    titleLine1: '改变的',
    titleHighlight: '声音',
    description: '从领养者到志愿者，从收容所到合作伙伴，听听 Anima Unity 如何改变真实的生活。',
    cta: '分享你的故事',
    prev: '上一个故事',
    next: '下一个故事',
    stories: [
      { quote: 'Anima Unity 让领养过程如此简单透明。现在 Luna 已成为我们家庭的一员！', role: '领养者' },
      { quote: '这个平台帮助我们管理病历和预约，并联系到社区里更多的宠物主人。', role: '兽医' },
      { quote: '在 Anima Unity 做志愿者，让我对我们携手能做到的事有了全新的认识。', role: '社区志愿者' },
    ],
  },
  'tr-TR': {
    badge: 'GERÇEK HİKÂYELER',
    titleLine1: 'Değişimin',
    titleHighlight: 'Sesleri',
    description:
      "Sahiplenenlerden gönüllülere, barınaklardan ortaklara, Anima Unity'nin gerçek hayatlarda nasıl fark yarattığını dinleyin.",
    cta: 'Hikâyeni Paylaş',
    prev: 'Önceki hikâye',
    next: 'Sonraki hikâye',
    stories: [
      {
        quote: 'Anima Unity sahiplenme sürecini çok kolay ve şeffaf hale getirdi. Artık Luna ailemizin bir parçası!',
        role: 'Sahiplenen',
      },
      {
        quote:
          'Platform kayıtları ve randevuları yönetmemize, topluluğumuzdaki daha fazla hayvan sahibiyle bağlantı kurmamıza yardımcı oluyor.',
        role: 'Veteriner',
      },
      {
        quote: 'Anima Unity ile gönüllülük, birlikte ne kadar çok şey yapabileceğimize dair bana yeni bir bakış açısı kazandırdı.',
        role: 'Topluluk Gönüllüsü',
      },
    ],
  },
  'ja-JP': {
    badge: '体験談',
    titleLine1: '変化を生む',
    titleHighlight: '声',
    description:
      '里親からボランティア、シェルターからパートナーまで、Anima Unity が実際の暮らしにどんな変化をもたらしているか、ぜひお聞きください。',
    cta: 'あなたの体験を共有',
    prev: '前のストーリー',
    next: '次のストーリー',
    stories: [
      { quote: 'Anima Unity のおかげで譲渡手続きがとても簡単で透明でした。今ではルナが家族の一員です！', role: '里親' },
      { quote: 'このプラットフォームで診療記録や予約を管理でき、地域のより多くの飼い主とつながれます。', role: '獣医師' },
      { quote: 'Anima Unity でのボランティアを通して、一緒にできることの大きさに気づかされました。', role: 'コミュニティボランティア' },
    ],
  },
  'ms-MY': {
    badge: 'KISAH SEBENAR',
    titleLine1: 'Suara',
    titleHighlight: 'Perubahan',
    description:
      'Daripada pengambil angkat hingga sukarelawan, daripada pusat perlindungan hingga rakan kongsi, dengarlah bagaimana Anima Unity membuat perubahan dalam kehidupan sebenar.',
    cta: 'Kongsi Kisah Anda',
    prev: 'Kisah sebelumnya',
    next: 'Kisah seterusnya',
    stories: [
      {
        quote: 'Anima Unity menjadikan proses pengambilan angkat begitu mudah dan telus. Kini Luna sebahagian daripada keluarga kami!',
        role: 'Pengambil Angkat',
      },
      {
        quote:
          'Platform ini membantu kami mengurus rekod, temu janji, dan berhubung dengan lebih ramai pemilik haiwan dalam komuniti kami.',
        role: 'Doktor Haiwan',
      },
      {
        quote: 'Menjadi sukarelawan bersama Anima Unity memberi saya perspektif baharu tentang betapa banyak yang boleh kita lakukan bersama.',
        role: 'Sukarelawan Komuniti',
      },
    ],
  },
};

export const getImpactStoriesDictionary = (locale: LocaleCode): ImpactStoriesDictionary =>
  impactStoriesDictionaries[locale];
