import type { LocaleCode, LocalizedDictionary } from '@/lib/i18n/locales';

export interface FooterDictionary {
  newsletter: {
    badge: string;
    title: string;
    description: string;
    placeholder: string;
    subscribe: string;
  };
  brand: {
    tagline: string;
    description: string;
    follow: string;
  };
  regionLabel: string;
  columns: {
    ecosystem: string;
    solutions: string;
    community: string;
    companyLegal: string;
  };
  links: {
    ecosystem: { passport: string; healthLogs: string; adoption: string; clinics: string; shelters: string };
    solutions: { owners: string; shelters: string; vets: string; tnr: string };
    community: { stories: string; guides: string; volunteers: string; events: string };
    company: { about: string; impact: string; partners: string; careers: string };
    legal: { privacy: string; terms: string; security: string; welfare: string };
  };
  rights: string;
  slogan: string;
}

export const footerDictionaries: LocalizedDictionary<FooterDictionary> = {
  'id-ID': {
    newsletter: {
      badge: 'Bergabung dalam Gerakan Kesejahteraan',
      title: 'Dapatkan Kabar Terbaru Ekosistem Anima',
      description: 'Kabar perkembangan adopsi, panduan kesehatan hewan, dan update teknologi ekosistem kami langsung ke email Anda.',
      placeholder: 'Masukkan alamat email Anda...',
      subscribe: 'Berlangganan',
    },
    brand: {
      tagline: 'Ekosistem Identitas & Kesejahteraan Hewan',
      description: 'Platform ekosistem terpadu yang menghubungkan identitas digital hewan, rekam medis terverifikasi, alur adopsi transparan, dan jaringan komunitas dokter serta shelter.',
      follow: 'Ikuti Komunitas Kami',
    },
    regionLabel: 'Wilayah',
    columns: { ecosystem: 'Ekosistem', solutions: 'Solusi', community: 'Komunitas', companyLegal: 'Perusahaan & Hukum' },
    links: {
      ecosystem: { passport: 'Paspor Pet Digital', healthLogs: 'Catatan Kesehatan Medis', adoption: 'Alur & Portal Adopsi', clinics: 'Peta & Lokasi Klinik', shelters: 'Jaringan Shelter' },
      solutions: { owners: 'Untuk Pemilik Hewan', shelters: 'Untuk Shelter & Rescue', vets: 'Untuk Klinik & Dokter', tnr: 'Untuk Komunitas Sterilisasi' },
      community: { stories: 'Kisah Sukses Adopsi', guides: 'Panduan Perawatan', volunteers: 'Program Relawan', events: 'Acara Sterilisasi Lokal' },
      company: { about: 'Tentang Anima Unity', impact: 'Dampak & Transparansi', partners: 'Mitra & Sponsor', careers: 'Karir / Kontribusi' },
      legal: { privacy: 'Kebijakan Privasi', terms: 'Syarat & Ketentuan', security: 'Keamanan Data', welfare: 'Etika Perawatan Hewan' },
    },
    rights: 'Hak cipta dilindungi undang-undang.',
    slogan: 'Identitas Lebih Baik. Masa Depan Lebih Cerah. ♡',
  },
  'en-US': {
    newsletter: {
      badge: 'Join the Care Movement',
      title: 'Stay Connected with Anima Unity',
      description: 'Updates on adoption milestones, pet care guides, and ecosystem technology right in your inbox.',
      placeholder: 'Enter your email address...',
      subscribe: 'Subscribe',
    },
    brand: {
      tagline: 'Pet Identity & Welfare Ecosystem',
      description: 'A unified ecosystem platform connecting digital pet identity, verified health logs, transparent adoptions, and a network of shelters and clinics.',
      follow: 'Follow Our Community',
    },
    regionLabel: 'Region',
    columns: { ecosystem: 'Ecosystem', solutions: 'Solutions', community: 'Community', companyLegal: 'Company & Legal' },
    links: {
      ecosystem: { passport: 'Digital Pet Passport', healthLogs: 'Medical Health Logs', adoption: 'Adoption Workflows', clinics: 'Clinic Locator Maps', shelters: 'Shelter Network' },
      solutions: { owners: 'For Pet Owners', shelters: 'For Shelters & Rescues', vets: 'For Vets & Clinics', tnr: 'For TNR & Sterilization' },
      community: { stories: 'Adoption Stories', guides: 'Care Guides', volunteers: 'Volunteer Programs', events: 'Local TNR Events' },
      company: { about: 'About Anima Unity', impact: 'Impact & Transparency', partners: 'Partners & Sponsors', careers: 'Careers & Open Source' },
      legal: { privacy: 'Privacy Policy', terms: 'Terms of Service', security: 'Data Security', welfare: 'Animal Welfare Standards' },
    },
    rights: 'All rights reserved.',
    slogan: 'Better Identity. Brighter Future. ♡',
  },
  'en-GB': {
    newsletter: {
      badge: 'Join the Care Movement',
      title: 'Stay Connected with Anima Unity',
      description: 'Updates on adoption milestones, pet care guides, and ecosystem technology right in your inbox.',
      placeholder: 'Enter your email address...',
      subscribe: 'Subscribe',
    },
    brand: {
      tagline: 'Pet Identity & Welfare Ecosystem',
      description: 'A unified ecosystem platform connecting digital pet identity, verified health logs, transparent adoptions, and a network of shelters and clinics.',
      follow: 'Follow Our Community',
    },
    regionLabel: 'Region',
    columns: { ecosystem: 'Ecosystem', solutions: 'Solutions', community: 'Community', companyLegal: 'Company & Legal' },
    links: {
      ecosystem: { passport: 'Digital Pet Passport', healthLogs: 'Medical Health Logs', adoption: 'Adoption Workflows', clinics: 'Clinic Locator Maps', shelters: 'Shelter Network' },
      solutions: { owners: 'For Pet Owners', shelters: 'For Shelters & Rescues', vets: 'For Vets & Clinics', tnr: 'For TNR & Sterilisation' },
      community: { stories: 'Adoption Stories', guides: 'Care Guides', volunteers: 'Volunteer Programmes', events: 'Local TNR Events' },
      company: { about: 'About Anima Unity', impact: 'Impact & Transparency', partners: 'Partners & Sponsors', careers: 'Careers & Open Source' },
      legal: { privacy: 'Privacy Policy', terms: 'Terms of Service', security: 'Data Security', welfare: 'Animal Welfare Standards' },
    },
    rights: 'All rights reserved.',
    slogan: 'Better Identity. Brighter Future. ♡',
  },
  'ru-RU': {
    newsletter: {
      badge: 'Присоединяйтесь к движению заботы',
      title: 'Оставайтесь на связи с Anima Unity',
      description: 'Новости об усыновлении, советы по уходу и обновления технологий экосистемы — прямо на вашу почту.',
      placeholder: 'Введите ваш email...',
      subscribe: 'Подписаться',
    },
    brand: {
      tagline: 'Экосистема идентификации и благополучия животных',
      description: 'Единая платформа, объединяющая цифровую идентификацию питомцев, проверенные медицинские записи, прозрачное усыновление и сеть приютов и клиник.',
      follow: 'Следите за нами',
    },
    regionLabel: 'Регион',
    columns: { ecosystem: 'Экосистема', solutions: 'Решения', community: 'Сообщество', companyLegal: 'Компания и право' },
    links: {
      ecosystem: { passport: 'Цифровой паспорт питомца', healthLogs: 'Медицинские записи', adoption: 'Процессы усыновления', clinics: 'Карта клиник', shelters: 'Сеть приютов' },
      solutions: { owners: 'Для владельцев', shelters: 'Для приютов и спасателей', vets: 'Для клиник и врачей', tnr: 'Для программ стерилизации' },
      community: { stories: 'Истории усыновления', guides: 'Руководства по уходу', volunteers: 'Волонтёрские программы', events: 'Местные акции стерилизации' },
      company: { about: 'О Anima Unity', impact: 'Влияние и прозрачность', partners: 'Партнёры и спонсоры', careers: 'Карьера и open source' },
      legal: { privacy: 'Политика конфиденциальности', terms: 'Условия использования', security: 'Безопасность данных', welfare: 'Стандарты защиты животных' },
    },
    rights: 'Все права защищены.',
    slogan: 'Лучшая идентификация. Светлое будущее. ♡',
  },
  'zh-CN': {
    newsletter: {
      badge: '加入关爱行动',
      title: '与 Anima Unity 保持联系',
      description: '领养动态、宠物护理指南和生态技术更新，直达你的邮箱。',
      placeholder: '请输入你的邮箱地址...',
      subscribe: '订阅',
    },
    brand: {
      tagline: '宠物身份与福利生态系统',
      description: '一个整合宠物数字身份、可信健康记录、透明领养以及救助站与诊所网络的统一生态平台。',
      follow: '关注我们的社区',
    },
    regionLabel: '地区',
    columns: { ecosystem: '生态系统', solutions: '解决方案', community: '社区', companyLegal: '公司与法律' },
    links: {
      ecosystem: { passport: '宠物数字护照', healthLogs: '医疗健康记录', adoption: '领养流程', clinics: '诊所地图', shelters: '救助站网络' },
      solutions: { owners: '面向宠主', shelters: '面向救助站与救援者', vets: '面向诊所与兽医', tnr: '面向 TNR 与绝育' },
      community: { stories: '领养故事', guides: '护理指南', volunteers: '志愿者计划', events: '本地绝育活动' },
      company: { about: '关于 Anima Unity', impact: '影响力与透明度', partners: '合作伙伴与赞助商', careers: '加入我们与开源' },
      legal: { privacy: '隐私政策', terms: '服务条款', security: '数据安全', welfare: '动物福利标准' },
    },
    rights: '保留所有权利。',
    slogan: '更好的身份，更光明的未来。♡',
  },
  'tr-TR': {
    newsletter: {
      badge: 'Bakım Hareketine Katılın',
      title: 'Anima Unity ile Bağlantıda Kalın',
      description: 'Sahiplendirme gelişmeleri, bakım rehberleri ve ekosistem teknolojisi güncellemeleri doğrudan e-postanızda.',
      placeholder: 'E-posta adresinizi girin...',
      subscribe: 'Abone Ol',
    },
    brand: {
      tagline: 'Evcil Hayvan Kimliği ve Refah Ekosistemi',
      description: 'Dijital hayvan kimliğini, doğrulanmış sağlık kayıtlarını, şeffaf sahiplendirmeyi ve barınak ile klinik ağını birleştiren bütünleşik bir ekosistem platformu.',
      follow: 'Topluluğumuzu Takip Edin',
    },
    regionLabel: 'Bölge',
    columns: { ecosystem: 'Ekosistem', solutions: 'Çözümler', community: 'Topluluk', companyLegal: 'Şirket ve Hukuki' },
    links: {
      ecosystem: { passport: 'Dijital Evcil Hayvan Pasaportu', healthLogs: 'Tıbbi Sağlık Kayıtları', adoption: 'Sahiplendirme Süreçleri', clinics: 'Klinik Bulucu Haritası', shelters: 'Barınak Ağı' },
      solutions: { owners: 'Hayvan Sahipleri İçin', shelters: 'Barınaklar ve Kurtarıcılar İçin', vets: 'Veterinerler ve Klinikler İçin', tnr: 'TNR ve Kısırlaştırma İçin' },
      community: { stories: 'Sahiplendirme Hikayeleri', guides: 'Bakım Rehberleri', volunteers: 'Gönüllü Programları', events: 'Yerel TNR Etkinlikleri' },
      company: { about: 'Anima Unity Hakkında', impact: 'Etki ve Şeffaflık', partners: 'Ortaklar ve Sponsorlar', careers: 'Kariyer ve Açık Kaynak' },
      legal: { privacy: 'Gizlilik Politikası', terms: 'Hizmet Şartları', security: 'Veri Güvenliği', welfare: 'Hayvan Refahı Standartları' },
    },
    rights: 'Tüm hakları saklıdır.',
    slogan: 'Daha İyi Kimlik. Daha Parlak Gelecek. ♡',
  },
  'ja-JP': {
    newsletter: {
      badge: 'ケアの輪に参加しよう',
      title: 'Anima Unity の最新情報をお届け',
      description: '譲渡の進捗、ペットケアガイド、エコシステムの技術アップデートをメールでお届けします。',
      placeholder: 'メールアドレスを入力...',
      subscribe: '購読する',
    },
    brand: {
      tagline: 'ペットの身元と福祉のエコシステム',
      description: 'ペットのデジタルID、検証済みの健康記録、透明性のある譲渡、シェルターや動物病院のネットワークをつなぐ統合プラットフォーム。',
      follow: 'コミュニティをフォロー',
    },
    regionLabel: '地域',
    columns: { ecosystem: 'エコシステム', solutions: 'ソリューション', community: 'コミュニティ', companyLegal: '会社情報・法務' },
    links: {
      ecosystem: { passport: 'デジタルペットパスポート', healthLogs: '医療・健康ログ', adoption: '譲渡ワークフロー', clinics: '動物病院マップ', shelters: 'シェルターネットワーク' },
      solutions: { owners: '飼い主の方へ', shelters: 'シェルター・保護団体の方へ', vets: '動物病院・獣医師の方へ', tnr: 'TNR・不妊手術の団体へ' },
      community: { stories: '譲渡のストーリー', guides: 'ケアガイド', volunteers: 'ボランティアプログラム', events: '地域のTNRイベント' },
      company: { about: 'Anima Unity について', impact: '成果と透明性', partners: 'パートナー・スポンサー', careers: '採用・オープンソース' },
      legal: { privacy: 'プライバシーポリシー', terms: '利用規約', security: 'データセキュリティ', welfare: '動物福祉基準' },
    },
    rights: '無断転載を禁じます。',
    slogan: 'より良いID。より明るい未来。♡',
  },
  'ms-MY': {
    newsletter: {
      badge: 'Sertai Gerakan Penjagaan',
      title: 'Kekal Berhubung dengan Anima Unity',
      description: 'Perkembangan adopsi, panduan penjagaan haiwan dan kemas kini teknologi ekosistem terus ke peti mel anda.',
      placeholder: 'Masukkan alamat e-mel anda...',
      subscribe: 'Langgan',
    },
    brand: {
      tagline: 'Ekosistem Identiti & Kebajikan Haiwan',
      description: 'Platform ekosistem bersepadu yang menghubungkan identiti digital haiwan, rekod kesihatan disahkan, adopsi telus, serta rangkaian pusat perlindungan dan klinik.',
      follow: 'Ikuti Komuniti Kami',
    },
    regionLabel: 'Wilayah',
    columns: { ecosystem: 'Ekosistem', solutions: 'Penyelesaian', community: 'Komuniti', companyLegal: 'Syarikat & Undang-undang' },
    links: {
      ecosystem: { passport: 'Pasport Haiwan Digital', healthLogs: 'Log Kesihatan Perubatan', adoption: 'Aliran Kerja Adopsi', clinics: 'Peta Lokasi Klinik', shelters: 'Rangkaian Pusat Perlindungan' },
      solutions: { owners: 'Untuk Pemilik Haiwan', shelters: 'Untuk Pusat Perlindungan & Penyelamat', vets: 'Untuk Klinik & Doktor Haiwan', tnr: 'Untuk TNR & Pensterilan' },
      community: { stories: 'Kisah Adopsi', guides: 'Panduan Penjagaan', volunteers: 'Program Sukarelawan', events: 'Acara TNR Tempatan' },
      company: { about: 'Tentang Anima Unity', impact: 'Impak & Ketelusan', partners: 'Rakan Kongsi & Penaja', careers: 'Kerjaya & Sumber Terbuka' },
      legal: { privacy: 'Dasar Privasi', terms: 'Terma Perkhidmatan', security: 'Keselamatan Data', welfare: 'Piawaian Kebajikan Haiwan' },
    },
    rights: 'Hak cipta terpelihara.',
    slogan: 'Identiti Lebih Baik. Masa Depan Lebih Cerah. ♡',
  },
};

export const getFooterDictionary = (locale: LocaleCode): FooterDictionary =>
  footerDictionaries[locale];
