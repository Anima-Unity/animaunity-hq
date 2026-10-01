import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface ImpactBottomCtaDictionary {
  annotationLine1: string;
  annotationLine2: string;
  annotationLine3: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  button: string;
  birdAlt: string;
  foxTurtleAlt: string;
}

const en: ImpactBottomCtaDictionary = {
  annotationLine1: 'More Care.',
  annotationLine2: 'More Hope.',
  annotationLine3: 'Together.',
  badge: 'Make a Difference',
  titlePrefix: 'Be Part of a',
  titleHighlight: 'Kinder World',
  description: 'Join our growing community and help us create lasting change for animals everywhere.',
  button: 'Get Involved',
  birdAlt: 'Anima Unity Bird Mascot',
  foxTurtleAlt: 'Anima Unity Fox and Turtle Mascots',
};

export const impactBottomCtaDictionaries: LocalizedDictionary<ImpactBottomCtaDictionary> = {
  'id-ID': {
    annotationLine1: 'Lebih Peduli.',
    annotationLine2: 'Lebih Berharap.',
    annotationLine3: 'Bersama.',
    badge: 'Buat Perbedaan',
    titlePrefix: 'Jadilah Bagian dari',
    titleHighlight: 'Dunia yang Lebih Ramah',
    description: 'Bergabunglah dengan komunitas kami dan bantu menciptakan perubahan abadi bagi hewan di mana pun.',
    button: 'Ikut Terlibat',
    birdAlt: 'Maskot burung Anima Unity',
    foxTurtleAlt: 'Maskot rubah dan penyu Anima Unity',
  },
  'en-US': en,
  'en-GB': en,
  'ru-RU': {
    annotationLine1: 'Больше заботы.',
    annotationLine2: 'Больше надежды.',
    annotationLine3: 'Вместе.',
    badge: 'Изменить мир',
    titlePrefix: 'Станьте частью',
    titleHighlight: 'более доброго мира',
    description:
      'Присоединяйтесь к нашему растущему сообществу и помогите создать устойчивые перемены для животных по всему миру.',
    button: 'Присоединиться',
    birdAlt: 'Талисман-птица Anima Unity',
    foxTurtleAlt: 'Талисманы Anima Unity: лиса и черепаха',
  },
  'zh-CN': {
    annotationLine1: '更多关爱。',
    annotationLine2: '更多希望。',
    annotationLine3: '携手同行。',
    badge: '做出改变',
    titlePrefix: '成为',
    titleHighlight: '更温暖世界的一部分',
    description: '加入我们不断壮大的社区，帮助为世界各地的动物创造持久改变。',
    button: '参与其中',
    birdAlt: 'Anima Unity 小鸟吉祥物',
    foxTurtleAlt: 'Anima Unity 狐狸与海龟吉祥物',
  },
  'tr-TR': {
    annotationLine1: 'Daha Çok Şefkat.',
    annotationLine2: 'Daha Çok Umut.',
    annotationLine3: 'Birlikte.',
    badge: 'Fark Yarat',
    titlePrefix: 'Daha Şefkatli Bir',
    titleHighlight: 'Dünyanın Parçası Olun',
    description:
      'Büyüyen topluluğumuza katılın ve dünyanın dört bir yanındaki hayvanlar için kalıcı değişim yaratmamıza yardım edin.',
    button: 'Katıl',
    birdAlt: 'Anima Unity kuş maskotu',
    foxTurtleAlt: 'Anima Unity tilki ve kaplumbağa maskotları',
  },
  'ja-JP': {
    annotationLine1: 'もっと思いやりを。',
    annotationLine2: 'もっと希望を。',
    annotationLine3: '一緒に。',
    badge: '変化を起こそう',
    titlePrefix: 'やさしい世界の',
    titleHighlight: '一員になろう',
    description: '成長を続けるコミュニティに参加して、世界中の動物たちのために持続的な変化をともに生み出しましょう。',
    button: '参加する',
    birdAlt: 'Anima Unity の鳥のマスコット',
    foxTurtleAlt: 'Anima Unity のキツネとカメのマスコット',
  },
  'ms-MY': {
    annotationLine1: 'Lebih Prihatin.',
    annotationLine2: 'Lebih Harapan.',
    annotationLine3: 'Bersama.',
    badge: 'Buat Perubahan',
    titlePrefix: 'Jadilah Sebahagian daripada',
    titleHighlight: 'Dunia yang Lebih Prihatin',
    description: 'Sertai komuniti kami yang sedang berkembang dan bantu mencipta perubahan berkekalan untuk haiwan di mana-mana.',
    button: 'Libatkan Diri',
    birdAlt: 'Maskot burung Anima Unity',
    foxTurtleAlt: 'Maskot musang dan penyu Anima Unity',
  },
};

export const getImpactBottomCtaDictionary = (locale: LocaleCode): ImpactBottomCtaDictionary =>
  impactBottomCtaDictionaries[locale];
