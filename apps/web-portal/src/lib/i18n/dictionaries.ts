export type LanguageCode = 'en' | 'id';
export type RegionCode = 'ID' | 'US' | 'GB';
export type LocaleCode = `${LanguageCode}-${RegionCode}`;

export interface RegionalContent {
  regionName: string;
  currency: string;
  dateFormat: 'DD/MM/YYYY' | 'MM/DD/YYYY';
  numberFormat: 'dot' | 'comma' | 'space';
  partnerCount: number;
  featuredStory: {
    id: string;
    location: string;
    badge: string;
    quote: string;
    body: string;
    entity: string;
    type: string;
    imageUrl: string;
  };
}

export interface Dictionary {
  locale: LocaleCode;
  dir: 'ltr' | 'rtl';
  meta: {
    title: string;
    description: string;
  };
  nav: {
    ecosystem: string;
    identity: string;
    relationships: string;
    integration: string;
    community: string;
    login: string;
    explore: string;
  };
  hero: {
    pill: string;
    titleLead: string;
    titleHighlight: string;
    titleEnd: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    pillars: {
      identity: string;
      relationships: string;
      integration: string;
      community: string;
    };
    tagPreview: {
      header: string;
      verified: string;
      status: string;
      continuity: string;
      linkedGuardian: string;
    };
  };
  problem: {
    pill: string;
    title: string;
    description: string;
    cards: { title: string; desc: string }[];
  };
  features: {
    architecturePill: string;
    architectureTitle: string;
    architectureDesc: string;
    pillarsData: {
      id: 'identity' | 'relationships' | 'integration' | 'community';
      title: string;
      headline: string;
      description: string;
      metrics: string[];
    }[];
    identityDeepDive: {
      pill: string;
      title: string;
      desc: string;
      bullet1: string;
      bullet2: string;
      bullet3: string;
      diagramLabel: string;
    };
    relationshipsDeepDive: {
      pill: string;
      title: string;
      desc: string;
    };
    integrationOverview: {
      pill: string;
      title: string;
      desc: string;
      linkText: string;
    };
    communityOverview: {
      pill: string;
      title: string;
      desc: string;
      linkText: string;
    };
  };
  cta: {
    pill: string;
    title: string;
    description: string;
    roles: {
      adopters: { title: string; desc: string };
      shelters: { title: string; desc: string };
      vets: { title: string; desc: string };
    };
    button: string;
  };
  regional: RegionalContent;
}

const baseEn: Omit<Dictionary, 'locale' | 'regional'> = {
  dir: 'ltr',
  meta: {
    title: 'Anima Unity — An Operating System for Animal Welfare',
    description: 'Connecting animal identity, lifelong relationships, digital medical records, and community action into one living ecosystem.',
  },
  nav: {
    ecosystem: 'Ecosystem',
    identity: 'Identity',
    relationships: 'Relationships',
    integration: 'Integration',
    community: 'Community',
    login: 'Login',
    explore: 'Explore Platform',
  },
  hero: {
    pill: 'An Operating System for Animal Welfare',
    titleLead: 'Every Animal Deserves a',
    titleHighlight: 'Connected',
    titleEnd: 'Life.',
    description: 'Anima Unity connects animal identity, lifelong relationships, digital medical records, and community action into one living ecosystem.',
    ctaPrimary: 'Explore Ecosystem',
    ctaSecondary: 'How It Works',
    pillars: {
      identity: 'Persistent Profile',
      relationships: 'Guardianship',
      integration: 'Physical + Digital',
      community: 'Collective Action',
    },
    tagPreview: {
      header: 'Digital Pet Tag Preview',
      verified: 'VERIFIED',
      status: 'Ecosystem Status: Connected',
      continuity: 'Continuity Active',
      linkedGuardian: 'Linked to Guardian:',
    },
  },
  problem: {
    pill: 'The Structural Challenge',
    title: 'Animals Live Across Disconnected Systems.',
    description: 'Paper records get lost. Shelters, veterinary clinics, and guardians operate in silos. When an animal changes hands, its history vanishes.',
    cards: [
      {
        title: 'Fragmented Records',
        desc: 'Medical charts stay trapped in single clinics. Vaccinations are repeated unnecessarily because past history is lost.',
      },
      {
        title: 'Anonymous Stray Status',
        desc: 'Without physical-to-digital tags, lost family pets are mistaken for feral strays, delaying reunification.',
      },
      {
        title: 'Broken Adoption Threads',
        desc: 'Shelters lose visibility once an animal is adopted, leaving no safety net or lifelong welfare tracking.',
      },
    ],
  },
  features: {
    architecturePill: 'The Architecture',
    architectureTitle: 'One Connected Ecosystem.',
    architectureDesc: 'Anima Unity brings four vital systems together into a singular, continuous operating loop.',
    pillarsData: [
      {
        id: 'identity',
        title: '01. Identity System',
        headline: 'A Persistent Identity That Outlives Lost Records.',
        description: 'Every animal receives a tamper-proof digital profile tied to a physical QR tag. Medical history, vaccinations, and guardian data remain intact across lifespan transitions.',
        metrics: ['QR-Enabled Physical Tags', 'Medical History Log', 'Public Verified Profile'],
      },
      {
        id: 'relationships',
        title: '02. Relationship System',
        headline: 'Connecting Animals to the People Who Care for Them.',
        description: 'Adoption isn’t a one-time transaction; it’s a lifelong guardianship bond. Track ownership transfers, foster histories, and verified adoption agreements in one legal thread.',
        metrics: ['Digital Adoption Contracts', 'Guardianship History', 'Transfer Verification'],
      },
      {
        id: 'integration',
        title: '03. Integration System',
        headline: 'Physical Tag Meets Digital Infrastructure.',
        description: 'Scanning a pet’s physical tag immediately renders vital public info, emergency contacts, and medical alerts—allowing rescuers and clinics to act without delay.',
        metrics: ['Instant Scan Resolution', 'Clinic RME Sync', 'Emergency SOS Routing'],
      },
      {
        id: 'community',
        title: '04. Community System',
        headline: 'A Network of Rescuers, Vets, and Guardians.',
        description: 'Local animal welfare depends on collective vigilance. Broadcast lost reports, coordinate community feeding, and audit shelter contributions in real-time.',
        metrics: ['Geofenced Incident Alert', 'Verified Shelter Funding', 'Collective Welfare Network'],
      },
    ],
    identityDeepDive: {
      pill: '01 / Identity System',
      title: 'Every Animal Has a Story. Give It an Identity That Stays.',
      desc: 'Paper health cards get lost and tags wear out. Anima Unity provisions a persistent digital identity that bridges physical tags with encrypted online records.',
      bullet1: 'QR-enabled physical pet tags linked directly to public profile.',
      bullet2: 'Immutable vaccination & medical history log for clinics.',
      bullet3: 'Privacy-first contact routing during loss or emergencies.',
      diagramLabel: 'Physical ↔ Digital',
    },
    relationshipsDeepDive: {
      pill: '02 / Relationship System',
      title: 'Identity Connects Animals to the People Who Care for Them.',
      desc: 'We move beyond basic ownership lists. Anima Unity honors the complete relationship history between animals, adopters, rescuers, and veterinary caretakers.',
    },
    integrationOverview: {
      pill: '03 / Integration',
      title: 'One Identity. Connected Wherever Life Happens.',
      desc: 'From veterinary clinics using SATUSEHAT FHIR RME standards to public rescuers scanning lost tags on street corners, physical and digital worlds align seamlessly.',
      linkText: 'Learn about QR Tag Integration',
    },
    communityOverview: {
      pill: '04 / Community',
      title: 'Technology Connects the System. Community Gives It Meaning.',
      desc: 'Empower local rescuers, transparent shelter donations via Midtrans, and geofenced incident reports to foster collective animal welfare action.',
      linkText: 'Join Community Network',
    },
  },
  cta: {
    pill: 'Begin Connection',
    title: 'Build a Better Connected Life for Every Animal.',
    description: 'Identity creates continuity. Relationships create care. Community creates change. Join the ecosystem shaping animal welfare across Southeast Asia and beyond.',
    roles: {
      adopters: {
        title: 'For Adopters & Guardians',
        desc: 'Register your companion, receive a QR identity tag, and maintain continuous digital health records.',
      },
      shelters: {
        title: 'For Shelters & Rescuers',
        desc: 'Streamline animal intake, issue digital adoption contracts, and accept transparent donations.',
      },
      vets: {
        title: 'For Vets & Clinics',
        desc: 'Verify credentials, digitize RME outpatient records, and sync with SATUSEHAT standards.',
      },
    },
    button: 'Join Anima Unity Ecosystem',
  },
};

const baseId: Omit<Dictionary, 'locale' | 'regional'> = {
  dir: 'ltr',
  meta: {
    title: 'Anima Unity — Sistem Operasi Kesejahteraan Hewan',
    description: 'Menghubungkan identitas hewan, hubungan seumur hidup, rekam medis digital, dan aksi komunitas dalam satu ekosistem terpadu.',
  },
  nav: {
    ecosystem: 'Ekosistem',
    identity: 'Identitas',
    relationships: 'Hubungan',
    integration: 'Integrasi',
    community: 'Komunitas',
    login: 'Masuk',
    explore: 'Jelajahi Platform',
  },
  hero: {
    pill: 'Sistem Operasi Kesejahteraan Hewan',
    titleLead: 'Setiap Hewan Berhak Memiliki Kehidupan yang',
    titleHighlight: 'Terhubung.',
    titleEnd: '',
    description: 'Anima Unity menghubungkan identitas hewan, hubungan seumur hidup, rekam medis digital, dan aksi komunitas menjadi satu ekosistem yang hidup.',
    ctaPrimary: 'Jelajahi Ekosistem',
    ctaSecondary: 'Cara Kerja',
    pillars: {
      identity: 'Profil Permanen',
      relationships: 'Wali & Pengasuh',
      integration: 'Fisik + Digital',
      community: 'Aksi Bersama',
    },
    tagPreview: {
      header: 'Pratinjau Tag Digital Pet',
      verified: 'TERVERIFIKASI',
      status: 'Status Ekosistem: Terhubung',
      continuity: 'Kontinuitas Aktif',
      linkedGuardian: 'Terhubung ke Wali:',
    },
  },
  problem: {
    pill: 'Tantangan Struktural',
    title: 'Hewan Hidup dalam Sistem yang Terpisah.',
    description: 'Catatan kertas sering hilang. Selter, klinik dokter hewan, dan wali bekerja secara terisolasi. Saat hewan berpindah tangan, riwayatnya hilang.',
    cards: [
      {
        title: 'Rekam Medis Terfragmentasi',
        desc: 'Catatan medis terjebak di satu klinik. Vaksinasi sering diulang tanpa perlu karena riwayat masa lalu hilang.',
      },
      {
        title: 'Status Hewan Liar Tanpa Identitas',
        desc: 'Tanpa tag fisik-ke-digital, hewan peliharaan yang hilang sering dikira hewan liar, memperlambat reunifikasi.',
      },
      {
        title: 'Putusnya Jejak Adopsi',
        desc: 'Selter kehilangan visibilitas setelah hewan diadopsi, tanpa ada jaring pengaman atau pemantauan kesejahteraan seumur hidup.',
      },
    ],
  },
  features: {
    architecturePill: 'Arsitektur',
    architectureTitle: 'Satu Ekosistem yang Terhubung.',
    architectureDesc: 'Anima Unity menyatukan empat sistem penting ke dalam satu siklus operasional yang berkelanjutan.',
    pillarsData: [
      {
        id: 'identity',
        title: '01. Sistem Identitas',
        headline: 'Identitas Permanen yang Bertahan Melebihi Catatan yang Hilang.',
        description: 'Setiap hewan menerima profil digital anti-rusak yang terikat pada tag QR fisik. Riwayat medis, vaksinasi, dan data wali tetap utuh di setiap transisi kehidupan.',
        metrics: ['Tag Fisik Berbasis QR', 'Log Riwayat Medis', 'Profil Publik Terverifikasi'],
      },
      {
        id: 'relationships',
        title: '02. Sistem Hubungan',
        headline: 'Menghubungkan Hewan dengan Orang yang Menyayanginya.',
        description: 'Adopsi bukanlah transaksi sekali jalan; ini adalah ikatan perwalian seumur hidup. Lacak perpindahan kepemilikan, riwayat pengasuhan, dan perjanjian adopsi dalam satu alur.',
        metrics: ['Kontrak Adopsi Digital', 'Riwayat Perwalian', 'Verifikasi Perpindahan'],
      },
      {
        id: 'integration',
        title: '03. Sistem Integrasi',
        headline: 'Tag Fisik Bertemu Infrastruktur Digital.',
        description: 'Memindai tag fisik hewan secara instan menampilkan info publik penting, kontak darurat, dan peringatan medis—memungkinkan penyelamat & klinik bertindak cepat.',
        metrics: ['Resolusi Pemindaian Instan', 'Sinkronisasi RME Klinik', 'Rute SOS Darurat'],
      },
      {
        id: 'community',
        title: '04. Sistem Komunitas',
        headline: 'Jaringan Penyelamat, Dokter Hewan, dan Wali.',
        description: 'Kesejahteraan hewan lokal bergantung pada kewaspadaan kolektif. Siarkan laporan hewan hilang, koordinasikan pemberian makan, dan audit kontribusi selter secara real-time.',
        metrics: ['Peringatan Insiden Geofenced', 'Pendanaan Selter Terverifikasi', 'Jaringan Kesejahteraan Kolektif'],
      },
    ],
    identityDeepDive: {
      pill: '01 / Sistem Identitas',
      title: 'Setiap Hewan Punya Cerita. Berikan Identitas yang Abadi.',
      desc: 'Kartu kesehatan kertas mudah hilang dan tag aus. Anima Unity menyediakan identitas digital permanen yang menjembatani tag fisik dengan catatan online terenkripsi.',
      bullet1: 'Tag fisik hewan ber-QR yang terhubung langsung ke profil publik.',
      bullet2: 'Log riwayat medis & vaksinasi yang aman untuk klinik.',
      bullet3: 'Rute kontak mengutamakan privasi saat darurat atau hilang.',
      diagramLabel: 'Fisik ↔ Digital',
    },
    relationshipsDeepDive: {
      pill: '02 / Sistem Hubungan',
      title: 'Identitas Menghubungkan Hewan dengan Orang yang Peduli.',
      desc: 'Kami melangkah lebih jauh dari sekadar daftar kepemilikan. Anima Unity menghargai riwayat hubungan lengkap antara hewan, adopter, penyelamat, dan perawat hewan.',
    },
    integrationOverview: {
      pill: '03 / Integrasi',
      title: 'Satu Identitas. Terhubung di Mana Saja Kehidupan Terjadi.',
      desc: 'Dari klinik hewan yang menggunakan standar SATUSEHAT FHIR RME hingga penyelamat publik yang memindai tag di jalan, dunia fisik dan digital selaras sempurna.',
      linkText: 'Pelajari Integrasi Tag QR',
    },
    communityOverview: {
      pill: '04 / Komunitas',
      title: 'Teknologi Menghubungkan Sistem. Komunitas Memberikan Makna.',
      desc: 'Berdayakan penyelamat lokal, donasi selter transparan via Midtrans, dan laporan insiden berbasis lokasi untuk aksi kesejahteraan hewan bersama.',
      linkText: 'Bergabung dengan Jaringan Komunitas',
    },
  },
  cta: {
    pill: 'Mulai Terhubung',
    title: 'Bangun Kehidupan Terhubung yang Lebih Baik untuk Setiap Hewan.',
    description: 'Identitas menciptakan kontinuitas. Hubungan menciptakan kepedulian. Komunitas menciptakan perubahan. Bergabunglah dengan ekosistem kesejahteraan hewan.',
    roles: {
      adopters: {
        title: 'Untuk Adopter & Wali',
        desc: 'Daftarkan hewan peliharaan, dapatkan tag ID QR, dan kelola rekam medis digital secara berkelanjutan.',
      },
      shelters: {
        title: 'Untuk Selter & Penyelamat',
        desc: 'Sederhanakan penerimaan hewan, terbitkan kontrak adopsi digital, dan terima donasi transparan.',
      },
      vets: {
        title: 'Untuk Dokter Hewan & Klinik',
        desc: 'Verifikasi kredensial SIP, digitalkan rekam medis RME, dan selaraskan dengan standar SATUSEHAT.',
      },
    },
    button: 'Bergabung dengan Ekosistem Anima Unity',
  },
};

const regionalID: RegionalContent = {
  regionName: 'Indonesia',
  currency: 'IDR',
  dateFormat: 'DD/MM/YYYY',
  numberFormat: 'dot',
  partnerCount: 180,
  featuredStory: {
    id: '081',
    location: 'Jakarta',
    badge: 'REUNIFIKASI DALAM 3 JAM',
    quote: '"Milo kehilangan tagnya, tetapi profil QR tetap terhubung dengan rekam klinisnya."',
    body: 'Ketika Milo terlepas saat hujan deras, penyelamat komunitas memindai tag fisik Anima Unity. Sistem langsung memberi tahu walinya sekaligus mengarahkan riwayat alergi darurat ke klinik terdekat.',
    entity: 'Wali: Budi S.',
    type: 'Kucing Domestik',
    imageUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=800&auto=format&fit=crop',
  },
};

const regionalUS: RegionalContent = {
  regionName: 'United States',
  currency: 'USD',
  dateFormat: 'MM/DD/YYYY',
  numberFormat: 'comma',
  partnerCount: 420,
  featuredStory: {
    id: '204',
    location: 'Austin, TX',
    badge: 'TRANS-STATE RECOVERY',
    quote: '"Cross-jurisdictional records allowed us to verify continuous vaccination history instantly."',
    body: 'When Charlie was transported from a rural shelter, his digital identity enabled seamless intake at the central sanctuary with full immutable health logs.',
    entity: 'Guardian: Sarah M.',
    type: 'Golden Retriever',
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=800&auto=format&fit=crop',
  },
};

const regionalGB: RegionalContent = {
  regionName: 'United Kingdom',
  currency: 'GBP',
  dateFormat: 'DD/MM/YYYY',
  numberFormat: 'comma',
  partnerCount: 290,
  featuredStory: {
    id: '312',
    location: 'Bristol',
    badge: 'VERIFIED CHARITY INTAKE',
    quote: '"Microchip cross-referencing and QR tags made compliance seamless across our centers."',
    body: 'Bristol Animal Trust streamlined shelter registration and digital adoption agreements, completely replacing manual paper audits.',
    entity: 'Trust Director: Oliver H.',
    type: 'Rescue Partnership',
    imageUrl: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=800&auto=format&fit=crop',
  },
};

export const dictionaries: Record<LocaleCode, Dictionary> = {
  'id-ID': { ...baseId, locale: 'id-ID', regional: regionalID },
  'id-US': { ...baseId, locale: 'id-US', regional: regionalUS },
  'id-GB': { ...baseId, locale: 'id-GB', regional: regionalGB },
  'en-ID': { ...baseEn, locale: 'en-ID', regional: regionalID },
  'en-US': { ...baseEn, locale: 'en-US', regional: regionalUS },
  'en-GB': { ...baseEn, locale: 'en-GB', regional: regionalGB },
};

export function getDictionary(locale: string): Dictionary {
  if (locale in dictionaries) {
    return dictionaries[locale as LocaleCode];
  }
  const lang = locale.split('-')[0];
  const matchedLocale = Object.keys(dictionaries).find((key) => key.startsWith(lang));
  return dictionaries[(matchedLocale as LocaleCode) || 'en-US'];
}
