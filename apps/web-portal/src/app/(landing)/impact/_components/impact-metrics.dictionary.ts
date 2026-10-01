import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface ImpactMetricItem {
  label: string;
  description: string;
}

export interface ImpactMetricsDictionary {
  doodleLine1: string;
  doodleLine2: string;
  /** Gunakan {value} sebagai placeholder persentase. */
  growthTemplate: string;
  items: ImpactMetricItem[];
}

const en: ImpactMetricsDictionary = {
  doodleLine1: 'Stronger',
  doodleLine2: 'Together',
  growthTemplate: '{value} this year',
  items: [
    { label: 'Happy Pets', description: 'Found loving homes, received proper care, and built brighter futures.' },
    { label: 'Active Members', description: 'A growing community of animal lovers, adopters, and supporters.' },
    { label: 'Organizations', description: 'Shelters, veterinary clinics, and partners working together with us.' },
    { label: 'Events & Campaigns', description: 'From adoption drives to education programs, we create real-world change.' },
  ],
};

export const impactMetricsDictionaries: LocalizedDictionary<ImpactMetricsDictionary> = {
  'id-ID': {
    doodleLine1: 'Lebih Kuat',
    doodleLine2: 'Bersama',
    growthTemplate: '{value} tahun ini',
    items: [
      { label: 'Hewan Bahagia', description: 'Menemukan rumah penuh kasih, mendapat perawatan layak, dan membangun masa depan lebih cerah.' },
      { label: 'Anggota Aktif', description: 'Komunitas pecinta hewan, adopter, dan pendukung yang terus bertumbuh.' },
      { label: 'Organisasi', description: 'Shelter, klinik hewan, dan mitra yang bekerja bersama kami.' },
      { label: 'Acara & Kampanye', description: 'Dari program adopsi hingga edukasi, kami menciptakan perubahan nyata.' },
    ],
  },
  'en-US': en,
  'en-GB': en,
  'ru-RU': {
    doodleLine1: 'Сильнее',
    doodleLine2: 'Вместе',
    growthTemplate: '{value} за год',
    items: [
      { label: 'Счастливые питомцы', description: 'Нашли любящий дом, получили надлежащий уход и обрели лучшее будущее.' },
      { label: 'Активные участники', description: 'Растущее сообщество любителей животных, усыновителей и сторонников.' },
      { label: 'Организации', description: 'Приюты, ветеринарные клиники и партнёры, работающие вместе с нами.' },
      { label: 'События и кампании', description: 'От акций по пристройству до образовательных программ — мы создаём реальные перемены.' },
    ],
  },
  'zh-CN': {
    doodleLine1: '更强大',
    doodleLine2: '携手',
    growthTemplate: '今年 {value}',
    items: [
      { label: '快乐的宠物', description: '找到温暖的家，获得妥善照料，拥有更光明的未来。' },
      { label: '活跃会员', description: '不断壮大的爱动物人士、领养者和支持者社区。' },
      { label: '合作机构', description: '与我们携手合作的收容所、兽医诊所和合作伙伴。' },
      { label: '活动与倡议', description: '从领养活动到教育项目，我们创造真实的改变。' },
    ],
  },
  'tr-TR': {
    doodleLine1: 'Daha Güçlü',
    doodleLine2: 'Birlikte',
    growthTemplate: 'Bu yıl {value}',
    items: [
      { label: 'Mutlu Evcil Hayvanlar', description: 'Sevgi dolu yuvalar buldu, uygun bakım aldı ve daha parlak bir gelecek kurdu.' },
      { label: 'Aktif Üyeler', description: 'Büyüyen bir hayvanseverler, sahiplenenler ve destekçiler topluluğu.' },
      { label: 'Kuruluşlar', description: 'Bizimle birlikte çalışan barınaklar, veteriner klinikleri ve ortaklar.' },
      { label: 'Etkinlik ve Kampanyalar', description: 'Sahiplendirme etkinliklerinden eğitim programlarına, gerçek değişim yaratıyoruz.' },
    ],
  },
  'ja-JP': {
    doodleLine1: 'もっと強く',
    doodleLine2: '一緒なら',
    growthTemplate: '今年 {value}',
    items: [
      { label: 'しあわせなペット', description: '愛情あふれる家庭に迎えられ、適切なケアを受け、明るい未来を築きました。' },
      { label: 'アクティブメンバー', description: '動物好き、里親、サポーターのコミュニティが広がっています。' },
      { label: '参加団体', description: 'シェルター、動物病院、パートナーが一緒に活動しています。' },
      { label: 'イベント＆キャンペーン', description: '譲渡会から教育プログラムまで、現実の変化を生み出しています。' },
    ],
  },
  'ms-MY': {
    doodleLine1: 'Lebih Kuat',
    doodleLine2: 'Bersama',
    growthTemplate: '{value} tahun ini',
    items: [
      { label: 'Haiwan Gembira', description: 'Menemui rumah penuh kasih, mendapat penjagaan sewajarnya, dan membina masa depan lebih cerah.' },
      { label: 'Ahli Aktif', description: 'Komuniti pencinta haiwan, pengambil angkat, dan penyokong yang terus berkembang.' },
      { label: 'Organisasi', description: 'Pusat perlindungan, klinik veterinar, dan rakan yang bekerja bersama kami.' },
      { label: 'Acara & Kempen', description: 'Daripada program pengambilan hingga pendidikan, kami mencipta perubahan nyata.' },
    ],
  },
};

export const getImpactMetricsDictionary = (locale: LocaleCode): ImpactMetricsDictionary =>
  impactMetricsDictionaries[locale];
