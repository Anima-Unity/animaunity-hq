import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface WidgetEventText {
  month: string;
  title: string;
  subtitle: string;
}

export interface SidebarWidgetsDictionary {
  featuredHeading: string;
  activeBadge: string;
  featuredName: string;
  featuredDescription: string;
  members: string;
  joinGroup: string;
  coverAlt: string;
  memberAlt: string;
  eventsHeading: string;
  viewAll: string;
  join: string;
  events: {
    webinar: WidgetEventText;
    shelterVisit: WidgetEventText;
    donationDrive: WidgetEventText;
  };
  impactLine1: string;
  impactLine2: string;
  impactMascotAlt: string;
}

const enUS: SidebarWidgetsDictionary = {
  featuredHeading: 'Featured Community',
  activeBadge: 'Active',
  featuredName: 'Anima Unity Volunteers',
  featuredDescription:
    'A community of passionate people who give their time and love to help animals in need.',
  members: 'Members',
  joinGroup: 'Join Group',
  coverAlt: 'Community Cover',
  memberAlt: 'Member',
  eventsHeading: 'Upcoming Events',
  viewAll: 'View All',
  join: 'Join',
  events: {
    webinar: { month: 'OCT', title: 'Online Webinar', subtitle: 'Pet Health 101' },
    shelterVisit: { month: 'OCT', title: 'Shelter Visit', subtitle: 'Community Meetup' },
    donationDrive: { month: 'OCT', title: 'Donation Drive', subtitle: 'Food & Supplies' },
  },
  impactLine1: 'Small actions.',
  impactLine2: 'Big Impact.',
  impactMascotAlt: 'Impact Mascot',
};

export const sidebarWidgetsDictionaries: LocalizedDictionary<SidebarWidgetsDictionary> = {
  'id-ID': {
    featuredHeading: 'Komunitas Pilihan',
    activeBadge: 'Aktif',
    featuredName: 'Relawan Anima Unity',
    featuredDescription:
      'Komunitas orang-orang bersemangat yang meluangkan waktu dan kasih sayang untuk membantu hewan yang membutuhkan.',
    members: 'Anggota',
    joinGroup: 'Gabung Grup',
    coverAlt: 'Sampul Komunitas',
    memberAlt: 'Anggota',
    eventsHeading: 'Acara Mendatang',
    viewAll: 'Lihat Semua',
    join: 'Ikut',
    events: {
      webinar: { month: 'OKT', title: 'Webinar Online', subtitle: 'Kesehatan Hewan 101' },
      shelterVisit: { month: 'OKT', title: 'Kunjungan Shelter', subtitle: 'Kopdar Komunitas' },
      donationDrive: { month: 'OKT', title: 'Penggalangan Donasi', subtitle: 'Makanan & Perlengkapan' },
    },
    impactLine1: 'Aksi kecil.',
    impactLine2: 'Dampak Besar.',
    impactMascotAlt: 'Maskot Dampak',
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    featuredHeading: 'Избранное сообщество',
    activeBadge: 'Активно',
    featuredName: 'Волонтёры Anima Unity',
    featuredDescription:
      'Сообщество увлечённых людей, которые дарят время и любовь, чтобы помогать животным в беде.',
    members: 'Участников',
    joinGroup: 'Вступить',
    coverAlt: 'Обложка сообщества',
    memberAlt: 'Участник',
    eventsHeading: 'Ближайшие события',
    viewAll: 'Смотреть все',
    join: 'Пойти',
    events: {
      webinar: { month: 'ОКТ', title: 'Онлайн-вебинар', subtitle: 'Здоровье питомцев 101' },
      shelterVisit: { month: 'ОКТ', title: 'Визит в приют', subtitle: 'Встреча сообщества' },
      donationDrive: { month: 'ОКТ', title: 'Сбор пожертвований', subtitle: 'Корм и принадлежности' },
    },
    impactLine1: 'Малые дела.',
    impactLine2: 'Большой вклад.',
    impactMascotAlt: 'Маскот вклада',
  },
  'zh-CN': {
    featuredHeading: '精选社区',
    activeBadge: '活跃',
    featuredName: 'Anima Unity 志愿者',
    featuredDescription: '一群充满热情的人，奉献时间与爱心帮助需要帮助的动物。',
    members: '成员',
    joinGroup: '加入小组',
    coverAlt: '社区封面',
    memberAlt: '成员',
    eventsHeading: '即将举行的活动',
    viewAll: '查看全部',
    join: '参加',
    events: {
      webinar: { month: '10月', title: '线上研讨会', subtitle: '宠物健康入门' },
      shelterVisit: { month: '10月', title: '收容所探访', subtitle: '社区聚会' },
      donationDrive: { month: '10月', title: '捐赠活动', subtitle: '食品与用品' },
    },
    impactLine1: '小行动。',
    impactLine2: '大影响。',
    impactMascotAlt: '影响力吉祥物',
  },
  'tr-TR': {
    featuredHeading: 'Öne Çıkan Topluluk',
    activeBadge: 'Aktif',
    featuredName: 'Anima Unity Gönüllüleri',
    featuredDescription:
      'Zamanını ve sevgisini ihtiyaç sahibi hayvanlara yardım etmek için veren tutkulu insanlardan oluşan bir topluluk.',
    members: 'Üye',
    joinGroup: 'Gruba Katıl',
    coverAlt: 'Topluluk kapağı',
    memberAlt: 'Üye',
    eventsHeading: 'Yaklaşan Etkinlikler',
    viewAll: 'Tümünü Gör',
    join: 'Katıl',
    events: {
      webinar: { month: 'EKİ', title: 'Online Web Semineri', subtitle: 'Evcil Hayvan Sağlığı 101' },
      shelterVisit: { month: 'EKİ', title: 'Barınak Ziyareti', subtitle: 'Topluluk Buluşması' },
      donationDrive: { month: 'EKİ', title: 'Bağış Kampanyası', subtitle: 'Mama ve Malzeme' },
    },
    impactLine1: 'Küçük adımlar.',
    impactLine2: 'Büyük Etki.',
    impactMascotAlt: 'Etki maskotu',
  },
  'ja-JP': {
    featuredHeading: '注目のコミュニティ',
    activeBadge: 'アクティブ',
    featuredName: 'Anima Unity ボランティア',
    featuredDescription:
      '時間と愛情を捧げて、助けを必要とする動物を支える情熱的な人々のコミュニティ。',
    members: 'メンバー',
    joinGroup: 'グループに参加',
    coverAlt: 'コミュニティのカバー画像',
    memberAlt: 'メンバー',
    eventsHeading: '今後のイベント',
    viewAll: 'すべて見る',
    join: '参加',
    events: {
      webinar: { month: '10月', title: 'オンラインウェビナー', subtitle: 'ペットの健康入門' },
      shelterVisit: { month: '10月', title: 'シェルター訪問', subtitle: 'コミュニティ交流会' },
      donationDrive: { month: '10月', title: '寄付キャンペーン', subtitle: 'フード・用品' },
    },
    impactLine1: '小さな行動。',
    impactLine2: '大きな影響。',
    impactMascotAlt: 'インパクトのマスコット',
  },
  'ms-MY': {
    featuredHeading: 'Komuniti Pilihan',
    activeBadge: 'Aktif',
    featuredName: 'Sukarelawan Anima Unity',
    featuredDescription:
      'Komuniti insan bersemangat yang meluangkan masa dan kasih sayang untuk membantu haiwan yang memerlukan.',
    members: 'Ahli',
    joinGroup: 'Sertai Kumpulan',
    coverAlt: 'Sampul komuniti',
    memberAlt: 'Ahli',
    eventsHeading: 'Acara Akan Datang',
    viewAll: 'Lihat Semua',
    join: 'Sertai',
    events: {
      webinar: { month: 'OKT', title: 'Webinar Dalam Talian', subtitle: 'Kesihatan Haiwan 101' },
      shelterVisit: { month: 'OKT', title: 'Lawatan Pusat Perlindungan', subtitle: 'Pertemuan Komuniti' },
      donationDrive: { month: 'OKT', title: 'Kempen Derma', subtitle: 'Makanan & Bekalan' },
    },
    impactLine1: 'Tindakan kecil.',
    impactLine2: 'Kesan Besar.',
    impactMascotAlt: 'Maskot kesan',
  },
};

export const getSidebarWidgetsDictionary = (
  locale: LocaleCode,
): SidebarWidgetsDictionary => sidebarWidgetsDictionaries[locale];
