export type LocaleCode =
  | 'id-ID'
  | 'en-ID'
  | 'en-US'
  | 'en-GB'
  | 'ru-RU'
  | 'zh-CN'
  | 'tr-TR'
  | 'ja-JP'
  | 'ms-MY';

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
    cards: Array<{
      title: string;
      desc: string;
    }>;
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
      adopters: {
        title: string;
        desc: string;
      };
      shelters: {
        title: string;
        desc: string;
      };
      vets: {
        title: string;
        desc: string;
      };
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

const dictionaries: Record<LocaleCode, Dictionary> = {
  'id-ID': {
    meta: {
      title: 'Anima Unity — Ruang Cerita & Perawatan Hewan',
      description:
        'Menghubungkan anabul sama orang-orang, riwayat kesehatan, dan komunitas yang peduli.',
    },
    nav: {
      ecosystem: 'Ekosistem',
      identity: 'Identitas',
      relationships: 'Koneksi',
      integration: 'Perawatan',
      community: 'Komunitas',
      login: 'Masuk',
      explore: 'Jelajahi Anima Unity',
    },
    hero: {
      pill: '01  RUANG TERHUBUNG',
      titleLead: 'Tiap Anabul',
      titleHighlight: 'Punya',
      titleEnd: 'Cerita Sendiri.',
      description:
        'Anima Unity bantu nemenin cerita itu tetap nyambung — dari identitasnya, siapa aja yang nemenin, riwayat medisnya, sampai komunitas di sekitarnya.',
      ctaPrimary: 'Jelajahi Ekosistem',
      ctaSecondary: 'Lihat Cara Kerjanya',
      pillars: {
        identity: 'Identitas Anabul',
        relationships: 'Orang & Koneksi',
        integration: 'Perawatan',
        community: 'Komunitas',
      },
      nodeDescriptions: {
        identity: 'Satu identitas yang gampang dikenali dan dibawa kemana aja.',
        relationships: 'Orang-orang yang pernah dan lagi nemenin perjalanan hidupnya.',
        integration: 'Catatan medis yang rapi, nggak perlu mulai dari awal lagi.',
        community: 'Teman-teman yang siap saling bantu pas dibutuhkan.',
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
      eyebrow: '02  CARA KERJA EKOSISTEM',
      title: 'Satu Anabul, Banyak Teman.',
      description:
        'Hidup anabul itu ketemu sama banyak orang dan tempat. Anima Unity nyatuin semua koneksi ini biar ceritanya tetap lanjut dan aman.',
      identity: {
        label: 'AWAL AWAL',
        title: 'Kenalan Dulu.',
        description:
          'Semua mulai dari identitas. Bukan cuma nama di kalung, tapi pintu awal buat paham siapa dia dan apa yang dia butuhin.',
      },
      relationship: {
        label: 'KONEKSI 01',
        title: 'Siapa Aja Temannya?',
        description:
          'Mulai dari yang nemuin di jalan, yang ngadopsi, rescuer, sampai yang ngerawat harian. Semua punya peran di ceritanya.',
        connectorLabel: 'Terhubung Lewat Riwayat Perwalian',
      },
      integration: {
        label: 'KONEKSI 02',
        title: 'Jaga Kesehatannya.',
        description:
          'Urusan medis itu kontinyu. Riwayat vaksin, sakit, dan perawatan bakal terus ngikutin ke mana pun dia pergi.',
        connectorLabel: 'Terhubung Lewat Catatan Medis',
      },
      community: {
        label: 'KONEKSI 03',
        title: 'Saling Jaga Sekitar.',
        description:
          'Kalau informasinya jelas, bantu juga jadi lebih gampang — buat keluarga, relawan, shelter, sampai vet langganan.',
        connectorLabel: 'Terhubung Lewat Aksi Bareng',
      },
      continuity: {
        label: 'PRINSIP  KONTINUITAS',
        statement:
          'Pas hidup berubah atau pindah tangan, ceritanya nggak harus di-reset dari nol.',
      },
    },
    problem: {
      pill: 'KENAPA KITA BUTUH INI',
      title: 'Cerita Anabul Sering Tersebar & Kehilangan Jejak.',
      description:
        'Catatan medis ada di klinik A, cerita adopsi ada di relawan B, tapi kalungnya polos gitu aja. Pas anabul pindah tangan atau hilang, informasi pentingnya sering ikut hilang.',
      cards: [
        {
          title: 'Data Kepisah-pisah',
          desc:
            'Riwayat sakit, vaksin, sama info penting lainnya kesimpan di tempat terpisah.',
        },
        {
          title: 'Jejak Terputus',
          desc:
            'Pas ganti pengasuh atau tempat tinggal, info perawatan sebelumnya susah dicari lagi.',
        },
        {
          title: 'Bantuan Jadi Bingung',
          desc:
            'Orang yang mau bantu sering nggak tahu riwayat kesehatan atau latar belakangnya.',
        },
      ],
    },
    features: {
      architecturePill: 'EMPAT PILAR UTAMA',
      architectureTitle: 'Bikin Tiap Perjalanan Tetap Nyambung.',
      architectureDesc:
        'Anima Unity gabungin identitas, koneksi, medis, sama komunitas jadi satu kesatuan yang utuh.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITAS',
          headline: 'Satu ID buat Jangka Panjang.',
          description:
            'Identitas jadi titik temu info anabul — biar siapa pun yang ketemu bisa langsung paham kondisi dan kebutuhannya.',
          metrics: ['Tag QR Fisik', 'Profil Digital', 'Identitas Terhubung'],
        },
        {
          id: 'relationships',
          title: '02. KONEKSI',
          headline: 'Karena Anabul Nggak Pernah Sendirian.',
          description:
            'Adopter, fosters, relawan, sama vet punya cerita masing-masing. Gabungan cerita ini ngebantu kita paham kebutuhan si anabul.',
          metrics: ['Riwayat Adopsi', 'Riwayat Perwalian', 'Konteks Hubungan'],
        },
        {
          id: 'integration',
          title: '03. PERAWATAN',
          headline: 'Catatan Medis yang Selalu Ngikutin.',
          description:
            'Riwayat kesehatan yang rapi bantu dokter hewan atau pengasuh baru ngambil keputusan yang pas tanpa tebak-tebakan.',
          metrics: ['Riwayat Kesehatan', 'Jadwal Vaksin', 'Catatan Medis'],
        },
        {
          id: 'community',
          title: '04. KOMUNITAS',
          headline: 'Bantu Bareng-Bareng Jadi Lebih Mudah.',
          description:
            'Komunitas bikin rasa peduli jadi aksi nyata. Dari nemuin anabul hilang sampai urusan rescue lokal.',
          metrics: [
            'Respon Cepat Komunitas',
            'Laporan Anabul Hilang',
            'Dukungan Lokal',
          ],
        },
      ],
      identityDeepDive: {
        pill: 'IDENTITAS FISIK & DIGITAL',
        title: 'Satu Scan buat Buka Seluruh Ceritanya.',
        titleHighlight: 'Satu Identitas',
        desc:
          'Tag di kalung jadi pintu masuk instan buat tahu info anabul — siapa nama dia, siapa yang ngerawat, sampai info penting lainnya.',
        bullet1: 'Bisa dibrus/discan langsung tanpa perlu download aplikasi khusus.',
        bullet2: 'Info yang tampil bisa diatur sesuai privasi dan kebutuhan.',
        bullet3:
          'Menghubungkan pengasuh, rescuer, dan dokter hewan dalam satu wadah.',
        diagramLabel: 'Simulasi Scan Tag',
      },
      relationshipsDeepDive: {
        pill: 'KONEKSI & PERJALANAN',
        title: 'Selalu Ada Orang yang Peduli di Belakangnya.',
        desc:
          'Setiap anabul punya jejak perjalanan. Menjaga koneksi ini bikin ceritanya tetap utuh meski situasi berubah.',
      },
      integrationOverview: {
        pill: 'PERAWATAN TERINTEGRASI',
        title: 'Catatan Kesehatan yang Selalu Siap.',
        desc:
          'Ngerawat anabul butuh konteks yang jelas. Dengan riwayat medis yang terhubung, perawatan bisa lanjut terus tanpa hambatan.',
        linkText: 'Lihat Fitur Perawatan',
      },
      communityOverview: {
        pill: 'JARINGAN KOMUNITAS',
        title: 'Banyak Cara buat Saling Bantu.',
        desc:
          'Nggak semua orang harus jadi rescuer. Ada yang bantu ngerawat, ngobatin, nyari anabul hilang, atau sekadar nyebarin informasi.',
        linkText: 'Jelajahi Komunitas',
      },
    },
    cta: {
      pill: 'AMBIL PERANMU',
      title: 'Ekosistem Ini Jalan Karena Kebaikan Kamu.',
      description:
        'Kamu nggak harus ngerjain semuanya sendiri. Pilih bagian mana yang paling pas buat kamu bantu.',
      roles: {
        adopters: {
          title: 'Adopter & Pengasuh',
          desc:
            'Jaga data, identitas, dan riwayat kesehatan anabul kesayangan kamu tetap aman dan rapi.',
        },
        shelters: {
          title: 'Shelter & Rescue',
          desc:
            'Bantu anabul bawa catatan riwayatnya pas ketemu dengan keluarga barunya.',
        },
        vets: {
          title: 'Dokter Hewan & Klinik',
          desc:
            'Simpan dan perbarui catatan medis biar perawatan selanjutnya tetap aman dan jelas.',
        },
      },
      button: 'Mulai Jelajah',
    },
    regional: {
      regionName: 'Indonesia',
      currency: 'IDR',
      partnerCount: 48,
      featuredStory: {
        quote:
          'Kalau datanya nyambung dan jelas, kita jadi tahu persis apa yang lagi dibutuhkan si anabul.',
        body:
          'Buat komunitas lokal, ini bukan cuma soal simpan data. Ini soal bikin bantuan datang lebih cepat dan tepat sasaran.',
        entity: 'Jakarta Animal Welfare Alliance',
        type: 'Mitra Shelter',
        badge: 'CERITA LOKAL',
      },
    },
  },
  'en-ID': {
    meta: {
      title: 'Anima Unity — An Ecosystem for Animal Lives',
      description:
        'Connecting animals with the people, care, and communities that become part of their journey.',
    },
    nav: {
      ecosystem: 'Ecosystem',
      identity: 'Identity',
      relationships: 'Relationships',
      integration: 'Care',
      community: 'Community',
      login: 'Sign In',
      explore: 'Explore Anima Unity',
    },
    hero: {
      pill: '01  ENTER THE ECOSYSTEM',
      titleLead: 'Every Animal',
      titleHighlight: 'Carries',
      titleEnd: 'A Story.',
      description:
        'Anima Unity helps keep that story connected — from identity and the people who care, to care history and the community around them.',
      ctaPrimary: 'Explore the Ecosystem',
      ctaSecondary: 'See How It Works',
      pillars: {
        identity: 'Animal Identity',
        relationships: 'People & Relationships',
        integration: 'Care',
        community: 'Community',
      },
      nodeDescriptions: {
        identity:
          'One identity that can be recognised and carried throughout the journey.',
        relationships:
          'The people who have been and are part of an animal’s life.',
        integration:
          'Health and care history that does not have to start from zero.',
        community: 'People who can show up, help, and respond together.',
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
      eyebrow: '02  UNDERSTANDING THE ECOSYSTEM',
      title: 'One Animal. Many Connections.',
      description:
        'An animal’s life always touches many people and places. Anima Unity brings those connections together so an existing journey can keep moving forward.',
      identity: {
        label: 'STARTING POINT',
        title: 'Know the Animal.',
        description:
          'Every journey begins with identity. Not just a name or a tag, but a starting point for understanding who they are and what matters about them.',
      },
      relationship: {
        label: 'CONNECTION 01',
        title: 'Know Their People.',
        description:
          'Someone may have found, adopted, rescued, cared for, or simply stood beside them. These relationships are part of an animal’s story.',
        connectorLabel: 'Connected Through Guardianship History',
      },
      integration: {
        label: 'CONNECTION 02',
        title: 'Care for the Journey.',
        description:
          'Care is not an isolated event. Health, vaccination, and care history become part of a journey that continues over time.',
        connectorLabel: 'Connected Through Care History',
      },
      community: {
        label: 'CONNECTION 03',
        title: 'Build What Surrounds Them.',
        description:
          'When people can find the same context, they can help more easily — from families and volunteers to shelters, clinics, and local communities.',
        connectorLabel: 'Connected Through Shared Action',
      },
      continuity: {
        label: 'PRINCIPLE  CONTINUITY',
        statement:
          'When life changes, a story should not have to start over from zero.',
      },
    },
    problem: {
      pill: 'WHY CONNECTION MATTERS',
      title: 'One Story Is Often Scattered Across Many Places.',
      description:
        'Information about an animal can live in different hands: one place knows the health history, another knows the adoption story, while the physical identity stands on its own. When those pieces are disconnected, important context can disappear.',
      cards: [
        {
          title: 'Information Lives Apart',
          desc:
            'Health history, identity, and important details often exist in different places.',
        },
        {
          title: 'Stories Get Disconnected',
          desc:
            'When caregivers, homes, or circumstances change, it can be difficult to carry the previous journey forward.',
        },
        {
          title: 'Help Is Harder to Connect',
          desc:
            'People who want to help may not have the same context about what is happening.',
        },
      ],
    },
    features: {
      architecturePill: 'FOUR PARTS OF THE ECOSYSTEM',
      architectureTitle: 'Four Things That Keep a Journey Connected.',
      architectureDesc:
        'Anima Unity brings identity, relationships, care, and community together — not as separate features, but as parts of the same story.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITY',
          headline: 'One Identity for a Long Journey.',
          description:
            'Identity becomes a meeting point between an animal and the information that matters about them, allowing their journey to be recognised from one place to another.',
          metrics: ['Physical QR Tag', 'Digital Profile', 'Connected Identity'],
        },
        {
          id: 'relationships',
          title: '02. RELATIONSHIPS',
          headline: 'Because Every Animal Has Their People.',
          description:
            'Adopters, families, volunteers, shelters, and caregivers each carry a different part of a story. Together, those relationships help make the journey clearer.',
          metrics: [
            'Adoption History',
            'Guardianship History',
            'Relationship Context',
          ],
        },
        {
          id: 'integration',
          title: '03. CARE',
          headline: 'Care Becomes Part of the Story.',
          description:
            'Health and care history can become valuable context for the people who continue the journey with an animal.',
          metrics: ['Health History', 'Vaccination History', 'Care Records'],
        },
        {
          id: 'community',
          title: '04. COMMUNITY',
          headline: 'When More People Can Show Up.',
          description:
            'Community turns care into action. People, shelters, volunteers, clinics, and partners can connect around real needs.',
          metrics: [
            'Community Response',
            'Lost Animal Reports',
            'Local Support',
          ],
        },
      ],
      identityDeepDive: {
        pill: 'PHYSICAL & DIGITAL IDENTITY',
        title: 'From One Identity to a Living Story.',
        titleHighlight: 'One Identity',
        desc:
          'A tag can become a simple doorway into a fuller context about an animal — who they are, who cares for them, and what others may need to know.',
        bullet1: 'Scannable without a dedicated app.',
        bullet2:
          'Information can be shared according to the needs and appropriate access.',
        bullet3:
          'Creates a shared point between animals, caregivers, and the people helping care for them.',
        diagramLabel: 'Tag Scan Simulation',
      },
      relationshipsDeepDive: {
        pill: 'RELATIONSHIPS & JOURNEY',
        title: 'Because No Journey Is Truly Alone.',
        desc:
          'Behind every animal are people who have been part of the journey. Keeping those relationships connected helps the story retain context as it moves forward.',
      },
      integrationOverview: {
        pill: 'CONNECTED CARE',
        title: 'Care History That Can Follow the Journey.',
        desc:
          'Good care needs context. When history stays connected, the people providing care can better understand what has happened and what may be needed next.',
        linkText: 'Explore Connected Care',
      },
      communityOverview: {
        pill: 'COMMUNITY NETWORK',
        title: 'One Community, Many Ways to Show Up.',
        desc:
          'Not everyone helps in the same way. Some care, rescue, treat, search, support, or simply create a path for someone else to help.',
        linkText: 'Explore the Community',
      },
    },
    cta: {
      pill: 'FIND YOUR PLACE',
      title: 'An Ecosystem Grows from People Who Care.',
      description:
        'You do not have to do everything. Find the part of an animal’s journey that you can help carry forward.',
      roles: {
        adopters: {
          title: 'Adopters & Guardians',
          desc:
            'Keep the story, identity, and needs of the animal in your care connected.',
        },
        shelters: {
          title: 'Shelters & Rescues',
          desc:
            'Help every animal carry its history as it moves from one person or place to another.',
        },
        vets: {
          title: 'Veterinarians & Clinics',
          desc:
            'Add care context that can help the health journey continue.',
        },
      },
      button: 'Start Exploring',
    },
    regional: {
      regionName: 'Indonesia',
      currency: 'IDR',
      partnerCount: 48,
      featuredStory: {
        quote:
          'When the information that matters stays connected, it becomes easier to understand what an animal needs.',
        body:
          'For local communities, connection is not only about keeping information. It is about helping the right people find the right context when it matters.',
        entity: 'Jakarta Animal Welfare Alliance',
        type: 'Shelter Partner',
        badge: 'LOCAL STORY',
      },
    },
  },
  'en-US': {
    meta: {
      title: 'Anima Unity — An Ecosystem for Animal Lives',
      description:
        'Connecting animals with the people, care, and communities that become part of their journey.',
    },
    nav: {
      ecosystem: 'Ecosystem',
      identity: 'Identity',
      relationships: 'Relationships',
      integration: 'Care',
      community: 'Community',
      login: 'Sign In',
      explore: 'Explore Anima Unity',
    },
    hero: {
      pill: '01  ENTER THE ECOSYSTEM',
      titleLead: 'Every Animal',
      titleHighlight: 'Carries',
      titleEnd: 'A Story.',
      description:
        'Anima Unity helps keep that story connected — from identity and the people who care, to care history and the community around them.',
      ctaPrimary: 'Explore the Ecosystem',
      ctaSecondary: 'See How It Works',
      pillars: {
        identity: 'Animal Identity',
        relationships: 'People & Relationships',
        integration: 'Care',
        community: 'Community',
      },
      nodeDescriptions: {
        identity:
          'One identity that can be recognised and carried throughout the journey.',
        relationships:
          'The people who have been and are part of an animal’s life.',
        integration:
          'Health and care history that does not have to start from zero.',
        community: 'People who can show up, help, and respond together.',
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
      eyebrow: '02  UNDERSTANDING THE ECOSYSTEM',
      title: 'One Animal. Many Connections.',
      description:
        'An animal’s life always touches many people and places. Anima Unity brings those connections together so an existing journey can keep moving forward.',
      identity: {
        label: 'STARTING POINT',
        title: 'Know the Animal.',
        description:
          'Every journey begins with identity. Not just a name or a tag, but a starting point for understanding who they are and what matters about them.',
      },
      relationship: {
        label: 'CONNECTION 01',
        title: 'Know Their People.',
        description:
          'Someone may have found, adopted, rescued, cared for, or simply stood beside them. These relationships are part of an animal’s story.',
        connectorLabel: 'Connected Through Guardianship History',
      },
      integration: {
        label: 'CONNECTION 02',
        title: 'Care for the Journey.',
        description:
          'Care is not an isolated event. Health, vaccination, and care history become part of a journey that continues over time.',
        connectorLabel: 'Connected Through Care History',
      },
      community: {
        label: 'CONNECTION 03',
        title: 'Build What Surrounds Them.',
        description:
          'When people can find the same context, they can help more easily — from families and volunteers to shelters, clinics, and local communities.',
        connectorLabel: 'Connected Through Shared Action',
      },
      continuity: {
        label: 'PRINCIPLE  CONTINUITY',
        statement:
          'When life changes, a story should not have to start over from zero.',
      },
    },
    problem: {
      pill: 'WHY CONNECTION MATTERS',
      title: 'One Story Is Often Scattered Across Many Places.',
      description:
        'Information about an animal can live in different hands: one place knows the health history, another knows the adoption story, while the physical identity stands on its own. When those pieces are disconnected, important context can disappear.',
      cards: [
        {
          title: 'Information Lives Apart',
          desc:
            'Health history, identity, and important details often exist in different places.',
        },
        {
          title: 'Stories Get Disconnected',
          desc:
            'When caregivers, homes, or circumstances change, it can be difficult to carry the previous journey forward.',
        },
        {
          title: 'Help Is Harder to Connect',
          desc:
            'People who want to help may not have the same context about what is happening.',
        },
      ],
    },
    features: {
      architecturePill: 'FOUR PARTS OF THE ECOSYSTEM',
      architectureTitle: 'Four Things That Keep a Journey Connected.',
      architectureDesc:
        'Anima Unity brings identity, relationships, care, and community together — not as separate features, but as parts of the same story.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITY',
          headline: 'One Identity for a Long Journey.',
          description:
            'Identity becomes a meeting point between an animal and the information that matters about them, allowing their journey to be recognised from one place to another.',
          metrics: ['Physical QR Tag', 'Digital Profile', 'Connected Identity'],
        },
        {
          id: 'relationships',
          title: '02. RELATIONSHIPS',
          headline: 'Because Every Animal Has Their People.',
          description:
            'Adopters, families, volunteers, shelters, and caregivers each carry a different part of a story. Together, those relationships help make the journey clearer.',
          metrics: [
            'Adoption History',
            'Guardianship History',
            'Relationship Context',
          ],
        },
        {
          id: 'integration',
          title: '03. CARE',
          headline: 'Care Becomes Part of the Story.',
          description:
            'Health and care history can become valuable context for the people who continue the journey with an animal.',
          metrics: ['Health History', 'Vaccination History', 'Care Records'],
        },
        {
          id: 'community',
          title: '04. COMMUNITY',
          headline: 'When More People Can Show Up.',
          description:
            'Community turns care into action. People, shelters, volunteers, clinics, and partners can connect around real needs.',
          metrics: [
            'Community Response',
            'Lost Animal Reports',
            'Local Support',
          ],
        },
      ],
      identityDeepDive: {
        pill: 'PHYSICAL & DIGITAL IDENTITY',
        title: 'From One Identity to a Living Story.',
        titleHighlight: 'One Identity',
        desc:
          'A tag can become a simple doorway into a fuller context about an animal — who they are, who cares for them, and what others may need to know.',
        bullet1: 'Scannable without a dedicated app.',
        bullet2:
          'Information can be shared according to the needs and appropriate access.',
        bullet3:
          'Creates a shared point between animals, caregivers, and the people helping care for them.',
        diagramLabel: 'Tag Scan Simulation',
      },
      relationshipsDeepDive: {
        pill: 'RELATIONSHIPS & JOURNEY',
        title: 'Because No Journey Is Truly Alone.',
        desc:
          'Behind every animal are people who have been part of the journey. Keeping those relationships connected helps the story retain context as it moves forward.',
      },
      integrationOverview: {
        pill: 'CONNECTED CARE',
        title: 'Care History That Can Follow the Journey.',
        desc:
          'Good care needs context. When history stays connected, the people providing care can better understand what has happened and what may be needed next.',
        linkText: 'Explore Connected Care',
      },
      communityOverview: {
        pill: 'COMMUNITY NETWORK',
        title: 'One Community, Many Ways to Show Up.',
        desc:
          'Not everyone helps in the same way. Some care, rescue, treat, search, support, or simply create a path for someone else to help.',
        linkText: 'Explore the Community',
      },
    },
    cta: {
      pill: 'FIND YOUR PLACE',
      title: 'An Ecosystem Grows from People Who Care.',
      description:
        'You do not have to do everything. Find the part of an animal’s journey that you can help carry forward.',
      roles: {
        adopters: {
          title: 'Adopters & Guardians',
          desc:
            'Keep the story, identity, and needs of the animal in your care connected.',
        },
        shelters: {
          title: 'Shelters & Rescues',
          desc:
            'Help every animal carry its history as it moves from one person or place to another.',
        },
        vets: {
          title: 'Veterinarians & Clinics',
          desc:
            'Add care context that can help the health journey continue.',
        },
      },
      button: 'Start Exploring',
    },
    regional: {
      regionName: 'United States',
      currency: 'USD',
      partnerCount: 124,
      featuredStory: {
        quote:
          'When the information that matters stays connected, it becomes easier to understand what an animal needs.',
        body:
          'For rescue communities, connection can help preserve context as an animal moves between people, organizations, and care providers.',
        entity: 'National Rescue Coalition',
        type: 'Rescue Partner',
        badge: 'FEATURED STORY',
      },
    },
  },
  'en-GB': {
    meta: {
      title: 'Anima Unity — An Ecosystem for Animal Lives',
      description:
        'Connecting animals with the people, care, and communities that become part of their journey.',
    },
    nav: {
      ecosystem: 'Ecosystem',
      identity: 'Identity',
      relationships: 'Relationships',
      integration: 'Care',
      community: 'Community',
      login: 'Sign In',
      explore: 'Explore Anima Unity',
    },
    hero: {
      pill: '01  ENTER THE ECOSYSTEM',
      titleLead: 'Every Animal',
      titleHighlight: 'Carries',
      titleEnd: 'A Story.',
      description:
        'Anima Unity helps keep that story connected — from identity and the people who care, to care history and the community around them.',
      ctaPrimary: 'Explore the Ecosystem',
      ctaSecondary: 'See How It Works',
      pillars: {
        identity: 'Animal Identity',
        relationships: 'People & Relationships',
        integration: 'Care',
        community: 'Community',
      },
      nodeDescriptions: {
        identity:
          'One identity that can be recognised and carried throughout the journey.',
        relationships:
          'The people who have been and are part of an animal’s life.',
        integration:
          'Health and care history that does not have to start from zero.',
        community: 'People who can show up, help, and respond together.',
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
      eyebrow: '02  UNDERSTANDING THE ECOSYSTEM',
      title: 'One Animal. Many Connections.',
      description:
        'An animal’s life always touches many people and places. Anima Unity brings those connections together so an existing journey can keep moving forward.',
      identity: {
        label: 'STARTING POINT',
        title: 'Know the Animal.',
        description:
          'Every journey begins with identity. Not just a name or a tag, but a starting point for understanding who they are and what matters about them.',
      },
      relationship: {
        label: 'CONNECTION 01',
        title: 'Know Their People.',
        description:
          'Someone may have found, adopted, rescued, cared for, or simply stood beside them. These relationships are part of an animal’s story.',
        connectorLabel: 'Connected Through Guardianship History',
      },
      integration: {
        label: 'CONNECTION 02',
        title: 'Care for the Journey.',
        description:
          'Care is not an isolated event. Health, vaccination, and care history become part of a journey that continues over time.',
        connectorLabel: 'Connected Through Care History',
      },
      community: {
        label: 'CONNECTION 03',
        title: 'Build What Surrounds Them.',
        description:
          'When people can find the same context, they can help more easily — from families and volunteers to shelters, clinics, and local communities.',
        connectorLabel: 'Connected Through Shared Action',
      },
      continuity: {
        label: 'PRINCIPLE  CONTINUITY',
        statement:
          'When life changes, a story should not have to start over from zero.',
      },
    },
    problem: {
      pill: 'WHY CONNECTION MATTERS',
      title: 'One Story Is Often Scattered Across Many Places.',
      description:
        'Information about an animal can live in different hands: one place knows the health history, another knows the adoption story, while the physical identity stands on its own. When those pieces are disconnected, important context can disappear.',
      cards: [
        {
          title: 'Information Lives Apart',
          desc:
            'Health history, identity, and important details often exist in different places.',
        },
        {
          title: 'Stories Get Disconnected',
          desc:
            'When caregivers, homes, or circumstances change, it can be difficult to carry the previous journey forward.',
        },
        {
          title: 'Help Is Harder to Connect',
          desc:
            'People who want to help may not have the same context about what is happening.',
        },
      ],
    },
    features: {
      architecturePill: 'FOUR PARTS OF THE ECOSYSTEM',
      architectureTitle: 'Four Things That Keep a Journey Connected.',
      architectureDesc:
        'Anima Unity brings identity, relationships, care, and community together — not as separate features, but as parts of the same story.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITY',
          headline: 'One Identity for a Long Journey.',
          description:
            'Identity becomes a meeting point between an animal and the information that matters about them, allowing their journey to be recognised from one place to another.',
          metrics: ['Physical QR Tag', 'Digital Profile', 'Connected Identity'],
        },
        {
          id: 'relationships',
          title: '02. RELATIONSHIPS',
          headline: 'Because Every Animal Has Their People.',
          description:
            'Adopters, families, volunteers, shelters, and caregivers each carry a different part of a story. Together, those relationships help make the journey clearer.',
          metrics: [
            'Adoption History',
            'Guardianship History',
            'Relationship Context',
          ],
        },
        {
          id: 'integration',
          title: '03. CARE',
          headline: 'Care Becomes Part of the Story.',
          description:
            'Health and care history can become valuable context for the people who continue the journey with an animal.',
          metrics: ['Health History', 'Vaccination History', 'Care Records'],
        },
        {
          id: 'community',
          title: '04. COMMUNITY',
          headline: 'When More People Can Show Up.',
          description:
            'Community turns care into action. People, shelters, volunteers, clinics, and partners can connect around real needs.',
          metrics: [
            'Community Response',
            'Lost Animal Reports',
            'Local Support',
          ],
        },
      ],
      identityDeepDive: {
        pill: 'PHYSICAL & DIGITAL IDENTITY',
        title: 'From One Identity to a Living Story.',
        titleHighlight: 'One Identity',
        desc:
          'A tag can become a simple doorway into a fuller context about an animal — who they are, who cares for them, and what others may need to know.',
        bullet1: 'Scannable without a dedicated app.',
        bullet2:
          'Information can be shared according to the needs and appropriate access.',
        bullet3:
          'Creates a shared point between animals, caregivers, and the people helping care for them.',
        diagramLabel: 'Tag Scan Simulation',
      },
      relationshipsDeepDive: {
        pill: 'RELATIONSHIPS & JOURNEY',
        title: 'Because No Journey Is Truly Alone.',
        desc:
          'Behind every animal are people who have been part of the journey. Keeping those relationships connected helps the story retain context as it moves forward.',
      },
      integrationOverview: {
        pill: 'CONNECTED CARE',
        title: 'Care History That Can Follow the Journey.',
        desc:
          'Good care needs context. When history stays connected, the people providing care can better understand what has happened and what may be needed next.',
        linkText: 'Explore Connected Care',
      },
      communityOverview: {
        pill: 'COMMUNITY NETWORK',
        title: 'One Community, Many Ways to Show Up.',
        desc:
          'Not everyone helps in the same way. Some care, rescue, treat, search, support, or simply create a path for someone else to help.',
        linkText: 'Explore the Community',
      },
    },
    cta: {
      pill: 'FIND YOUR PLACE',
      title: 'An Ecosystem Grows from People Who Care.',
      description:
        'You do not have to do everything. Find the part of an animal’s journey that you can help carry forward.',
      roles: {
        adopters: {
          title: 'Adopters & Guardians',
          desc:
            'Keep the story, identity, and needs of the animal in your care connected.',
        },
        shelters: {
          title: 'Shelters & Rescues',
          desc:
            'Help every animal carry its history as it moves from one person or place to another.',
        },
        vets: {
          title: 'Veterinarians & Clinics',
          desc:
            'Add care context that can help the health journey continue.',
        },
      },
      button: 'Start Exploring',
    },
    regional: {
      regionName: 'United Kingdom',
      currency: 'GBP',
      partnerCount: 86,
      featuredStory: {
        quote:
          'When the information that matters stays connected, it becomes easier to understand what an animal needs.',
        body:
          'For animal welfare communities, connection can help preserve context as an animal moves between people, organisations, and care providers.',
        entity: 'UK Animal Welfare Network',
        type: 'Rescue Partner',
        badge: 'FEATURED STORY',
      },
    },
  },
  'ru-RU': {
    meta: {
      title: 'Anima Unity — Экосистема ухода за животными',
      description:
        'Объединение животных с людьми, историей здоровья и заботливым сообществом.',
    },
    nav: {
      ecosystem: 'Экосистема',
      identity: 'Идентификация',
      relationships: 'Связи',
      integration: 'Уход',
      community: 'Сообщество',
      login: 'Войти',
      explore: 'Исследовать Anima Unity',
    },
    hero: {
      pill: '01  ВХОД В ЭКОСИСТЕМУ',
      titleLead: 'У каждого питомца',
      titleHighlight: 'есть',
      titleEnd: 'своя история.',
      description:
        'Anima Unity помогает сохранить историю питомца непрерывной — от идентификации и опекунов до ветеринарной карты и местного сообщества.',
      ctaPrimary: 'Исследовать экосистему',
      ctaSecondary: 'Как это работает',
      pillars: {
        identity: 'Идентификация',
        relationships: 'Связи и опекуны',
        integration: 'Забота и уход',
        community: 'Сообщество',
      },
      nodeDescriptions: {
        identity:
          'Единый профиль, который легко узнать и брать с собой.',
        relationships:
          'Люди, которые были и остаются частью жизни питомца.',
        integration:
          'Медицинская карта, которую не нужно вести с нуля.',
        community: 'Сообщество, готовое прийти на помощь в нужный момент.',
      },
      artifact: {
        tagLabel: 'ANIMA TAG',
        tagId: '#AU-2026-8801',
        species: 'Кошка (Domestic Shorthair)',
        name: 'Луна',
        guardianLabel: 'Опекун',
        guardianName: 'Сара Мансур',
        verifiedState: 'Подтверждено',
      },
    },
    ecosystem: {
      eyebrow: '02  КАК РАБОТАЕТ ЭКОСИСТЕМА',
      title: 'Одно животное. Много связей.',
      description:
        'Жизнь питомца пересекается со множеством людей. Anima Unity объединяет эти связи, чтобы его история продолжалась безопасно.',
      identity: {
        label: 'НАЧАЛО',
        title: 'Узнать питомца.',
        description:
          'Все начинается с идентификации — первого шага к пониманию его потребностей.',
      },
      relationship: {
        label: 'СВЯЗЬ 01',
        title: 'Кто его окружает?',
        description:
          'Спасатели, опекуны, приюты и ветеринары — каждый играет роль в его судьбе.',
        connectorLabel: 'Связано через историю опеки',
      },
      integration: {
        label: 'СВЯЗЬ 02',
        title: 'Забота о здоровье.',
        description:
          'История прививок и лечения сохраняется и сопровождает питомца всю жизнь.',
        connectorLabel: 'Связано через медицинскую карту',
      },
      community: {
        label: 'СВЯЗЬ 03',
        title: 'Взаимная поддержка.',
        description:
          'Единая информация помогает волонтерам и приютам действовать слаженно.',
        connectorLabel: 'Связано через совместные действия',
      },
      continuity: {
        label: 'ПРИНЦИП  НЕПРЕРЫВНОСТИ',
        statement:
          'При смене владельца история питомца не должна обнуляться.',
      },
    },
    problem: {
      pill: 'ПОЧЕМУ ЭТО ВАЖНО',
      title: 'Данные о животных часто теряются.',
      description:
        'Медицинская карта остается в одной клинике, история спасения — у волонтеров. При смене опекуна важный контекст теряется.',
      cards: [
        {
          title: 'Разрозненные данные',
          desc:
            'История болезней и прививок хранится в разных местах.',
        },
        {
          title: 'Потеря контекста',
          desc:
            'При переезде сложно восстановить предыдущую историю ухода.',
        },
        {
          title: 'Сложность помощи',
          desc:
            'Люди, готовые помочь, не знают предысторию питомца.',
        },
      ],
    },
    features: {
      architecturePill: 'ЧЕТЫРЕ СТОЛПА',
      architectureTitle: 'Сохраняем историю непрерывной.',
      architectureDesc:
        'Объединение идентификации, связей, медицины и сообщества в единое целое.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. ИДЕНТИФИКАЦИЯ',
          headline: 'Единый ID на всю жизнь.',
          description:
            'QR-тег позволяет сразу узнать потребности питомца при сканировании.',
          metrics: ['Физический QR-тег', 'Цифровой профиль', 'Единый ID'],
        },
        {
          id: 'relationships',
          title: '02. СВЯЗИ',
          headline: 'Питомцы не одиноки.',
          description:
            'История владельцев и волонтеров помогает лучше понять характер и потребности.',
          metrics: [
            'История опеки',
            'История адаптации',
            'Контекст связей',
          ],
        },
        {
          id: 'integration',
          title: '03. УХОД',
          headline: 'Медицинская карта всегда под рукой.',
          description:
            'Ветеринары получают точные данные без необходимости гадать.',
          metrics: ['История здоровья', 'График вакцинации', 'Записи ветеринара'],
        },
        {
          id: 'community',
          title: '04. СООБЩЕСТВО',
          headline: 'Помогать вместе проще.',
          description:
            'От поиска пропавших животных до помощи локальным приютам.',
          metrics: [
            'Быстрый отклик',
            'Поиск пропавших',
            'Поддержка приютов',
          ],
        },
      ],
      identityDeepDive: {
        pill: 'ФИЗИЧЕСКИЙ И ЦИФРОВОЙ ПРОФИЛЬ',
        title: 'Один сканирующий клик — вся история.',
        titleHighlight: 'Единая идентификация',
        desc:
          'Тег на ошейнике — быстрая точка доступа к профилю питомца и контактам опекуна.',
        bullet1: 'Сканируется без установки сторонних приложений.',
        bullet2:
          'Настройки приватности контролируются опекуном.',
        bullet3:
          'Связывает владельца, клинику и спасателей.',
        diagramLabel: 'Симуляция сканирования',
      },
      relationshipsDeepDive: {
        pill: 'СВЯЗИ И ПУТЬ',
        title: 'За каждым питомцем стоят люди.',
        desc:
          'Сохранение истории опеки помогает передавать контекст при смене дома.',
      },
      integrationOverview: {
        pill: 'ИНТЕГРИРОВАННЫЙ УХОД',
        title: 'Готовая медицинская история.',
        desc:
          'Забота о здоровье требует непрерывности и точности.',
        linkText: 'Подробнее об уходе',
      },
      communityOverview: {
        pill: 'СЕТЬ СООБЩЕСТВА',
        title: 'Множество способов помочь.',
        desc:
          'Каждый может внести вклад — от репоста до временной передержки.',
        linkText: 'Исследовать сообщество',
      },
    },
    cta: {
      pill: 'ПРИСОЕДИНЯЙТЕСЬ',
      title: 'Экосистема растет благодаря вашей заботе.',
      description:
        'Выберите роль, которая подходит именно вам.',
      roles: {
        adopters: {
          title: 'Владельцы & Опекуны',
          desc:
            'Храните историю и здоровье питомца в порядке.',
        },
        shelters: {
          title: 'Приюты & Волонтеры',
          desc:
            'Передавайте историю питомца новым хозяевам.',
        },
        vets: {
          title: 'Ветеринары & Клиники',
          desc:
            'Вносите данные для непрерывного лечения.',
        },
      },
      button: 'Начать',
    },
    regional: {
      regionName: 'Россия',
      currency: 'RUB',
      partnerCount: 32,
      featuredStory: {
        quote:
          'Когда данные связны, мы точно знаем, как помочь питомцу.',
        body:
          'Для местных приютов это возможность быстрее находить помощь и поддерживать связь с опекунами.',
        entity: 'Союз Защиты Животных',
        type: 'Приют-партнер',
        badge: 'ИСТОРИЯ',
      },
    },
  },
  'zh-CN': {
    meta: {
      title: 'Anima Unity — 伴侣动物关爱生态系统',
      description:
        '连接宠物与守护者、医疗记录以及关爱社区。',
    },
    nav: {
      ecosystem: '生态系统',
      identity: '身份标识',
      relationships: '关系链',
      integration: '医疗护理',
      community: '社区',
      login: '登录',
      explore: '探索 Anima Unity',
    },
    hero: {
      pill: '01  进入生态系统',
      titleLead: '每一个毛孩子',
      titleHighlight: '都有',
      titleEnd: '自己的故事。',
      description:
        'Anima Unity 保持动物生命的完整记录 — 从身份标识、守护者到医疗病历和社区支持。',
      ctaPrimary: '探索生态系统',
      ctaSecondary: '了解工作原理',
      pillars: {
        identity: '动物身份',
        relationships: '守护者与关系',
        integration: '医疗护理',
        community: '社区网络',
      },
      nodeDescriptions: {
        identity:
          '随身携带、易于识别的唯一数字身份。',
        relationships:
          '陪伴宠物成长的每一位守护者。',
        integration:
          '无需重置、可随时调取的完整病历。',
        community: '随时准备提供互助的爱心社区。',
      },
      artifact: {
        tagLabel: 'ANIMA 铭牌',
        tagId: '#AU-2026-8801',
        species: '猫（中华田园猫/短毛猫）',
        name: 'Luna',
        guardianLabel: '绑定 Guardian',
        guardianName: 'Sarah Mansoor',
        verifiedState: '已认证',
      },
    },
    ecosystem: {
      eyebrow: '02  生态系统运作方式',
      title: '一只宠物，多方连接。',
      description:
        '宠物的生命历程会接触许多人。Anima Unity 将这些连接汇聚，让关爱得以延续。',
      identity: {
        label: '起点',
        title: '了解宠物。',
        description:
          '一切始于身份标识，这是理解宠物需求的第一步。',
      },
      relationship: {
        label: '连接 01',
        title: '谁在陪伴它？',
        description:
          '救助者、领养人、寄养家庭与兽医，共同记录宠物的生命旅程。',
        connectorLabel: '通过领养与守护历史相连',
      },
      integration: {
        label: '连接 02',
        title: '守护健康。',
        description:
          '疫苗与健康记录全程跟随，换诊不丢病历。',
        connectorLabel: '通过医疗记录相连',
      },
      community: {
        label: '连接 03',
        title: '社区互助。',
        description:
          '信息透明让救助与寻宠更加高效。',
        connectorLabel: '通过共同行动相连',
      },
      continuity: {
        label: '连续性原则',
        statement:
          '当生活环境改变时，宠物的档案无需从零开始。',
      },
    },
    problem: {
      pill: '为什么需要连接',
      title: '宠物的档案往往分散在各处。',
      description:
        '病历在诊所 A，救助故事在志愿者 B 处。一旦领养变更，关键信息极易丢失。',
      cards: [
        {
          title: '数据孤岛',
          desc:
            '病历与疫苗记录分散在不同机构。',
        },
        {
          title: '记录断层',
          desc:
            '更换主人后，先前的护理历史难以追溯。',
        },
        {
          title: '救助受阻',
          desc:
            '热心人士缺乏必要的背景信息来提供帮助。',
        },
      ],
    },
    features: {
      architecturePill: '四大核心支柱',
      architectureTitle: '让宠物的生命旅程无缝衔接。',
      architectureDesc:
        '整合身份、关系、医疗与社区，构筑完整的生命关爱链。',
      pillarsData: [
        {
          id: 'identity',
          title: '01. 身份标识',
          headline: '终身唯一的数字身份。',
          description:
            '扫码即可查看宠物基本状况与紧急联系方式。',
          metrics: ['物理 QR 铭牌', '数字档案', '终身 ID'],
        },
        {
          id: 'relationships',
          title: '02. 关系链',
          headline: '因为它们从不孤单。',
          description:
            '记录领养人、寄养家庭与救助者的关爱历程。',
          metrics: [
            '领养历史',
            '守护记录',
            '关系上下文',
          ],
        },
        {
          id: 'integration',
          title: '03. 医疗护理',
          headline: '随身携带的健康档案。',
          description:
            '帮助兽医快速掌握过往病史，精准施治。',
          metrics: ['健康病历', '疫苗计划', '诊疗记录'],
        },
        {
          id: 'community',
          title: '04. 社区',
          headline: '凝聚爱心，即时响应。',
          description:
            '从寻宠通告到本地救助，让关爱落到实处。',
          metrics: [
            '社区快速响应',
            '走失寻宠',
            '本地救助',
          ],
        },
      ],
      identityDeepDive: {
        pill: '线上线下联动',
        title: '一键扫码，解锁全貌。',
        titleHighlight: '统一身份',
        desc:
          '项圈上的铭牌是获取宠物重要信息的快捷入口。',
        bullet1: '无需下载 App，直接扫码查看。',
        bullet2:
          '隐私显示可自由设置。',
        bullet3:
          '无缝连接主人、救助者与宠物医院。',
        diagramLabel: '扫码演示',
      },
      relationshipsDeepDive: {
        pill: '关系与旅程',
        title: '背后总有人在默默关爱。',
        desc:
          '保留守护历史，让宠物的生命档案始终完整。',
      },
      integrationOverview: {
        pill: '无缝护理',
        title: '随时调阅的健康记录。',
        desc:
          '持续的医疗记录为科学养宠提供有力保障。',
        linkText: '查看护理功能',
      },
      communityOverview: {
        pill: '社区网络',
        title: '多种方式参与互助。',
        desc:
          '无论是转发寻宠还是临时寄养，每个人都能发挥作用。',
        linkText: '探索社区',
      },
    },
    cta: {
      pill: '加入我们',
      title: '因善意而运转的关爱生态。',
      description:
        '选择最适合你的角色，共同守护毛孩子。',
      roles: {
        adopters: {
          title: '领养人 & 宠主',
          desc:
            '妥善管理宠物的身份与健康档案。',
        },
        shelters: {
          title: '救助站 & 机构',
          desc:
            '为送养的宠物带上完整的生命履历。',
        },
        vets: {
          title: '宠物医生 & 诊所',
          desc:
            '补充医疗记录，让诊疗更连续安心。',
        },
      },
      button: '立即探索',
    },
    regional: {
      regionName: '中国',
      currency: 'CNY',
      partnerCount: 65,
      featuredStory: {
        quote:
          '信息连贯透明，让我们能更快给予正确的帮助。',
        body:
          '建立统一档案让本地救助和领养效率大幅提升。',
        entity: '伴侣动物保护联盟',
        type: '合作机构',
        badge: '本地故事',
      },
    },
  },
  'tr-TR': {
    meta: {
      title: 'Anima Unity — Hayvan Yaşamı & Bakım Ekosistemi',
      description:
        'Sevimli dostlarımızı insanlarla, sağlık geçmişiyle ve duyarlı topluluklarla buluşturuyoruz.',
    },
    nav: {
      ecosystem: 'Ekosistem',
      identity: 'Kimlik',
      relationships: 'Bağlantılar',
      integration: 'Bakım',
      community: 'Topluluk',
      login: 'Giriş Yap',
      explore: "Anima Unity'yi Keşfet",
    },
    hero: {
      pill: '01  EKOSİSTEME GİRİŞ',
      titleLead: 'Her Canlının',
      titleHighlight: 'Kendi',
      titleEnd: 'Hikayesi Var.',
      description:
        'Anima Unity, bir hayvanın kimliğinden koruyucularına, tıbbi geçmişinden mahalle topluluğuna kadar tüm hikayesini bir arada tutar.',
      ctaPrimary: 'Ekosistemi Keşfet',
      ctaSecondary: 'Nasıl Çalışır?',
      pillars: {
        identity: 'Hayvan Kimliği',
        relationships: 'İnsanlar & Bağlar',
        integration: 'Tıbbi Bakım',
        community: 'Topluluk',
      },
      nodeDescriptions: {
        identity:
          'Kolayca tanınan ve taşınabilir tek bir kimlik.',
        relationships:
          'Yaşamına dokunan ve yanında olan tüm insanlar.',
        integration:
          'Sıfırdan başlamayan kesintisiz sağlık geçmişi.',
        community: 'Ihtiyaç anında dayanışma gösteren topluluk.',
      },
      artifact: {
        tagLabel: 'ANIMA KÜNYE',
        tagId: '#AU-2026-8801',
        species: 'Kedi (Sokak / Tekir)',
        name: 'Luna',
        guardianLabel: 'Kayıtlı Koruyucu',
        guardianName: 'Sarah Mansoor',
        verifiedState: 'Doğrulandı',
      },
    },
    ecosystem: {
      eyebrow: '02  EKOSİSTEM NASIL ÇALIŞIR?',
      title: 'Tek Bir Canlı. Çok Sayıda Bağlantı.',
      description:
        'Bir hayvanın yaşamı birçok insana dokunur. Anima Unity, bu bağları bir araya getirerek hikayenin güvenle devam etmesini sağlar.',
      identity: {
        label: 'BAŞLANGIÇ',
        title: 'Onu Tanıyın.',
        description:
          'Her şey kimlikle başlar — ihtiyaçlarını anlamanın ilk adımıdır.',
      },
      relationship: {
        label: 'BAĞLANTI 01',
        title: 'Yanında Kimler Var?',
        description:
          'Bulan, sahiplenen, yuva olan veya veteriner... Herkesin bu hikayede bir rolü var.',
        connectorLabel: 'Sahiplenme Geçmişiyle Bağlı',
      },
      integration: {
        label: 'BAĞLANTI 02',
        title: 'Sağlığını Koruyun.',
        description:
          'Aşı ve tedavi geçmişi, gittiği her yerde ona eşlik eder.',
        connectorLabel: 'Tıbbi Geçmişle Bağlı',
      },
      community: {
        label: 'BAĞLANTI 03',
        title: 'Birlikte Koruyun.',
        description:
          'Açık bilgi sayesinde mahalleli, barınaklar ve veterinerler daha kolay yardımlaşır.',
        connectorLabel: 'Ortak Eylemle Bağlı',
      },
      continuity: {
        label: 'KESİNTİSİZLİK İLKESİ',
        statement:
          'Yaşam alanı değiştiğinde hikayesi sıfırlanmak zorunda değil.',
      },
    },
    problem: {
      pill: 'NEDEN BAĞLANTI ÖNEMLİ?',
      title: 'Bilgiler Genellikle Dağınık ve Kayıp.',
      description:
        'Sağlık bilgisi klinikte, sahiplenme hikayesi gönüllüde kalır. Sahiplendirme anında önemli detaylar kaybolur.',
      cards: [
        {
          title: 'Kopuk Bilgiler',
          desc:
            'Aşı ve hastalık geçmişi farklı yerlerde kalır.',
        },
        {
          title: 'Kayıp Geçmiş',
          desc:
            'Yuva değiştiğinde önceki bakım bilgilerine ulaşmak zorlaşır.',
        },
        {
          title: 'Yardım Zorlaşır',
          desc:
            'Yardım etmek isteyenler hayvanın geçmişini bilemez.',
        },
      ],
    },
    features: {
      architecturePill: 'DÖRT TEMEL SÜTUN',
      architectureTitle: 'Hikayeyi Kesintisiz Tutun.',
      architectureDesc:
        'Kimlik, bağlar, tıbbi kayıtlar ve topluluğu bütünsel bir yapıda birleştirir.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. KİMLİK',
          headline: 'Ömür Boyu Tek Kimlik.',
          description:
            'Künye tarandığında ihtiyaçları ve sağlık durumu anında görünür.',
          metrics: ['Fiziksel QR Künye', 'Dijital Profil', 'Doğrulanmış Kimlik'],
        },
        {
          id: 'relationships',
          title: '02. BAĞLANTILAR',
          headline: 'Çünkü Hiçbiri Yalnız Değil.',
          description:
            'Sahiplenenler ve gönüllüler hayvanın geçmişini birlikte oluşturur.',
          metrics: [
            'Sahiplenme Geçmişi',
            'Koruyucu Kaydı',
            'İlişki Bağlamı',
          ],
        },
        {
          id: 'integration',
          title: '03. BAKIM',
          headline: 'Her Zaman Erişilebilir Tıbbi Geçmiş.',
          description:
            'Veteriner hekimler doğru kararları tahmin yürütmeden alır.',
          metrics: ['Sağlık Geçmişi', 'Aşı Takvimi', 'Veteriner Kayıtları'],
        },
        {
          id: 'community',
          title: '04. TOPLULUK',
          headline: 'Birlikte Destek Olmak Çok Kolay.',
          description:
            'Kayıp ilanlarından sokak canlarına yardıma kadar toplumsal dayanışma.',
          metrics: [
            'Hızlı Dayanışma',
            'Kayıp İlanları',
            'Yerel Destek',
          ],
        },
      ],
      identityDeepDive: {
        pill: 'FİZİKSEL VE DİJİTAL KİMLİK',
        title: 'Tek bir taramayla tüm hikaye.',
        titleHighlight: 'Tek Kimlik',
        desc:
          'Tasmadaki künye, can dostumuzun bilgilerine açılan hızlı bir kapıdır.',
        bullet1: 'Uygulama indirmeden doğrudan taranabilir.',
        bullet2:
          'Gizlilik ve görünürlük ayarları özelleştirilebilir.',
        bullet3:
          'Sahipleri, veterinerleri ve koruyucuları bağlar.',
        diagramLabel: 'Künye Tarama Simülasyonu',
      },
      relationshipsDeepDive: {
        pill: 'BAĞLAR VE YOLCULUK',
        title: 'Arkasında Her Zaman Seven Biri Var.',
        desc:
          'Geçmiş bağları korumak hikayenin bütünlüğünü sağlar.',
      },
      integrationOverview: {
        pill: 'ENTEGRE BAKIM',
        title: 'Her An Hazır Tıbbi Kayıtlar.',
        desc:
          'Sağlıklı bakım için doğru tıbbi geçmiş şarttır.',
        linkText: 'Bakım Özelliklerini İncele',
      },
      communityOverview: {
        pill: 'TOPLULUK AĞI',
        title: 'Yardım Etmenin Birçok Yolu Var.',
        desc:
          'Besleme yapmaktan ilan paylaşmaya kadar herkes katkıda bulunabilir.',
        linkText: 'Topluluğu Keşfet',
      },
    },
    cta: {
      pill: 'ROLÜNÜ SEÇ',
      title: 'Bu Ekosistem İyilikle Büyüyor.',
      description:
        'Sana en uygun rolden başlayarak destek ol.',
      roles: {
        adopters: {
          title: 'Sahiplenenler & Aileler',
          desc:
            'Dostunuzun kimliğini ve sağlık kaydını güncel tutun.',
        },
        shelters: {
          title: 'Barınaklar & Dernekler',
          desc:
            'Sahiplendirilen canlıların geçmişini yeni aileye aktarın.',
        },
        vets: {
          title: 'Veteriner Hekimler',
          desc:
            'Sağlık kayıtlarını işleyerek tedavide süreklilik sağlayın.',
        },
      },
      button: 'Keşfe Başla',
    },
    regional: {
      regionName: 'Türkiye (İstanbul)',
      currency: 'TRY',
      partnerCount: 54,
      featuredStory: {
        quote:
          'Bilgi kesintisiz olduğunda neye ihtiyaç duyulduğunu tam olarak biliyoruz.',
        body:
          'İstanbul sokaklarındaki canlar için dayanışma ve doğru bilgi hayat kurtarır.',
        entity: 'İstanbul Hayvan Dostları Derneği',
        type: 'Barınak Partneri',
        badge: 'YEREL HİKAYE',
      },
    },
  },
  'ja-JP': {
    meta: {
      title: 'Anima Unity — 動物の命とケアをつなぐエコシステム',
      description:
        '伴侶動物を人、医療履歴、温かいコミュニティとつなぎます。',
    },
    nav: {
      ecosystem: 'エコシステム',
      identity: 'アイデンティティ',
      relationships: 'つながり',
      integration: 'ケア',
      community: 'コミュニティ',
      login: 'ログイン',
      explore: 'Anima Unity を探索',
    },
    hero: {
      pill: '01  エコシステムへようこそ',
      titleLead: 'すべての命に',
      titleHighlight: 'それぞれの',
      titleEnd: '物語がある。',
      description:
        'Anima Unity は、個体識別、保護者、医療履歴、地域のコミュニティまで、一頭一頭の物語を途切れさせずにつなぎます。',
      ctaPrimary: 'エコシステムを探索',
      ctaSecondary: '仕組みを見る',
      pillars: {
        identity: '動物の身元識別',
        relationships: '人とつながり',
        integration: '医療ケア',
        community: 'コミュニティ',
      },
      nodeDescriptions: {
        identity:
          'いつでも確認できる統一されたデジタル ID。',
        relationships:
          'これまでと現在のすべての保護者・関係者。',
        integration:
          'リセットされない引き継ぎ可能なカルテ。',
        community: '必要なときに支え合える地域のネットワーク。',
      },
      artifact: {
        tagLabel: 'ANIMA タグ',
        tagId: '#AU-2026-8801',
        species: '猫（ミックス/短毛）',
        name: 'ルナ (Luna)',
        guardianLabel: '登録保護者',
        guardianName: 'Sarah Mansoor',
        verifiedState: '認証済み',
      },
    },
    ecosystem: {
      eyebrow: '02  エコシステムの仕組み',
      title: '一頭の動物。多くのつながり。',
      description:
        '一生の中で多くの人と出会います。Anima Unity はその絆をひとつにまとめ、安心して暮らせる環境を作ります。',
      identity: {
        label: '出発点',
        title: 'その子を知る。',
        description:
          'すべての始まりは ID から。ニーズを理解するための第一歩です。',
      },
      relationship: {
        label: 'つながり 01',
        title: 'どんな人が関わっているか？',
        description:
          '保護者、里親、シェルター、獣医師。みんなが物語の登場人物です。',
        connectorLabel: '飼育・保護履歴で連結',
      },
      integration: {
        label: 'つながり 02',
        title: '健康を守る。',
        description:
          'ワクチンや既往歴は、どこへ行っても生涯引き継がれます。',
        connectorLabel: '医療記録で連結',
      },
      community: {
        label: 'つながり 03',
        title: '地域で支える。',
        description:
          '正確な情報共有により、迷子捜索や救護活動がスムーズになります。',
        connectorLabel: '共同アクションで連結',
      },
      continuity: {
        label: '継続性の原則',
        statement:
          '環境が変わっても、その子の履歴をゼロに戻す必要はありません。',
      },
    },
    problem: {
      pill: 'なぜ連携が必要か',
      title: '情報は分散し、失われがちです。',
      description:
        'カルテは病院 A に、保護の経緯はボランティア B のもとに。環境が変わると大切な情報が途切れてしまいます。',
      cards: [
        {
          title: '情報の孤立',
          desc:
            'ワクチンや持病の記録が各地に分散。',
        },
        {
          title: '履歴の断絶',
          desc:
            '譲渡時にこれまでのケア内容が伝わりにくい。',
        },
        {
          title: '支援の難しさ',
          desc:
            '助けたくても過去の経緯が分からず困惑する。',
        },
      ],
    },
    features: {
      architecturePill: '4つの柱',
      architectureTitle: '物語を途切れさせないために。',
      architectureDesc:
        '身元、人間関係、医療、地域社会をひとつのプラットフォームに統合。',
      pillarsData: [
        {
          id: 'identity',
          title: '01. アイデンティティ',
          headline: '生涯変わらないひとつの ID。',
          description:
            'QRコードタグをスキャンするだけで、必要な情報にすぐアクセス。',
          metrics: ['物理 QR タグ', 'デジタルプロフィール', '認証 ID'],
        },
        {
          id: 'relationships',
          title: '02. つながり',
          headline: 'みんなで見守る命。',
          description:
            '里親やボランティアの記録が、その子への理解を深めます。',
          metrics: [
            '譲渡履歴',
            '保護履歴',
            '関係性の文脈',
          ],
        },
        {
          id: 'integration',
          title: '03. 医療ケア',
          headline: 'いつでも確認できる医療カルテ。',
          description:
            '獣医師が正確な情報をもとに最適な診療を行えます。',
          metrics: ['健康履歴', 'ワクチン接種歴', '診療記録'],
        },
        {
          id: 'community',
          title: '04. コミュニティ',
          headline: '助け合いをより簡単に。',
          description:
            '迷子捜索から地域の保護活動まで、迅速に連携。',
          metrics: [
            '迅速な地域対応',
            '迷子情報共有',
            'シェルター支援',
          ],
        },
      ],
      identityDeepDive: {
        pill: 'フィジカル & デジタル',
        title: 'ワンスキャンで全履歴を確認。',
        titleHighlight: 'ひとつの身元',
        desc:
          '首輪のタグが、その子の情報と連絡先につながる扉になります。',
        bullet1: '専用アプリ不要でブラウザから読み取り可能。',
        bullet2:
          'プライバシー設定で公開範囲をコントロール。',
        bullet3:
          '飼い主、救護者、動物病院をスムーズに連携。',
        diagramLabel: 'スキャンシミュレーション',
      },
      relationshipsDeepDive: {
        pill: '旅路と絆',
        title: 'いつも誰かが支えている。',
        desc:
          'これまでの関わりを記録し、次の保護者へ温かく引き継ぎます。',
      },
      integrationOverview: {
        pill: '統合医療ケア',
        title: '引き継がれる健康カルテ。',
        desc:
          '継続的なケアには、正確な医療履歴が欠かせません。',
        linkText: 'ケア機能を見る',
      },
      communityOverview: {
        pill: 'コミュニティの絆',
        title: '支援の形はさまざま。',
        desc:
          '拡散、一時預かり、医療支援など、できることから参加できます。',
        linkText: 'コミュニティを探す',
      },
    },
    cta: {
      pill: '参加しよう',
      title: '思いやりで広がるエコシステム。',
      description:
        'あなたに合った関わり方を選んでスタートしましょう。',
      roles: {
        adopters: {
          title: '飼い主 & 里親',
          desc:
            '愛猫・愛犬のIDと健康記録を安全に管理。',
        },
        shelters: {
          title: '保護団体 & シェルター',
          desc:
            'これまでの経緯とともに新しい家族へ引き渡す。',
        },
        vets: {
          title: '獣医師 & 動物病院',
          desc:
            '医療記録を更新し、診療の継続性をサポート。',
        },
      },
      button: '探索を始める',
    },
    regional: {
      regionName: '日本',
      currency: 'JPY',
      partnerCount: 42,
      featuredStory: {
        quote:
          '情報がつながっていれば、今何が必要かがすぐに分かります。',
        body:
          '地域全体で命を見守り、迷子や保護の対応を迅速にする取り組みです。',
        entity: '日本動物福祉ネットワーク',
        type: '提携シェルター',
        badge: 'ストーリー',
      },
    },
  },
  'ms-MY': {
    meta: {
      title: 'Anima Unity — Ekosistem Kebajikan & Penjagaan Haiwan',
      description:
        'Menghubungkan haiwan dengan penjaga, rekod kesihatan, dan komuniti yang prihatin.',
    },
    nav: {
      ecosystem: 'Ekosistem',
      identity: 'Identiti',
      relationships: 'Hubungan',
      integration: 'Penjagaan',
      community: 'Komuniti',
      login: 'Log Masuk',
      explore: 'Jelajahi Anima Unity',
    },
    hero: {
      pill: '01  MASUK KE EKOSISTEM',
      titleLead: 'Setiap Haiwan',
      titleHighlight: 'Mempunyai',
      titleEnd: 'Kisah Sendiri.',
      description:
        'Anima Unity memastikan kisah haiwan kekal terhubung — daripada identiti, penjaga, sejarah perubatan, hingga komuniti sekeliling.',
      ctaPrimary: 'Jelajahi Ekosistem',
      ctaSecondary: 'Lihat Cara Ia Berfungsi',
      pillars: {
        identity: 'Identiti Haiwan',
        relationships: 'Hubungan & Penjaga',
        integration: 'Penjagaan Perubatan',
        community: 'Komuniti',
      },
      nodeDescriptions: {
        identity:
          'Satu identiti yang mudah dikenali dan dibawa ke mana sahaja.',
        relationships:
          'Manusia yang pernah dan sedang berada dalam perjalanan hidupnya.',
        integration:
          'Rekod kesihatan yang tidak perlu bermula dari awal.',
        community: 'Rangkaian komuniti yang sedia membantu bila diperlukan.',
      },
      artifact: {
        tagLabel: 'TAG ANIMA',
        tagId: '#AU-2026-8801',
        species: 'Kucing (Domestic Shorthair)',
        name: 'Luna',
        guardianLabel: 'Penjaga Berdaftar',
        guardianName: 'Sarah Mansoor',
        verifiedState: 'Disahkan',
      },
    },
    ecosystem: {
      eyebrow: '02  CARA EKOSISTEM BERFUNGSI',
      title: 'Satu Haiwan. Banyak Hubungan.',
      description:
        'Kehidupan haiwan menyentuh ramai orang. Anima Unity menyatukan hubungan ini agar kisahnya berterusan dengan selamat.',
      identity: {
        label: 'TITIK MULA',
        title: 'Kenali Haiwan.',
        description:
          'Segalanya bermula dengan identiti — langkah pertama memahami kepekatannya.',
      },
      relationship: {
        label: 'HUBUNGAN 01',
        title: 'Siapa Penjaganya?',
        description:
          'Penyelamat, pengangkut, ibu angkat, dan doktor haiwan mempunyai peranan masing-masing.',
        connectorLabel: 'Terhubung Melalui Sejarah Penjagaan',
      },
      integration: {
        label: 'HUBUNGAN 02',
        title: 'Penjagaan Kesihatan.',
        description:
          'Sejarah vaksin dan rawatan akan kekal bersama haiwan walau ke mana ia pergi.',
        connectorLabel: 'Terhubung Melalui Rekod Perubatan',
      },
      community: {
        label: 'HUBUNGAN 03',
        title: 'Saling Menjaga.',
        description:
          'Maklumat yang jelas memudahkan komuniti dan pusat perlindungan hulurkan bantuan.',
        connectorLabel: 'Terhubung Melalui Tindakan Bersama',
      },
      continuity: {
        label: 'PRINSIP KESINAMBUNGAN',
        statement:
          'Apabila tempat tinggal bertukar, maklumat tidak perlu di-reset dari awal.',
      },
    },
    problem: {
      pill: 'KENAPA KETERHUBUNGAN PENTING',
      title: 'Maklumat Haiwan Sering Terpisah dan Hilang.',
      description:
        'Rekod perubatan di klinik A, kisah adopsi di sukarelawan B. Apabila bertukar tangan, maklumat penting sering terputus.',
      cards: [
        {
          title: 'Data Terasing',
          desc:
            'Sejarah sakit dan vaksin disimpan di tempat berbeza.',
        },
        {
          title: 'Jejak Terputus',
          desc:
            'Sukar menyemak rekod lama apabila bertukar pemilik.',
        },
        {
          title: 'Bantuan Terhalang',
          desc:
            'Penyelamat tidak tahu maklumat latar belakang yang tepat.',
        },
      ],
    },
    features: {
      architecturePill: 'EMPAT TONGGAK UTAMA',
      architectureTitle: 'Memastikan Perjalanan Kekal Terhubung.',
      architectureDesc:
        'Menyatukan identiti, hubungan, kesihatan, dan komuniti menjadi satu kesatuan.',
      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITI',
          headline: 'Satu ID Untuk Jangka Panjang.',
          description:
            'Tag QR memudahkan sesiapa sahaja mengetahui keperluan haiwan dengan serta-merta.',
          metrics: ['Tag QR Fizikal', 'Profil Digital', 'Identiti Terhubung'],
        },
        {
          id: 'relationships',
          title: '02. HUBUNGAN',
          headline: 'Haiwan Tidak Pernah Keseorangan.',
          description:
            'Sejarah pemilik dan sukarelawan membantu memahami sifat haiwan tersebut.',
          metrics: [
            'Sejarah Adopsi',
            'Sejarah Penjaga',
            'Konteks Hubungan',
          ],
        },
        {
          id: 'integration',
          title: '03. PENJAGAAN',
          headline: 'Rekod Perubatan Sentiasa Bersama.',
          description:
            'Doktor haiwan boleh membuat keputusan tepat berdasarkan sejarah lengkap.',
          metrics: ['Sejarah Kesihatan', 'Jadual Vaksin', 'Catatan Klinikal'],
        },
        {
          id: 'community',
          title: '04. KOMUNITI',
          headline: 'Bantu Bantuan Bersama Lebih Mudah.',
          description:
            'Daripada jejak haiwan hilang hingga bantuan pusat perlindungan tempatan.',
          metrics: [
            'Respon Pantas Komuniti',
            'Laporan Haiwan Hilang',
            'Sokongan Tempatan',
          ],
        },
      ],
      identityDeepDive: {
        pill: 'IDENTITI FIZIKAL & DIGITAL',
        title: 'Satu imbasan untuk seluruh maklumat.',
        titleHighlight: 'Satu Identiti',
        desc:
          'Tag pada kolar menjadi pintu masuk pantas untuk menyemak profil haiwan.',
        bullet1: 'Boleh diimbas tanpa perlu memuat turun aplikasi khas.',
        bullet2:
          'Tetapan privasi boleh disesuaikan mengikut keperluan.',
        bullet3:
          'Menghubungkan penjaga, penyelamat, dan klinik dalam satu platform.',
        diagramLabel: 'Simulasi Imbasan Tag',
      },
      relationshipsDeepDive: {
        pill: 'HUBUNGAN & PERJALANAN',
        title: 'Sentiasa ada yang prihatin.',
        desc:
          'Menjaga rekod penjagaan terdahulu memastikan kisah si bulus kekal utuh.',
      },
      integrationOverview: {
        pill: 'PENJAGAAN BERSEPADU',
        title: 'Rekod kesihatan yang sentiasa sedia.',
        desc:
          'Penjagaan yang baik memerlukan maklumat perubatan yang berterusan.',
        linkText: 'Lihat Ciri Penjagaan',
      },
      communityOverview: {
        pill: 'RANGKAIAN KOMUNITI',
        title: 'Pelbagai cara untuk membantu.',
        desc:
          'Sama ada menyebarkan maklumat atau menjadi tempat jagaan sementara.',
        linkText: 'Jelajahi Komuniti',
      },
    },
    cta: {
      pill: 'AMBIL PERANAN ANDA',
      title: 'Ekosistem Ini Bergerak Hasil Keprihatinan Anda.',
      description:
        'Pilih peranan yang paling sesuai untuk anda hulurkan bantuan.',
      roles: {
        adopters: {
          title: 'Pemilik & Penjaga',
          desc:
            'Kekalkan data dan sejarah kesihatan haiwan tersayang.',
        },
        shelters: {
          title: 'Pusat Perlindungan',
          desc:
            'Bawa rekod haiwan apabila diserahkan kepada keluarga baru.',
        },
        vets: {
          title: 'Doktor Haiwan & Klinik',
          desc:
            'Kemas kini rekod perubatan untuk rawatan yang berterusan.',
        },
      },
      button: 'Mula Sekarang',
    },
    regional: {
      regionName: 'Malaysia',
      currency: 'MYR',
      partnerCount: 38,
      featuredStory: {
        quote:
          'Apabila maklumat terhubung, kita dapat tahu keperluan sebenar haiwan dengan cepat.',
        body:
          'Bagi komuniti tempatan, keterhitungan data mempercepatkan bantuan yang tepat sasaran.',
        entity: 'Rangkaian Kebajikan Haiwan Malaysia',
        type: 'Rakan Shelter',
        badge: 'KISAH TEMPATAN',
      },
    },
  },
};

export function getDictionary(locale: LocaleCode): Dictionary {
  return dictionaries[locale] || dictionaries['id-ID'] || dictionaries['en-US'];
}
