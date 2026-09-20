export type LocaleCode = 'id-ID' | 'en-ID' | 'en-US' | 'en-GB';

export interface Dictionary {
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
    nodeDescriptions: {
      identity: string;
      relationships: string;
      integration: string;
      community: string;
    };
    artifact: {
      tagLabel: string;
      tagId: string;
      species: string;
      name: string;
      guardianLabel: string;
      guardianName: string;
      verifiedState: string;
    };
  };
  ecosystem: {
    eyebrow: string;
    title: string;
    description: string;
    identity: {
      label: string;
      title: string;
      description: string;
    };
    relationship: {
      label: string;
      title: string;
      description: string;
      connectorLabel: string;
    };
    integration: {
      label: string;
      title: string;
      description: string;
      connectorLabel: string;
    };
    community: {
      label: string;
      title: string;
      description: string;
      connectorLabel: string;
    };
    continuity: {
      label: string;
      statement: string;
    };
  };
  problem: {
    pill: string;
    title: string;
    description: string;
    cards: Array<{ title: string; desc: string }>;
  };
  features: {
    architecturePill: string;
    architectureTitle: string;
    architectureDesc: string;
    pillarsData: Array<{
      id: 'identity' | 'relationships' | 'integration' | 'community';
      title: string;
      headline: string;
      description: string;
      metrics: string[];
    }>;
    identityDeepDive: {
      pill: string;
      title: string;
      titleHighlight?: string;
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
  regional: {
    regionName: string;
    currency: string;
    partnerCount: number;
    featuredStory: {
      quote: string;
      body: string;
      entity: string;
      type: string;
      badge: string;
    };
  };
}

export const dictionaries: Record<LocaleCode, Dictionary> = {
  'id-ID': {
    meta: {
      title: 'Anima Unity — Sistem Operasi Kesejahteraan Hewan',
      description: 'Menghubungkan identitas fisik, perwalian hukum, rekam medis, dan jaringan penyelamatan komunitas dalam satu sistem seumur hidup.',
    },
    nav: {
      ecosystem: 'Ekosistem',
      identity: 'Identitas',
      relationships: 'Hubungan',
      integration: 'Integrasi',
      community: 'Komunitas',
      login: 'Masuk',
      explore: 'Jelajahi Portal',
    },
    hero: {
      pill: '01 // ANIMA UNITY OPERATING SYSTEM',
      titleLead: 'Setiap Hewan',
      titleHighlight: 'Berhak Atas',
      titleEnd: 'Kehidupan Terhubung.',
      description: 'Menghubungkan identitas fisik, perwalian hukum, rekam medis selter dan klinik, serta jaringan penyelamatan komunitas dalam satu sistem seumur hidup yang berkelanjutan.',
      ctaPrimary: 'Jelajahi Ekosistem',
      ctaSecondary: 'Topologi Sistem',
      pillars: {
        identity: 'Identitas Hewan',
        relationships: 'Perwalian',
        integration: 'Rekam Medis & Klinik',
        community: 'Jaringan Penyelamatan',
      },
      nodeDescriptions: {
        identity: 'Tag QR Fisik + Paspor Digital',
        relationships: 'Kontrak Adopsi & Tanggung Jawab',
        integration: 'Rekam Kesehatan & Riwayat Klinik',
        community: 'Respon Darurat & Komunitas Lokal',
      },
      artifact: {
        tagLabel: 'ANIMA TAG',
        tagId: '#AU-2026-8801',
        species: 'Kucing (Domestic Shorthair)',
        name: 'Luna',
        guardianLabel: 'Wali Terhubung',
        guardianName: 'Sarah Mansoor',
        verifiedState: 'Terverifikasi',
      },
    },
    ecosystem: {
      eyebrow: '02 // ARSITEKTUR EKOSISTEM',
      title: 'Satu Identitas. Kehidupan Terhubung.',
      description: 'Anima Unity menjaga kontinuitas kehidupan hewan dengan mengikat perwalian, rekam medis, dan aksi komunitas pada satu identitas persisten yang sama.',
      identity: {
        label: 'POROS IDENTITAS',
        title: 'Identitas Hewan Persisten',
        description: 'Tag QR fisik dan paspor digital yang menjadi jangkar tunggal konteks informasi hewan.',
      },
      relationship: {
        label: 'SUBSISTEM 01',
        title: 'Perwalian & Adopsi',
        description: 'Mencatat riwayat pengasuh, rekam perwalian, dan perjanjian adopsi saat hewan berpindah tangan.',
        connectorLabel: 'Terhubung Melalui Riwayat Perwalian',
      },
      integration: {
        label: 'SUBSISTEM 02',
        title: 'Ekosistem Perawatan Medis',
        description: 'Menghubungkan catatan medis klinik, riwayat vaksinasi, dan perawatan kesehatan langsung ke paspor digital.',
        connectorLabel: 'Terhubung Melalui Rekam Kesehatan',
      },
      community: {
        label: 'SUBSISTEM 03',
        title: 'Jaringan & Aksi Komunitas',
        description: 'Mengubah keterhubungan teknis menjadi empati, dukungan selter lokal, dan koordinasi pencarian hewan.',
        connectorLabel: 'Terhubung Melalui Aksi Bersama',
      },
      continuity: {
        label: 'PROPERTI SISTEM // KONTINUITAS',
        statement: 'Kontinuitas bukanlah modul tambahan. Ia adalah keadaan di mana identitas, perwalian, rekam medis, dan komunitas tetap terikat tanpa terputus sepanjang usia hewan.',
      },
    },
    problem: {
      pill: 'TANTANGAN STRUKTURAL',
      title: 'Sistem Kesejahteraan Hewan Saat Ini Terfragmentasi.',
      description: 'Rekam medis tersimpan terpisah di klinik, riwayat adopsi hilang saat hewan berpindah tangan, dan tag identitas fisik seringkali terputus dari informasi digital.',
      cards: [
        { title: 'Isolasi Data Medis', desc: 'Riwayat vaksinasi dan rekam medis medis seringkali hilang saat berpindah klinik atau adopter.' },
        { title: 'Identitas Terputus', desc: 'Tag fisik tanpa ekosistem digital tidak mampu membuktikan status perwalian yang sah.' },
        { title: 'Respon Komunitas Lambat', desc: 'Laporan hewan hilang dan kasus darurat tersebar tanpa koordinasi terpusat.' },
      ],
    },
    features: {
      architecturePill: 'ARSITEKTUR EKOSISTEM',
      architectureTitle: 'Empat Pilar Kontinuitas Seumur Hidup.',
      architectureDesc: 'Anima Unity bukan sekadar aplikasi, melainkan platform terintegrasi yang menghubungkan seluruh pemangku kepentingan.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITAS',
          headline: 'Tag Identitas Fisik Berkemampuan Digital.',
          description: 'Identitas unik seumur hidup yang menghubungkan fisik hewan dengan paspor digital yang dapat diverifikasi kapan saja.',
          metrics: ['Tag QR Fisik Tahan Cuaca', 'Paspor Digital Terenkripsi', 'Pencatatan ID Tunggal'],
        },
        {
          id: 'relationships',
          title: '02. HUBUNGAN',
          headline: 'Kontrak Perwalian & Adopsi yang Sah.',
          description: 'Mencatat rantai perwalian dari selter ke adopter secara transparan, menjaga tanggung jawab kesejahteraan hewan.',
          metrics: ['Perjanjian Adopsi Digital', 'Audit Rantai Perwalian', 'Konfirmasi Hak Pemilik'],
        },
        {
          id: 'integration',
          title: '03. INTEGRASI',
          headline: 'Sinkronisasi Rekam Medis Dokter & Klinik.',
          description: 'Klinik dan selter dapat memperbarui rekam medis, vaksinasi, dan riwayat perawatan dalam satu paspor terpadu.',
          metrics: ['Integrasi Sistem Klinik', 'Riwayat Vaksinasi Terkonfirmasi', 'Jadwal Perawatan Rutin'],
        },
        {
          id: 'community',
          title: '04. KOMUNITAS',
          headline: 'Jaringan Respon Cepat & Laporan Darurat.',
          description: 'Menghubungkan masyarakat, selter lokal, dan relawan untuk merespons kasus darurat dan kehilangan secara cepat.',
          metrics: ['Peringatan Darurat Geofenced', 'Laporan Kehilangan Terverifikasi', 'Dukungan Komunitas Lokal'],
        },
      ],
      identityDeepDive: {
        pill: 'IDENTITAS FISIK & DIGITAL',
        title: 'Dari Tag Fisik ke Paspor Digital Terverifikasi.',
        titleHighlight: 'Satu Identitas',
        desc: 'Tag fisik Anima Unity terikat secara aman pada profil digital hewan. Saat dipindai, sistem langsung menyingkap status perwalian dan riwayat penting.',
        bullet1: 'Dapat dipindai oleh publik tanpa aplikasi khusus.',
        bullet2: 'Informasi sensitif terlindungi dengan hak akses berbasis peran.',
        bullet3: 'Diakui oleh jaringan klinik dan selter mitra.',
        diagramLabel: 'Simulasi Pemindaian Tag',
      },
      relationshipsDeepDive: {
        pill: 'KONTINUITAS PERWALIAN',
        title: 'Melacak Tanggung Jawab Seumur Hidup.',
        desc: 'Hubungan antara manusia dan hewan bukan sekadar kepemilikan sementara. Anima Unity memastikan kontrak adopsi dan catatan perwalian tetap terhubung.',
      },
      integrationOverview: {
        pill: 'INTEGRASI KLINIK',
        title: 'Rekam Medis Terpadu Tanpa Hambatan.',
        desc: 'Dokter hewan dan selter dapat langsung memperbarui status kesehatan hewan tanpa harus membuat berkas fisik baru.',
        linkText: 'Pelajari Integrasi Klinik',
      },
      communityOverview: {
        pill: 'JARINGAN KOMUNITAS',
        title: 'Aksi Bersama untuk Kesejahteraan Hewan.',
        desc: 'Komunitas lokal saling terhubung untuk membantu pencarian hewan hilang dan koordinasi bantuan selter.',
        linkText: 'Bergabung dengan Jaringan',
      },
    },
    cta: {
      pill: 'BERGABUNG DENGAN EKOSISTEM',
      title: 'Mulai Bangun Kehidupan Terhubung Hari Ini.',
      description: 'Pilih peran Anda dalam ekosistem Anima Unity dan jadilah bagian dari perubahan kesejahteraan hewan.',
      roles: {
        adopters: { title: 'Adopter & Pemilik', desc: 'Dapatkan paspor digital dan jaga keamanan hewan kesayangan Anda.' },
        shelters: { title: 'Selter & Rescue', desc: 'Kelola proses adopsi dan riwayat hewan secara digital dan terstruktur.' },
        vets: { title: 'Dokter Hewan & Klinik', desc: 'Integrasikan rekam medis klinik langsung ke paspor digital pasien.' },
      },
      button: 'Daftar Sekarang',
    },
    regional: {
      regionName: 'Indonesia',
      currency: 'IDR',
      partnerCount: 48,
      featuredStory: {
        quote: 'Dengan Anima Unity, setiap hewan yang diarsip dari selter kami memiliki kepastian riwayat medis dan adopsi.',
        body: 'Selter mitra di Jakarta menggunakan platform ini untuk memastikan transparansi lengkap kepada setiap adopter baru.',
        entity: 'Jakarta Animal Welfare Alliance',
        type: 'Mitra Selter',
        badge: 'KISAH LOKAL',
      },
    },
  },
  'en-ID': {
    meta: {
      title: 'Anima Unity — Animal Welfare Operating System',
      description: 'Connecting physical identity, legal guardianship, medical records, and community rescue networks into a single lifelong system.',
    },
    nav: {
      ecosystem: 'Ecosystem',
      identity: 'Identity',
      relationships: 'Relationships',
      integration: 'Integration',
      community: 'Community',
      login: 'Sign In',
      explore: 'Explore Portal',
    },
    hero: {
      pill: '01 // ANIMA UNITY OPERATING SYSTEM',
      titleLead: 'Every Animal',
      titleHighlight: 'Deserves A',
      titleEnd: 'Connected Life.',
      description: 'Connecting physical identity, legal guardianship, shelter & clinic medical logs, and community rescue networks into a single continuous lifelong system.',
      ctaPrimary: 'Explore Ecosystem',
      ctaSecondary: 'System Topology',
      pillars: {
        identity: 'Animal Identity',
        relationships: 'Guardianship',
        integration: 'Medical & Clinic Care',
        community: 'Rescue Network',
      },
      nodeDescriptions: {
        identity: 'Physical QR Tag + Digital Passport',
        relationships: 'Adoption Agreement & Responsibility',
        integration: 'Health Records & Clinic History',
        community: 'Emergency Response & Local Welfare',
      },
      artifact: {
        tagLabel: 'ANIMA TAG',
        tagId: '#AU-2026-8801',
        species: 'Feline (Domestic Shorthair)',
        name: 'Luna',
        guardianLabel: 'Linked Guardian',
        guardianName: 'Sarah Mansoor',
        verifiedState: 'Verified',
      },
    },
    ecosystem: {
      eyebrow: '02 // ECOSYSTEM ARCHITECTURE',
      title: 'One Identity. Connected Life.',
      description: 'Anima Unity preserves lifelong animal welfare by binding guardianship, care records, and community action to a single persistent identity.',
      identity: {
        label: 'IDENTITY ANCHOR',
        title: 'Persistent Animal Identity',
        description: 'Physical QR tag and digital passport serving as the unified anchor for animal context.',
      },
      relationship: {
        label: 'SUBSYSTEM 01',
        title: 'Guardianship & Adoption',
        description: 'Documents caregiver history, guardianship records, and adoption agreements across ownership changes.',
        connectorLabel: 'Connected Through Guardianship History',
      },
      integration: {
        label: 'SUBSYSTEM 02',
        title: 'Connected Care Ecosystem',
        description: 'Links clinical records, vaccination logs, and health history directly to the animal passport.',
        connectorLabel: 'Connected Through Health Records',
      },
      community: {
        label: 'SUBSYSTEM 03',
        title: 'Community & Collective Action',
        description: 'Turns technical connectedness into shared empathy, local shelter support, and coordinated rescue response.',
        connectorLabel: 'Connected Through Shared Action',
      },
      continuity: {
        label: 'SYSTEM PROPERTY // CONTINUITY',
        statement: 'Continuity is not a feature module. It is the persistent state preserved when identity, guardianship, care, and community remain bound throughout an animal\'s lifetime.',
      },
    },
    problem: {
      pill: 'STRUCTURAL CHALLENGE',
      title: 'Current Animal Welfare Systems Are Fragmented.',
      description: 'Medical history lives in isolated clinic databases, adoption records break when animals change homes, and physical tags lack digital ecosystem continuity.',
      cards: [
        { title: 'Isolated Medical Data', desc: 'Vaccination and medical records are frequently lost during ownership transfers.' },
        { title: 'Broken Identity', desc: 'Physical tags without digital backing fail to verify valid guardianship status.' },
        { title: 'Slow Community Response', desc: 'Lost pet reports and welfare alerts are scattered across uncoordinated platforms.' },
      ],
    },
    features: {
      architecturePill: 'ECOSYSTEM ARCHITECTURE',
      architectureTitle: 'Four Pillars of Lifelong Continuity.',
      architectureDesc: 'Anima Unity is an integrated operating system connecting all animal welfare stakeholders.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITY',
          headline: 'Digitally-Enabled Physical Tag Identity.',
          description: 'A lifelong unique identity linking physical animal tags to verifiable digital passports.',
          metrics: ['Weatherproof Physical QR Tag', 'Encrypted Digital Passport', 'Unified Entity Identifier'],
        },
        {
          id: 'relationships',
          title: '02. RELATIONSHIPS',
          headline: 'Verifiable Adoption & Guardianship Contracts.',
          description: 'Tracks guardianship from shelters to adopters with full transparency and welfare accountability.',
          metrics: ['Digital Adoption Agreement', 'Guardianship Audit Chain', 'Ownership Confirmation'],
        },
        {
          id: 'integration',
          title: '03. INTEGRATION',
          headline: 'Veterinary & Clinical Record Synchronization.',
          description: 'Clinics and shelters update health status, vaccinations, and treatment history in one passport.',
          metrics: ['Clinic System Integration', 'Confirmed Vaccination History', 'Routine Care Scheduling'],
        },
        {
          id: 'community',
          title: '04. COMMUNITY',
          headline: 'Rapid Emergency Response & Community Network.',
          description: 'Connects citizens, local shelters, and volunteers for fast coordination in lost pet cases.',
          metrics: ['Geofenced Emergency Alerts', 'Verified Lost Reports', 'Local Community Support'],
        },
      ],
      identityDeepDive: {
        pill: 'PHYSICAL & DIGITAL IDENTITY',
        title: 'From Physical Tag to Verified Digital Passport.',
        titleHighlight: 'One Identity',
        desc: 'Anima Unity physical tags link securely to animal digital profiles, revealing guardianship and vital history upon scan.',
        bullet1: 'Scannable by anyone without special software.',
        bullet2: 'Sensitive info protected by role-based privacy controls.',
        bullet3: 'Recognized by partner clinics and shelters.',
        diagramLabel: 'Tag Scan Simulation',
      },
      relationshipsDeepDive: {
        pill: 'GUARDIANSHIP CONTINUITY',
        title: 'Tracking Lifelong Responsibility.',
        desc: 'Human-animal relationships are lifelong commitments. Anima Unity keeps agreements and guardianship records connected.',
      },
      integrationOverview: {
        pill: 'CLINIC INTEGRATION',
        title: 'Seamless Unified Medical Records.',
        desc: 'Vets and shelters update health status directly without creating duplicate paper files.',
        linkText: 'Learn Clinic Integration',
      },
      communityOverview: {
        pill: 'COMMUNITY NETWORK',
        title: 'Collective Action for Animal Welfare.',
        desc: 'Local communities unite to recover lost pets and support shelter initiatives.',
        linkText: 'Join Community Network',
      },
    },
    cta: {
      pill: 'JOIN THE ECOSYSTEM',
      title: 'Start Building Connected Lives Today.',
      description: 'Choose your role in Anima Unity and transform animal welfare.',
      roles: {
        adopters: { title: 'Adopters & Guardians', desc: 'Secure digital passports for your beloved companions.' },
        shelters: { title: 'Shelters & Rescues', desc: 'Streamline adoption processes and health records digitally.' },
        vets: { title: 'Veterinarians & Clinics', desc: 'Sync clinical records directly into patient digital passports.' },
      },
      button: 'Get Started Now',
    },
    regional: {
      regionName: 'Indonesia',
      currency: 'IDR',
      partnerCount: 48,
      featuredStory: {
        quote: 'With Anima Unity, every animal adopted from our shelter maintains clear medical and guardianship continuity.',
        body: 'Partner shelters in Jakarta use this platform to ensure complete transparency for every new adopter.',
        entity: 'Jakarta Animal Welfare Alliance',
        type: 'Shelter Partner',
        badge: 'LOCAL STORY',
      },
    },
  },
  'en-US': {
    meta: {
      title: 'Anima Unity — Animal Welfare Operating System',
      description: 'Connecting physical identity, legal guardianship, medical records, and community rescue networks into a single lifelong system.',
    },
    nav: {
      ecosystem: 'Ecosystem',
      identity: 'Identity',
      relationships: 'Relationships',
      integration: 'Integration',
      community: 'Community',
      login: 'Sign In',
      explore: 'Explore Portal',
    },
    hero: {
      pill: '01 // ANIMA UNITY OPERATING SYSTEM',
      titleLead: 'Every Animal',
      titleHighlight: 'Deserves A',
      titleEnd: 'Connected Life.',
      description: 'Connecting physical identity, legal guardianship, shelter & clinic medical logs, and community rescue networks into a single continuous lifelong system.',
      ctaPrimary: 'Explore Ecosystem',
      ctaSecondary: 'System Topology',
      pillars: {
        identity: 'Animal Identity',
        relationships: 'Guardianship',
        integration: 'Medical & Clinic Care',
        community: 'Rescue Network',
      },
      nodeDescriptions: {
        identity: 'Physical QR Tag + Digital Passport',
        relationships: 'Adoption Agreement & Responsibility',
        integration: 'Health Records & Clinic History',
        community: 'Emergency Response & Local Welfare',
      },
      artifact: {
        tagLabel: 'ANIMA TAG',
        tagId: '#AU-2026-8801',
        species: 'Feline (Domestic Shorthair)',
        name: 'Luna',
        guardianLabel: 'Linked Guardian',
        guardianName: 'Sarah Mansoor',
        verifiedState: 'Verified',
      },
    },
    ecosystem: {
      eyebrow: '02 // ECOSYSTEM ARCHITECTURE',
      title: 'One Identity. Connected Life.',
      description: 'Anima Unity preserves lifelong animal welfare by binding guardianship, care records, and community action to a single persistent identity.',
      identity: {
        label: 'IDENTITY ANCHOR',
        title: 'Persistent Animal Identity',
        description: 'Physical QR tag and digital passport serving as the unified anchor for animal context.',
      },
      relationship: {
        label: 'SUBSYSTEM 01',
        title: 'Guardianship & Adoption',
        description: 'Documents caregiver history, guardianship records, and adoption agreements across ownership changes.',
        connectorLabel: 'Connected Through Guardianship History',
      },
      integration: {
        label: 'SUBSYSTEM 02',
        title: 'Connected Care Ecosystem',
        description: 'Links clinical records, vaccination logs, and health history directly to the animal passport.',
        connectorLabel: 'Connected Through Health Records',
      },
      community: {
        label: 'SUBSYSTEM 03',
        title: 'Community & Collective Action',
        description: 'Turns technical connectedness into shared empathy, local shelter support, and coordinated rescue response.',
        connectorLabel: 'Connected Through Shared Action',
      },
      continuity: {
        label: 'SYSTEM PROPERTY // CONTINUITY',
        statement: 'Continuity is not a feature module. It is the persistent state preserved when identity, guardianship, care, and community remain bound throughout an animal\'s lifetime.',
      },
    },
    problem: {
      pill: 'STRUCTURAL CHALLENGE',
      title: 'Current Animal Welfare Systems Are Fragmented.',
      description: 'Medical history lives in isolated clinic databases, adoption records break when animals change homes, and physical tags lack digital ecosystem continuity.',
      cards: [
        { title: 'Isolated Medical Data', desc: 'Vaccination and medical records are frequently lost during ownership transfers.' },
        { title: 'Broken Identity', desc: 'Physical tags without digital backing fail to verify valid guardianship status.' },
        { title: 'Slow Community Response', desc: 'Lost pet reports and welfare alerts are scattered across uncoordinated platforms.' },
      ],
    },
    features: {
      architecturePill: 'ECOSYSTEM ARCHITECTURE',
      architectureTitle: 'Four Pillars of Lifelong Continuity.',
      architectureDesc: 'Anima Unity is an integrated operating system connecting all animal welfare stakeholders.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITY',
          headline: 'Digitally-Enabled Physical Tag Identity.',
          description: 'A lifelong unique identity linking physical animal tags to verifiable digital passports.',
          metrics: ['Weatherproof Physical QR Tag', 'Encrypted Digital Passport', 'Unified Entity Identifier'],
        },
        {
          id: 'relationships',
          title: '02. RELATIONSHIPS',
          headline: 'Verifiable Adoption & Guardianship Contracts.',
          description: 'Tracks guardianship from shelters to adopters with full transparency and welfare accountability.',
          metrics: ['Digital Adoption Agreement', 'Guardianship Audit Chain', 'Ownership Confirmation'],
        },
        {
          id: 'integration',
          title: '03. INTEGRATION',
          headline: 'Veterinary & Clinical Record Synchronization.',
          description: 'Clinics and shelters update health status, vaccinations, and treatment history in one passport.',
          metrics: ['Clinic System Integration', 'Confirmed Vaccination History', 'Routine Care Scheduling'],
        },
        {
          id: 'community',
          title: '04. COMMUNITY',
          headline: 'Rapid Emergency Response & Community Network.',
          description: 'Connects citizens, local shelters, and volunteers for fast coordination in lost pet cases.',
          metrics: ['Geofenced Emergency Alerts', 'Verified Lost Reports', 'Local Community Support'],
        },
      ],
      identityDeepDive: {
        pill: 'PHYSICAL & DIGITAL IDENTITY',
        title: 'From Physical Tag to Verified Digital Passport.',
        titleHighlight: 'One Identity',
        desc: 'Anima Unity physical tags link securely to animal digital profiles, revealing guardianship and vital history upon scan.',
        bullet1: 'Scannable by anyone without special software.',
        bullet2: 'Sensitive info protected by role-based privacy controls.',
        bullet3: 'Recognized by partner clinics and shelters.',
        diagramLabel: 'Tag Scan Simulation',
      },
      relationshipsDeepDive: {
        pill: 'GUARDIANSHIP CONTINUITY',
        title: 'Tracking Lifelong Responsibility.',
        desc: 'Human-animal relationships are lifelong commitments. Anima Unity keeps agreements and guardianship records connected.',
      },
      integrationOverview: {
        pill: 'CLINIC INTEGRATION',
        title: 'Seamless Unified Medical Records.',
        desc: 'Vets and shelters update health status directly without creating duplicate paper files.',
        linkText: 'Learn Clinic Integration',
      },
      communityOverview: {
        pill: 'COMMUNITY NETWORK',
        title: 'Collective Action for Animal Welfare.',
        desc: 'Local communities unite to recover lost pets and support shelter initiatives.',
        linkText: 'Join Community Network',
      },
    },
    cta: {
      pill: 'JOIN THE ECOSYSTEM',
      title: 'Start Building Connected Lives Today.',
      description: 'Choose your role in Anima Unity and transform animal welfare.',
      roles: {
        adopters: { title: 'Adopters & Guardians', desc: 'Secure digital passports for your beloved companions.' },
        shelters: { title: 'Shelters & Rescues', desc: 'Streamline adoption processes and health records digitally.' },
        vets: { title: 'Veterinarians & Clinics', desc: 'Sync clinical records directly into patient digital passports.' },
      },
      button: 'Get Started Now',
    },
    regional: {
      regionName: 'United States',
      currency: 'USD',
      partnerCount: 124,
      featuredStory: {
        quote: 'Anima Unity provides our rescue network with seamless medical and guardianship records across state lines.',
        body: 'Partner rescues use this system to ensure every adopted animal stays connected to their verified care record.',
        entity: 'National Rescue Coalition',
        type: 'Rescue Partner',
        badge: 'FEATURED STORY',
      },
    },
  },
  'en-GB': {
    meta: {
      title: 'Anima Unity — Animal Welfare Operating System',
      description: 'Connecting physical identity, legal guardianship, medical records, and community rescue networks into a single lifelong system.',
    },
    nav: {
      ecosystem: 'Ecosystem',
      identity: 'Identity',
      relationships: 'Relationships',
      integration: 'Integration',
      community: 'Community',
      login: 'Sign In',
      explore: 'Explore Portal',
    },
    hero: {
      pill: '01 // ANIMA UNITY OPERATING SYSTEM',
      titleLead: 'Every Animal',
      titleHighlight: 'Deserves A',
      titleEnd: 'Connected Life.',
      description: 'Connecting physical identity, legal guardianship, shelter & clinic medical logs, and community rescue networks into a single continuous lifelong system.',
      ctaPrimary: 'Explore Ecosystem',
      ctaSecondary: 'System Topology',
      pillars: {
        identity: 'Animal Identity',
        relationships: 'Guardianship',
        integration: 'Medical & Clinic Care',
        community: 'Rescue Network',
      },
      nodeDescriptions: {
        identity: 'Physical QR Tag + Digital Passport',
        relationships: 'Adoption Agreement & Responsibility',
        integration: 'Health Records & Clinic History',
        community: 'Emergency Response & Local Welfare',
      },
      artifact: {
        tagLabel: 'ANIMA TAG',
        tagId: '#AU-2026-8801',
        species: 'Feline (Domestic Shorthair)',
        name: 'Luna',
        guardianLabel: 'Linked Guardian',
        guardianName: 'Sarah Mansoor',
        verifiedState: 'Verified',
      },
    },
    ecosystem: {
      eyebrow: '02 // ECOSYSTEM ARCHITECTURE',
      title: 'One Identity. Connected Life.',
      description: 'Anima Unity preserves lifelong animal welfare by binding guardianship, care records, and community action to a single persistent identity.',
      identity: {
        label: 'IDENTITY ANCHOR',
        title: 'Persistent Animal Identity',
        description: 'Physical QR tag and digital passport serving as the unified anchor for animal context.',
      },
      relationship: {
        label: 'SUBSYSTEM 01',
        title: 'Guardianship & Adoption',
        description: 'Documents caregiver history, guardianship records, and adoption agreements across ownership changes.',
        connectorLabel: 'Connected Through Guardianship History',
      },
      integration: {
        label: 'SUBSYSTEM 02',
        title: 'Connected Care Ecosystem',
        description: 'Links clinical records, vaccination logs, and health history directly to the animal passport.',
        connectorLabel: 'Connected Through Health Records',
      },
      community: {
        label: 'SUBSYSTEM 03',
        title: 'Community & Collective Action',
        description: 'Turns technical connectedness into shared empathy, local shelter support, and coordinated rescue response.',
        connectorLabel: 'Connected Through Shared Action',
      },
      continuity: {
        label: 'SYSTEM PROPERTY // CONTINUITY',
        statement: 'Continuity is not a feature module. It is the persistent state preserved when identity, guardianship, care, and community remain bound throughout an animal\'s lifetime.',
      },
    },
    problem: {
      pill: 'STRUCTURAL CHALLENGE',
      title: 'Current Animal Welfare Systems Are Fragmented.',
      description: 'Medical history lives in isolated clinic databases, adoption records break when animals change homes, and physical tags lack digital ecosystem continuity.',
      cards: [
        { title: 'Isolated Medical Data', desc: 'Vaccination and medical records are frequently lost during ownership transfers.' },
        { title: 'Broken Identity', desc: 'Physical tags without digital backing fail to verify valid guardianship status.' },
        { title: 'Slow Community Response', desc: 'Lost pet reports and welfare alerts are scattered across uncoordinated platforms.' },
      ],
    },
    features: {
      architecturePill: 'ECOSYSTEM ARCHITECTURE',
      architectureTitle: 'Four Pillars of Lifelong Continuity.',
      architectureDesc: 'Anima Unity is an integrated operating system connecting all animal welfare stakeholders.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITY',
          headline: 'Digitally-Enabled Physical Tag Identity.',
          description: 'A lifelong unique identity linking physical animal tags to verifiable digital passports.',
          metrics: ['Weatherproof Physical QR Tag', 'Encrypted Digital Passport', 'Unified Entity Identifier'],
        },
        {
          id: 'relationships',
          title: '02. RELATIONSHIPS',
          headline: 'Verifiable Adoption & Guardianship Contracts.',
          description: 'Tracks guardianship from shelters to adopters with full transparency and welfare accountability.',
          metrics: ['Digital Adoption Agreement', 'Guardianship Audit Chain', 'Ownership Confirmation'],
        },
        {
          id: 'integration',
          title: '03. INTEGRATION',
          headline: 'Veterinary & Clinical Record Synchronization.',
          description: 'Clinics and shelters update health status, vaccinations, and treatment history in one passport.',
          metrics: ['Clinic System Integration', 'Confirmed Vaccination History', 'Routine Care Scheduling'],
        },
        {
          id: 'community',
          title: '04. COMMUNITY',
          headline: 'Rapid Emergency Response & Community Network.',
          description: 'Connects citizens, local shelters, and volunteers for fast coordination in lost pet cases.',
          metrics: ['Geofenced Emergency Alerts', 'Verified Lost Reports', 'Local Community Support'],
        },
      ],
      identityDeepDive: {
        pill: 'PHYSICAL & DIGITAL IDENTITY',
        title: 'From Physical Tag to Verified Digital Passport.',
        titleHighlight: 'One Identity',
        desc: 'Anima Unity physical tags link securely to animal digital profiles, revealing guardianship and vital history upon scan.',
        bullet1: 'Scannable by anyone without special software.',
        bullet2: 'Sensitive info protected by role-based privacy controls.',
        bullet3: 'Recognized by partner clinics and shelters.',
        diagramLabel: 'Tag Scan Simulation',
      },
      relationshipsDeepDive: {
        pill: 'GUARDIANSHIP CONTINUITY',
        title: 'Tracking Lifelong Responsibility.',
        desc: 'Human-animal relationships are lifelong commitments. Anima Unity keeps agreements and guardianship records connected.',
      },
      integrationOverview: {
        pill: 'CLINIC INTEGRATION',
        title: 'Seamless Unified Medical Records.',
        desc: 'Vets and shelters update health status directly without creating duplicate paper files.',
        linkText: 'Learn Clinic Integration',
      },
      communityOverview: {
        pill: 'COMMUNITY NETWORK',
        title: 'Collective Action for Animal Welfare.',
        desc: 'Local communities unite to recover lost pets and support shelter initiatives.',
        linkText: 'Join Community Network',
      },
    },
    cta: {
      pill: 'JOIN THE ECOSYSTEM',
      title: 'Start Building Connected Lives Today.',
      description: 'Choose your role in Anima Unity and transform animal welfare.',
      roles: {
        adopters: { title: 'Adopters & Guardians', desc: 'Secure digital passports for your beloved companions.' },
        shelters: { title: 'Shelters & Rescues', desc: 'Streamline adoption processes and health records digitally.' },
        vets: { title: 'Veterinarians & Clinics', desc: 'Sync clinical records directly into patient digital passports.' },
      },
      button: 'Get Started Now',
    },
    regional: {
      regionName: 'United Kingdom',
      currency: 'GBP',
      partnerCount: 86,
      featuredStory: {
        quote: 'Anima Unity provides our rescue network with seamless medical and guardianship records across regions.',
        body: 'Partner rescues use this system to ensure every adopted animal stays connected to their verified care record.',
        entity: 'UK Animal Welfare Network',
        type: 'Rescue Partner',
        badge: 'FEATURED STORY',
      },
    },
  },
};

export function getDictionary(locale: LocaleCode): Dictionary {
  return dictionaries[locale] || dictionaries['id-ID'] || dictionaries['en-US'];
}
