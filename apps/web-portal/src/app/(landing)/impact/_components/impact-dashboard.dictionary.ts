import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface ImpactDashboardDictionary {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  viewReport: string;
  doodleLine1: string;
  doodleLine2: string;
  mascotAlt: string;
  /** 12 bulan, urut Januari sampai Desember. */
  months: string[];
  adoption: { title: string; subtitle: string; filter: string };
  community: {
    title: string;
    subtitle: string;
    totalPartners: string;
    shelters: string;
    veterinarians: string;
    communities: string;
    donors: string;
    others: string;
  };
  health: { title: string; subtitle: string; vaccinations: string; checkups: string; treatments: string };
  campaign: {
    title: string;
    subtitle: string;
    adoptionDrives: string;
    educationPrograms: string;
    communityEvents: string;
  };
}

const en: ImpactDashboardDictionary = {
  badge: 'THE BIGGER PICTURE',
  titleLine1: 'Our Impact',
  titleLine2: 'in Numbers',
  description:
    "Every statistic represents a real animal, a real person, and a real connection. Together, we're creating a more compassionate and sustainable future.",
  viewReport: 'View Full Report',
  doodleLine1: 'Real Stories.',
  doodleLine2: 'Real Lives.',
  mascotAlt: 'Anima Unity Mascot Turtle holding Better Together sign',
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  adoption: { title: 'Pets Adopted', subtitle: 'Total adoptions through Anima Unity', filter: 'Last 12 Months' },
  community: {
    title: 'Community Impact',
    subtitle: 'People, organizations, and partners',
    totalPartners: 'Total Partners',
    shelters: 'Shelters',
    veterinarians: 'Veterinarians',
    communities: 'Communities',
    donors: 'Donors',
    others: 'Others',
  },
  health: {
    title: 'Health & Wellness',
    subtitle: 'Medical records and treatments',
    vaccinations: 'Vaccinations',
    checkups: 'Check-ups',
    treatments: 'Treatments',
  },
  campaign: {
    title: 'Campaign & Events',
    subtitle: 'Awareness, education, and action',
    adoptionDrives: 'Adoption Drives',
    educationPrograms: 'Education Programs',
    communityEvents: 'Community Events',
  },
};

export const impactDashboardDictionaries: LocalizedDictionary<ImpactDashboardDictionary> = {
  'id-ID': {
    badge: 'GAMBARAN BESAR',
    titleLine1: 'Dampak Kami',
    titleLine2: 'dalam Angka',
    description:
      'Setiap statistik mewakili hewan nyata, orang nyata, dan hubungan nyata. Bersama, kita menciptakan masa depan yang lebih penuh kasih dan berkelanjutan.',
    viewReport: 'Lihat Laporan Lengkap',
    doodleLine1: 'Kisah Nyata.',
    doodleLine2: 'Hidup Nyata.',
    mascotAlt: 'Maskot penyu Anima Unity memegang papan Better Together',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
    adoption: { title: 'Hewan Teradopsi', subtitle: 'Total adopsi melalui Anima Unity', filter: '12 Bulan Terakhir' },
    community: {
      title: 'Dampak Komunitas',
      subtitle: 'Orang, organisasi, dan mitra',
      totalPartners: 'Total Mitra',
      shelters: 'Shelter',
      veterinarians: 'Dokter Hewan',
      communities: 'Komunitas',
      donors: 'Donatur',
      others: 'Lainnya',
    },
    health: {
      title: 'Kesehatan & Kesejahteraan',
      subtitle: 'Rekam medis dan perawatan',
      vaccinations: 'Vaksinasi',
      checkups: 'Pemeriksaan',
      treatments: 'Perawatan',
    },
    campaign: {
      title: 'Kampanye & Acara',
      subtitle: 'Kesadaran, edukasi, dan aksi',
      adoptionDrives: 'Program Adopsi',
      educationPrograms: 'Program Edukasi',
      communityEvents: 'Acara Komunitas',
    },
  },
  'en-US': en,
  'en-GB': en,
  'ru-RU': {
    badge: 'ОБЩАЯ КАРТИНА',
    titleLine1: 'Наше влияние',
    titleLine2: 'в цифрах',
    description:
      'За каждой цифрой — реальное животное, реальный человек и реальная связь. Вместе мы создаём более сострадательное и устойчивое будущее.',
    viewReport: 'Полный отчёт',
    doodleLine1: 'Реальные истории.',
    doodleLine2: 'Реальные жизни.',
    mascotAlt: 'Талисман-черепаха Anima Unity с табличкой Better Together',
    months: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
    adoption: { title: 'Пристроено питомцев', subtitle: 'Всего усыновлений через Anima Unity', filter: 'Последние 12 месяцев' },
    community: {
      title: 'Влияние на сообщество',
      subtitle: 'Люди, организации и партнёры',
      totalPartners: 'Всего партнёров',
      shelters: 'Приюты',
      veterinarians: 'Ветеринары',
      communities: 'Сообщества',
      donors: 'Доноры',
      others: 'Другие',
    },
    health: {
      title: 'Здоровье и благополучие',
      subtitle: 'Медицинские записи и лечение',
      vaccinations: 'Вакцинации',
      checkups: 'Осмотры',
      treatments: 'Лечение',
    },
    campaign: {
      title: 'Кампании и события',
      subtitle: 'Осведомлённость, образование и действия',
      adoptionDrives: 'Акции по пристройству',
      educationPrograms: 'Образовательные программы',
      communityEvents: 'События сообщества',
    },
  },
  'zh-CN': {
    badge: '全景概览',
    titleLine1: '我们的影响',
    titleLine2: '用数字说话',
    description:
      '每一个数字背后，都是真实的动物、真实的人和真实的联结。我们携手创造更有爱、更可持续的未来。',
    viewReport: '查看完整报告',
    doodleLine1: '真实故事。',
    doodleLine2: '真实生命。',
    mascotAlt: 'Anima Unity 海龟吉祥物手持 Better Together 标牌',
    months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    adoption: { title: '领养的宠物', subtitle: '通过 Anima Unity 完成的领养总数', filter: '过去 12 个月' },
    community: {
      title: '社区影响',
      subtitle: '个人、机构与合作伙伴',
      totalPartners: '合作伙伴总数',
      shelters: '收容所',
      veterinarians: '兽医',
      communities: '社区',
      donors: '捐赠者',
      others: '其他',
    },
    health: {
      title: '健康与福祉',
      subtitle: '医疗记录与治疗',
      vaccinations: '疫苗接种',
      checkups: '体检',
      treatments: '治疗',
    },
    campaign: {
      title: '活动与倡议',
      subtitle: '提升意识、教育与行动',
      adoptionDrives: '领养活动',
      educationPrograms: '教育项目',
      communityEvents: '社区活动',
    },
  },
  'tr-TR': {
    badge: 'BÜYÜK RESİM',
    titleLine1: 'Etkimiz',
    titleLine2: 'Rakamlarla',
    description:
      'Her istatistik gerçek bir hayvanı, gerçek bir insanı ve gerçek bir bağı temsil eder. Birlikte daha şefkatli ve sürdürülebilir bir gelecek yaratıyoruz.',
    viewReport: 'Tam Raporu Gör',
    doodleLine1: 'Gerçek Hikâyeler.',
    doodleLine2: 'Gerçek Hayatlar.',
    mascotAlt: 'Better Together tabelası tutan Anima Unity kaplumbağa maskotu',
    months: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
    adoption: { title: 'Sahiplendirilen Hayvanlar', subtitle: 'Anima Unity ile toplam sahiplendirme', filter: 'Son 12 Ay' },
    community: {
      title: 'Topluluk Etkisi',
      subtitle: 'İnsanlar, kuruluşlar ve ortaklar',
      totalPartners: 'Toplam Ortak',
      shelters: 'Barınaklar',
      veterinarians: 'Veterinerler',
      communities: 'Topluluklar',
      donors: 'Bağışçılar',
      others: 'Diğer',
    },
    health: {
      title: 'Sağlık ve Refah',
      subtitle: 'Tıbbi kayıtlar ve tedaviler',
      vaccinations: 'Aşılar',
      checkups: 'Kontroller',
      treatments: 'Tedaviler',
    },
    campaign: {
      title: 'Kampanya ve Etkinlikler',
      subtitle: 'Farkındalık, eğitim ve eylem',
      adoptionDrives: 'Sahiplendirme Etkinlikleri',
      educationPrograms: 'Eğitim Programları',
      communityEvents: 'Topluluk Etkinlikleri',
    },
  },
  'ja-JP': {
    badge: 'より大きな視点',
    titleLine1: '私たちのインパクト',
    titleLine2: '数字で見る',
    description:
      'すべての数字は、実在する動物と人、そしてつながりを表しています。私たちは一緒に、思いやりにあふれた持続可能な未来をつくります。',
    viewReport: '詳細レポートを見る',
    doodleLine1: 'リアルなストーリー。',
    doodleLine2: 'リアルな命。',
    mascotAlt: 'Better Together の看板を持つ Anima Unity のカメのマスコット',
    months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    adoption: { title: '譲渡されたペット', subtitle: 'Anima Unity を通じた譲渡総数', filter: '過去12か月' },
    community: {
      title: 'コミュニティへの影響',
      subtitle: '人、団体、パートナー',
      totalPartners: 'パートナー総数',
      shelters: 'シェルター',
      veterinarians: '獣医師',
      communities: 'コミュニティ',
      donors: '寄付者',
      others: 'その他',
    },
    health: {
      title: '健康とウェルネス',
      subtitle: '診療記録と治療',
      vaccinations: 'ワクチン接種',
      checkups: '健康診断',
      treatments: '治療',
    },
    campaign: {
      title: 'キャンペーン＆イベント',
      subtitle: '啓発、教育、行動',
      adoptionDrives: '譲渡会',
      educationPrograms: '教育プログラム',
      communityEvents: 'コミュニティイベント',
    },
  },
  'ms-MY': {
    badge: 'GAMBARAN LEBIH BESAR',
    titleLine1: 'Impak Kami',
    titleLine2: 'dalam Angka',
    description:
      'Setiap statistik mewakili haiwan sebenar, insan sebenar dan hubungan sebenar. Bersama, kita mencipta masa depan yang lebih penyayang dan mampan.',
    viewReport: 'Lihat Laporan Penuh',
    doodleLine1: 'Kisah Sebenar.',
    doodleLine2: 'Kehidupan Sebenar.',
    mascotAlt: 'Maskot penyu Anima Unity memegang papan Better Together',
    months: ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'],
    adoption: { title: 'Haiwan Diambil Angkat', subtitle: 'Jumlah pengambilan angkat melalui Anima Unity', filter: '12 Bulan Lepas' },
    community: {
      title: 'Impak Komuniti',
      subtitle: 'Individu, organisasi dan rakan kongsi',
      totalPartners: 'Jumlah Rakan Kongsi',
      shelters: 'Pusat Perlindungan',
      veterinarians: 'Doktor Haiwan',
      communities: 'Komuniti',
      donors: 'Penderma',
      others: 'Lain-lain',
    },
    health: {
      title: 'Kesihatan & Kesejahteraan',
      subtitle: 'Rekod perubatan dan rawatan',
      vaccinations: 'Vaksinasi',
      checkups: 'Pemeriksaan',
      treatments: 'Rawatan',
    },
    campaign: {
      title: 'Kempen & Acara',
      subtitle: 'Kesedaran, pendidikan dan tindakan',
      adoptionDrives: 'Program Pengambilan Angkat',
      educationPrograms: 'Program Pendidikan',
      communityEvents: 'Acara Komuniti',
    },
  },
};

export const getImpactDashboardDictionary = (locale: LocaleCode): ImpactDashboardDictionary =>
  impactDashboardDictionaries[locale];
