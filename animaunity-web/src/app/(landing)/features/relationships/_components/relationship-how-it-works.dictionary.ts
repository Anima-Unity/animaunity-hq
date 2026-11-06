import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface RelationshipStepText {
  title: string;
  desc: string;
}

export interface RelationshipHowItWorksDictionary {
  badge: string;
  headlineLead: string;
  headlineHighlight: string;
  description: string;
  steps: {
    find: RelationshipStepText;
    apply: RelationshipStepText;
    bond: RelationshipStepText;
  };
  ctaFull: string;
  card: {
    female: string;
    sterilized: string;
    aboutTitle: string;
    aboutDesc: string;
    startAdoption: string;
  };
  doodleSteps: string;
  pills: {
    adoption: string;
    fosterCare: string;
    meetGreet: string;
    support: string;
  };
  polaroidAlt: string;
  doodleHome: string;
}

const enUS: RelationshipHowItWorksDictionary = {
  badge: 'HOW IT WORKS',
  headlineLead: 'How',
  headlineHighlight: 'It Works',
  description:
    'From finding a pet to building a lifelong bond, our relationship system makes every step simple, safe, and meaningful.',
  steps: {
    find: { title: 'Find Your Match', desc: 'Browse pets, shelters, and adoption events.' },
    apply: { title: 'Connect & Apply', desc: 'Start the adoption or foster process.' },
    bond: { title: 'Build Your Bond', desc: 'Get support, resources, and care tips.' },
  },
  ctaFull: 'Explore Full Process',
  card: {
    female: 'Female',
    sterilized: 'Sterilized',
    aboutTitle: 'About Luna',
    aboutDesc:
      "Playful, gentle, and loves cuddles. She's looking for a family who can give her a forever home.",
    startAdoption: 'Start Adoption Process',
  },
  doodleSteps: 'Small steps.\nBig love.',
  pills: {
    adoption: 'Adoption',
    fosterCare: 'Foster Care',
    meetGreet: 'Meet & Greet',
    support: 'Support',
  },
  polaroidAlt: 'Happy adoption moment',
  doodleHome: 'Good\nhome.\nHappy\nlife.',
};

export const relationshipHowItWorksDictionaries: LocalizedDictionary<RelationshipHowItWorksDictionary> = {
  'id-ID': {
    badge: 'CARA KERJA',
    headlineLead: 'Cara',
    headlineHighlight: 'Kerjanya',
    description:
      'Dari menemukan hewan hingga membangun ikatan seumur hidup, sistem hubungan kami membuat setiap langkah sederhana, aman, dan bermakna.',
    steps: {
      find: { title: 'Temukan Pasanganmu', desc: 'Jelajahi hewan, shelter, dan acara adopsi.' },
      apply: { title: 'Hubungi & Ajukan', desc: 'Mulai proses adopsi atau foster.' },
      bond: { title: 'Bangun Ikatanmu', desc: 'Dapatkan dukungan, sumber daya, dan tips perawatan.' },
    },
    ctaFull: 'Jelajahi Proses Lengkap',
    card: {
      female: 'Betina',
      sterilized: 'Steril',
      aboutTitle: 'Tentang Luna',
      aboutDesc:
        'Ceria, lembut, dan suka dipeluk. Ia mencari keluarga yang bisa memberinya rumah selamanya.',
      startAdoption: 'Mulai Proses Adopsi',
    },
    doodleSteps: 'Langkah kecil.\nCinta besar.',
    pills: {
      adoption: 'Adopsi',
      fosterCare: 'Foster',
      meetGreet: 'Temu & Sapa',
      support: 'Dukungan',
    },
    polaroidAlt: 'Momen adopsi yang bahagia',
    doodleHome: 'Rumah\nyang baik.\nHidup\nbahagia.',
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    badge: 'КАК ЭТО РАБОТАЕТ',
    headlineLead: 'Как это',
    headlineHighlight: 'работает',
    description:
      'От поиска питомца до построения связи на всю жизнь — наша система отношений делает каждый шаг простым, безопасным и значимым.',
    steps: {
      find: { title: 'Найдите пару', desc: 'Просматривайте питомцев, приюты и события по усыновлению.' },
      apply: { title: 'Свяжитесь и подайте заявку', desc: 'Начните процесс усыновления или передержки.' },
      bond: { title: 'Стройте связь', desc: 'Получайте поддержку, ресурсы и советы по уходу.' },
    },
    ctaFull: 'Узнать весь процесс',
    card: {
      female: 'Самка',
      sterilized: 'Стерилизована',
      aboutTitle: 'О Луне',
      aboutDesc:
        'Игривая, нежная и любит обниматься. Она ищет семью, которая подарит ей дом навсегда.',
      startAdoption: 'Начать усыновление',
    },
    doodleSteps: 'Маленькие шаги.\nБольшая любовь.',
    pills: {
      adoption: 'Усыновление',
      fosterCare: 'Передержка',
      meetGreet: 'Знакомство',
      support: 'Поддержка',
    },
    polaroidAlt: 'Счастливый момент усыновления',
    doodleHome: 'Хороший\nдом.\nСчастливая\nжизнь.',
  },
  'zh-CN': {
    badge: '运作方式',
    headlineLead: '如何',
    headlineHighlight: '运作',
    description: '从寻找宠物到建立终身羁绊，我们的关系系统让每一步都简单、安全而有意义。',
    steps: {
      find: { title: '找到合适的它', desc: '浏览宠物、收容所和领养活动。' },
      apply: { title: '联系并申请', desc: '开始领养或寄养流程。' },
      bond: { title: '建立羁绊', desc: '获得支持、资源和护理贴士。' },
    },
    ctaFull: '了解完整流程',
    card: {
      female: '雌性',
      sterilized: '已绝育',
      aboutTitle: '关于露娜',
      aboutDesc: '活泼、温柔，爱撒娇。她正在寻找一个能给她永远的家的家庭。',
      startAdoption: '开始领养流程',
    },
    doodleSteps: '小小一步。\n满满爱意。',
    pills: {
      adoption: '领养',
      fosterCare: '寄养',
      meetGreet: '见面会',
      support: '支持',
    },
    polaroidAlt: '幸福的领养时刻',
    doodleHome: '好归宿。\n好生活。',
  },
  'tr-TR': {
    badge: 'NASIL ÇALIŞIR',
    headlineLead: 'Nasıl',
    headlineHighlight: 'Çalışır',
    description:
      'Bir dost bulmaktan ömür boyu sürecek bir bağ kurmaya kadar, ilişki sistemimiz her adımı basit, güvenli ve anlamlı kılar.',
    steps: {
      find: { title: 'Eşleşmeni Bul', desc: 'Evcil hayvanlara, barınaklara ve sahiplendirme etkinliklerine göz atın.' },
      apply: { title: 'Bağlan ve Başvur', desc: 'Sahiplenme veya geçici bakım sürecini başlatın.' },
      bond: { title: 'Bağını Kur', desc: 'Destek, kaynak ve bakım ipuçları alın.' },
    },
    ctaFull: 'Tüm Süreci Keşfedin',
    card: {
      female: 'Dişi',
      sterilized: 'Kısırlaştırıldı',
      aboutTitle: 'Luna Hakkında',
      aboutDesc:
        'Oyuncu, nazik ve sarılmayı seviyor. Ona ömürlük bir yuva verecek bir aile arıyor.',
      startAdoption: 'Sahiplenme Sürecini Başlat',
    },
    doodleSteps: 'Küçük adımlar.\nBüyük sevgi.',
    pills: {
      adoption: 'Sahiplenme',
      fosterCare: 'Geçici Bakım',
      meetGreet: 'Tanışma',
      support: 'Destek',
    },
    polaroidAlt: 'Mutlu sahiplenme anı',
    doodleHome: 'Güzel\nyuva.\nMutlu\nhayat.',
  },
  'ja-JP': {
    badge: 'ご利用の流れ',
    headlineLead: 'ご利用の',
    headlineHighlight: '流れ',
    description:
      'ペットを見つけるところから、一生の絆を育むまで。つながりシステムが、すべてのステップをシンプルに、安全に、意味のあるものにします。',
    steps: {
      find: { title: '出会いを見つける', desc: 'ペット、シェルター、譲渡イベントを探します。' },
      apply: { title: 'つながって申し込む', desc: '譲渡または預かりの手続きを始めます。' },
      bond: { title: '絆を育てる', desc: 'サポート、情報、ケアのヒントが受けられます。' },
    },
    ctaFull: '全体の流れを見る',
    card: {
      female: 'メス',
      sterilized: '避妊済み',
      aboutTitle: 'ルナについて',
      aboutDesc: '遊び好きでやさしく、甘えん坊。一生のおうちをくれる家族を探しています。',
      startAdoption: '譲渡手続きを始める',
    },
    doodleSteps: '小さな一歩。\n大きな愛。',
    pills: {
      adoption: '譲渡',
      fosterCare: '預かりケア',
      meetGreet: '顔合わせ',
      support: 'サポート',
    },
    polaroidAlt: '幸せな譲渡の瞬間',
    doodleHome: 'いいおうち。\nしあわせな毎日。',
  },
  'ms-MY': {
    badge: 'CARA IA BERFUNGSI',
    headlineLead: 'Cara',
    headlineHighlight: 'Ia Berfungsi',
    description:
      'Daripada mencari haiwan hingga membina ikatan seumur hidup, sistem hubungan kami menjadikan setiap langkah mudah, selamat dan bermakna.',
    steps: {
      find: { title: 'Cari Padanan Anda', desc: 'Layari haiwan, pusat perlindungan dan acara pengambilan.' },
      apply: { title: 'Hubungi & Mohon', desc: 'Mulakan proses pengambilan atau jagaan sementara.' },
      bond: { title: 'Bina Ikatan Anda', desc: 'Dapatkan sokongan, sumber dan tip penjagaan.' },
    },
    ctaFull: 'Terokai Proses Penuh',
    card: {
      female: 'Betina',
      sterilized: 'Dimandulkan',
      aboutTitle: 'Tentang Luna',
      aboutDesc:
        'Suka bermain, lembut dan gemar dimanja. Dia mencari keluarga yang dapat memberinya rumah selamanya.',
      startAdoption: 'Mulakan Proses Pengambilan',
    },
    doodleSteps: 'Langkah kecil.\nKasih besar.',
    pills: {
      adoption: 'Pengambilan',
      fosterCare: 'Jagaan Sementara',
      meetGreet: 'Bertemu & Menyapa',
      support: 'Sokongan',
    },
    polaroidAlt: 'Detik pengambilan yang bahagia',
    doodleHome: 'Rumah\nyang baik.\nHidup\nbahagia.',
  },
};

export const getRelationshipHowItWorksDictionary = (
  locale: LocaleCode,
): RelationshipHowItWorksDictionary => relationshipHowItWorksDictionaries[locale];
