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
      pill: '01 // RUANG TERHUBUNG',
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
      eyebrow: '02 // CARA KERJA EKOSISTEM',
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
        label: 'PRINSIP // KONTINUITAS',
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
      pill: '01 // ENTER THE ECOSYSTEM',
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
      eyebrow: '02 // UNDERSTANDING THE ECOSYSTEM',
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
        label: 'PRINCIPLE // CONTINUITY',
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
      pill: '01 // ENTER THE ECOSYSTEM',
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
      eyebrow: '02 // UNDERSTANDING THE ECOSYSTEM',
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
        label: 'PRINCIPLE // CONTINUITY',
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
      pill: '01 // ENTER THE ECOSYSTEM',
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
      eyebrow: '02 // UNDERSTANDING THE ECOSYSTEM',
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
        label: 'PRINCIPLE // CONTINUITY',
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
};

export function getDictionary(locale: LocaleCode): Dictionary {
  return dictionaries[locale] || dictionaries['id-ID'] || dictionaries['en-US'];
}
