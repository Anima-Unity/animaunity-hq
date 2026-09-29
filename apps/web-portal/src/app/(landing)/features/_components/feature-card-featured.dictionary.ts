import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface FeatureCardFeaturedDictionary {
  badge: string;
  title: string;
  description: string;
  features: string[];
  cta: string;
  cardTitle: string;
  verified: string;
  gender: string;
  genderValue: string;
  status: string;
  statusValue: string;
  microchip: string;
  ecosystem: string;
  scanToView: string;
  doodleLine1: string;
  doodleLine2: string;
  scanQrTitle: string;
  scanQrHintLine1: string;
  scanQrHintLine2: string;
  scanning: string;
  scanningHint: string;
  dogAlt: string;
  qrAlt: string;
}

const enUS: FeatureCardFeaturedDictionary = {
  badge: 'IDENTITY',
  title: 'Every Animal Deserves an Identity',
  description:
    'Give every pet a unique digital identity that stays with them for life. From QR tags to secure records, we make it easy to identify, protect, and reunite.',
  features: [
    'Digital pet ID & QR tag',
    'Medical and vaccination records',
    'Lost & found support',
    'Secure and verifiable data',
  ],
  cta: 'Explore Identity',
  cardTitle: 'DIGITAL PET ID',
  verified: 'Verified',
  gender: 'Gender',
  genderValue: 'Female',
  status: 'Status',
  statusValue: 'Sterilized',
  microchip: 'Microchip ID:',
  ecosystem: 'ANIMA UNITY ECOSYSTEM',
  scanToView: 'Scan to View Health Records',
  doodleLine1: 'Scan to connect',
  doodleLine2: 'a life',
  scanQrTitle: 'Scan QR Code',
  scanQrHintLine1: 'Point your camera at the QR code',
  scanQrHintLine2: 'to continue',
  scanning: 'Scanning...',
  scanningHint: 'Please wait a moment',
  dogAlt: 'Luna Dog',
  qrAlt: 'Pet QR Tag Scanner',
};

export const featureCardFeaturedDictionaries: LocalizedDictionary<FeatureCardFeaturedDictionary> = {
  'id-ID': {
    badge: 'IDENTITAS',
    title: 'Setiap Hewan Berhak atas Identitas',
    description:
      'Berikan setiap hewan peliharaan identitas digital unik yang menyertainya seumur hidup. Dari tag QR hingga catatan yang aman, kami memudahkan untuk mengenali, melindungi, dan mempertemukan kembali.',
    features: [
      'ID hewan digital & tag QR',
      'Catatan medis dan vaksinasi',
      'Dukungan hewan hilang & ditemukan',
      'Data aman dan dapat diverifikasi',
    ],
    cta: 'Jelajahi Identitas',
    cardTitle: 'ID HEWAN DIGITAL',
    verified: 'Terverifikasi',
    gender: 'Jenis Kelamin',
    genderValue: 'Betina',
    status: 'Status',
    statusValue: 'Steril',
    microchip: 'ID Mikrocip:',
    ecosystem: 'EKOSISTEM ANIMA UNITY',
    scanToView: 'Pindai untuk Lihat Rekam Kesehatan',
    doodleLine1: 'Pindai untuk menghubungkan',
    doodleLine2: 'sebuah kehidupan',
    scanQrTitle: 'Pindai Kode QR',
    scanQrHintLine1: 'Arahkan kamera ke kode QR',
    scanQrHintLine2: 'untuk melanjutkan',
    scanning: 'Memindai...',
    scanningHint: 'Mohon tunggu beberapa saat',
    dogAlt: 'Anjing Luna',
    qrAlt: 'Pemindai Tag QR Hewan',
  },
  'en-US': enUS,
  'en-GB': enUS,
  'ru-RU': {
    badge: 'ЛИЧНОСТЬ',
    title: 'Каждое животное заслуживает свою идентичность',
    description:
      'Подарите каждому питомцу уникальную цифровую личность на всю жизнь. От QR-жетонов до защищённых записей — мы упрощаем идентификацию, защиту и возвращение домой.',
    features: [
      'Цифровой ID питомца и QR-жетон',
      'Медицинские записи и прививки',
      'Поддержка при потере и находке',
      'Защищённые и проверяемые данные',
    ],
    cta: 'Узнать об идентификации',
    cardTitle: 'ЦИФРОВОЙ ID ПИТОМЦА',
    verified: 'Проверено',
    gender: 'Пол',
    genderValue: 'Самка',
    status: 'Статус',
    statusValue: 'Стерилизована',
    microchip: 'ID микрочипа:',
    ecosystem: 'ЭКОСИСТЕМА ANIMA UNITY',
    scanToView: 'Сканируйте, чтобы увидеть медкарту',
    doodleLine1: 'Сканируйте и',
    doodleLine2: 'соединяйте жизни',
    scanQrTitle: 'Сканировать QR-код',
    scanQrHintLine1: 'Наведите камеру на QR-код,',
    scanQrHintLine2: 'чтобы продолжить',
    scanning: 'Сканирование...',
    scanningHint: 'Пожалуйста, подождите',
    dogAlt: 'Собака Луна',
    qrAlt: 'Сканер QR-жетона питомца',
  },
  'zh-CN': {
    badge: '身份',
    title: '每一个生命都值得拥有身份',
    description:
      '为每只宠物提供终身相伴的独一无二的数字身份。从二维码标签到安全记录，我们让识别、保护与重聚变得简单。',
    features: [
      '数字宠物证件与二维码标签',
      '医疗与疫苗接种记录',
      '走失与寻回支持',
      '安全且可验证的数据',
    ],
    cta: '探索身份',
    cardTitle: '数字宠物证件',
    verified: '已验证',
    gender: '性别',
    genderValue: '雌性',
    status: '状态',
    statusValue: '已绝育',
    microchip: '芯片编号：',
    ecosystem: 'ANIMA UNITY 生态',
    scanToView: '扫码查看健康记录',
    doodleLine1: '扫一扫',
    doodleLine2: '连接一个生命',
    scanQrTitle: '扫描二维码',
    scanQrHintLine1: '将相机对准二维码',
    scanQrHintLine2: '以继续',
    scanning: '扫描中...',
    scanningHint: '请稍候片刻',
    dogAlt: '小狗露娜',
    qrAlt: '宠物二维码标签扫描',
  },
  'tr-TR': {
    badge: 'KİMLİK',
    title: 'Her Hayvan Bir Kimliği Hak Eder',
    description:
      'Her evcil hayvana ömür boyu onunla kalacak benzersiz bir dijital kimlik verin. QR etiketlerinden güvenli kayıtlara kadar; tanımayı, korumayı ve yeniden kavuşturmayı kolaylaştırıyoruz.',
    features: [
      'Dijital evcil hayvan kimliği ve QR etiketi',
      'Tıbbi ve aşı kayıtları',
      'Kayıp ve bulunan desteği',
      'Güvenli ve doğrulanabilir veriler',
    ],
    cta: 'Kimliği Keşfedin',
    cardTitle: 'DİJİTAL EVCİL HAYVAN KİMLİĞİ',
    verified: 'Doğrulandı',
    gender: 'Cinsiyet',
    genderValue: 'Dişi',
    status: 'Durum',
    statusValue: 'Kısırlaştırıldı',
    microchip: 'Mikroçip No:',
    ecosystem: 'ANIMA UNITY EKOSİSTEMİ',
    scanToView: 'Sağlık Kayıtlarını Görmek İçin Tarayın',
    doodleLine1: 'Bir hayata bağlanmak',
    doodleLine2: 'için tarayın',
    scanQrTitle: 'QR Kodu Tara',
    scanQrHintLine1: 'Devam etmek için kamerayı',
    scanQrHintLine2: 'QR koduna doğrultun',
    scanning: 'Taranıyor...',
    scanningHint: 'Lütfen birkaç saniye bekleyin',
    dogAlt: 'Köpek Luna',
    qrAlt: 'Evcil hayvan QR etiketi tarayıcı',
  },
  'ja-JP': {
    badge: 'アイデンティティ',
    title: 'すべての動物にアイデンティティを',
    description:
      'すべてのペットに、一生寄り添うユニークなデジタルIDを。QRタグから安全な記録まで、識別・保護・再会をかんたんにします。',
    features: [
      'デジタルペットIDとQRタグ',
      '医療・ワクチン接種記録',
      '迷子・保護サポート',
      '安全で検証可能なデータ',
    ],
    cta: 'アイデンティティを見る',
    cardTitle: 'デジタルペットID',
    verified: '認証済み',
    gender: '性別',
    genderValue: 'メス',
    status: 'ステータス',
    statusValue: '避妊済み',
    microchip: 'マイクロチップID：',
    ecosystem: 'ANIMA UNITY エコシステム',
    scanToView: 'スキャンして健康記録を見る',
    doodleLine1: 'スキャンして',
    doodleLine2: 'いのちをつなごう',
    scanQrTitle: 'QRコードをスキャン',
    scanQrHintLine1: 'カメラをQRコードに向けて',
    scanQrHintLine2: '続行してください',
    scanning: 'スキャン中...',
    scanningHint: 'しばらくお待ちください',
    dogAlt: '犬のルナ',
    qrAlt: 'ペットQRタグのスキャナー',
  },
  'ms-MY': {
    badge: 'IDENTITI',
    title: 'Setiap Haiwan Layak Mempunyai Identiti',
    description:
      'Berikan setiap haiwan peliharaan identiti digital unik yang kekal bersama mereka sepanjang hayat. Daripada tag QR hingga rekod selamat, kami memudahkan pengenalpastian, perlindungan dan penyatuan semula.',
    features: [
      'ID haiwan digital & tag QR',
      'Rekod perubatan dan vaksinasi',
      'Sokongan haiwan hilang & dijumpai',
      'Data selamat dan boleh disahkan',
    ],
    cta: 'Terokai Identiti',
    cardTitle: 'ID HAIWAN DIGITAL',
    verified: 'Disahkan',
    gender: 'Jantina',
    genderValue: 'Betina',
    status: 'Status',
    statusValue: 'Dimandulkan',
    microchip: 'ID Mikrocip:',
    ecosystem: 'EKOSISTEM ANIMA UNITY',
    scanToView: 'Imbas untuk Lihat Rekod Kesihatan',
    doodleLine1: 'Imbas untuk',
    doodleLine2: 'hubungkan satu nyawa',
    scanQrTitle: 'Imbas Kod QR',
    scanQrHintLine1: 'Halakan kamera ke kod QR',
    scanQrHintLine2: 'untuk meneruskan',
    scanning: 'Mengimbas...',
    scanningHint: 'Sila tunggu sebentar',
    dogAlt: 'Anjing Luna',
    qrAlt: 'Pengimbas tag QR haiwan',
  },
};

export const getFeatureCardFeaturedDictionary = (
  locale: LocaleCode,
): FeatureCardFeaturedDictionary => featureCardFeaturedDictionaries[locale];
