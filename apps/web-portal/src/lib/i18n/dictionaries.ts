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
      title: 'Anima Unity — Ekosistem untuk Kehidupan Hewan',
      description:
        'Menghubungkan hewan dengan orang-orang, perawatan, dan komunitas yang menjadi bagian dari perjalanannya.',
    },

    nav: {
      ecosystem: 'Ekosistem',
      identity: 'Identitas',
      relationships: 'Hubungan',
      integration: 'Perawatan',
      community: 'Komunitas',
      login: 'Masuk',
      explore: 'Jelajahi Anima Unity',
    },

    hero: {
      pill: '01 // MASUK KE EKOSISTEM',
      titleLead: 'Setiap Hewan',
      titleHighlight: 'Punya',
      titleEnd: 'Sebuah Cerita.',
      description:
        'Anima Unity membantu menjaga cerita itu tetap terhubung — dari identitasnya, orang-orang yang merawatnya, perjalanan perawatannya, hingga komunitas yang hadir di sekitarnya.',
      ctaPrimary: 'Jelajahi Ekosistem',
      ctaSecondary: 'Lihat Cara Kerjanya',

      pillars: {
        identity: 'Identitas Hewan',
        relationships: 'Orang & Hubungan',
        integration: 'Perawatan',
        community: 'Komunitas',
      },

      nodeDescriptions: {
        identity: 'Satu identitas yang dapat dikenali dan dibawa sepanjang perjalanan.',
        relationships: 'Orang-orang yang pernah dan sedang menjadi bagian dari hidupnya.',
        integration: 'Riwayat kesehatan dan perawatan yang tidak perlu dimulai dari awal.',
        community: 'Orang-orang yang dapat hadir, membantu, dan merespons bersama.',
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
      eyebrow: '02 // MEMAHAMI EKOSISTEM',
      title: 'Satu Hewan. Banyak Hubungan.',
      description:
        'Kehidupan seekor hewan selalu bersinggungan dengan banyak orang dan banyak tempat. Anima Unity menyatukan hubungan-hubungan itu agar perjalanan yang sudah ada dapat terus dilanjutkan.',

      identity: {
        label: 'TITIK AWAL',
        title: 'Kenali Hewannya.',
        description:
          'Setiap perjalanan dimulai dari identitas. Bukan sekadar nama atau tag, tetapi titik awal untuk memahami siapa dia dan apa yang penting tentang dirinya.',
      },

      relationship: {
        label: 'KONEKSI 01',
        title: 'Kenali Orang-Orangnya.',
        description:
          'Ada yang menemukan, mengadopsi, merawat, menyelamatkan, atau mendampingi. Hubungan-hubungan ini adalah bagian dari cerita seekor hewan.',
        connectorLabel: 'Terhubung Melalui Riwayat Perwalian',
      },

      integration: {
        label: 'KONEKSI 02',
        title: 'Rawat Perjalanannya.',
        description:
          'Perawatan bukan kejadian yang berdiri sendiri. Riwayat kesehatan, vaksinasi, dan kebutuhan perawatan menjadi bagian dari perjalanan yang terus berjalan.',
        connectorLabel: 'Terhubung Melalui Riwayat Perawatan',
      },

      community: {
        label: 'KONEKSI 03',
        title: 'Bangun Sekitarnya.',
        description:
          'Ketika orang-orang dapat menemukan konteks yang sama, mereka dapat membantu dengan lebih mudah — dari keluarga, relawan, shelter, klinik, hingga komunitas lokal.',
        connectorLabel: 'Terhubung Melalui Aksi Bersama',
      },

      continuity: {
        label: 'PRINSIP // KONTINUITAS',
        statement:
          'Ketika kehidupan berubah, ceritanya tidak harus dimulai kembali dari nol.',
      },
    },

    problem: {
      pill: 'MENGAPA KETERHUBUNGAN PENTING',
      title: 'Satu Cerita Sering Tersebar di Banyak Tempat.',
      description:
        'Informasi tentang seekor hewan dapat berada di tangan yang berbeda: satu tempat menyimpan riwayat kesehatan, tempat lain mengetahui cerita adopsinya, sementara identitas fisiknya hanya berdiri sendiri. Ketika semuanya tidak saling terhubung, konteks yang penting mudah hilang.',

      cards: [
        {
          title: 'Informasi Terpisah',
          desc:
            'Riwayat kesehatan, identitas, dan informasi penting sering berada di tempat yang berbeda.',
        },
        {
          title: 'Cerita Terputus',
          desc:
            'Ketika pengasuh, tempat tinggal, atau kondisi berubah, perjalanan sebelumnya bisa sulit diteruskan.',
        },
        {
          title: 'Bantuan Tidak Terhubung',
          desc:
            'Orang yang ingin membantu belum tentu memiliki konteks yang sama tentang apa yang sedang terjadi.',
        },
      ],
    },

    features: {
      architecturePill: 'EMPAT BAGIAN EKOSISTEM',
      architectureTitle: 'Empat Hal yang Membuat Sebuah Perjalanan Tetap Terhubung.',
      architectureDesc:
        'Anima Unity mempertemukan identitas, hubungan, perawatan, dan komunitas — bukan sebagai bagian yang terpisah, tetapi sebagai bagian dari cerita yang sama.',

      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITAS',
          headline: 'Satu Identitas untuk Perjalanan yang Panjang.',
          description:
            'Identitas menjadi titik temu antara seekor hewan dan informasi penting tentang dirinya — sehingga perjalanan dapat dikenali dari satu tempat ke tempat berikutnya.',
          metrics: [
            'Tag QR Fisik',
            'Profil Digital',
            'Identitas Terhubung',
          ],
        },

        {
          id: 'relationships',
          title: '02. HUBUNGAN',
          headline: 'Karena Setiap Hewan Memiliki Orang-Orangnya.',
          description:
            'Adopter, keluarga, relawan, shelter, dan pengasuh membawa bagian berbeda dari sebuah cerita. Hubungan tersebut membantu memahami perjalanan secara utuh.',
          metrics: [
            'Riwayat Adopsi',
            'Riwayat Perwalian',
            'Konteks Hubungan',
          ],
        },

        {
          id: 'integration',
          title: '03. PERAWATAN',
          headline: 'Perawatan yang Menjadi Bagian dari Cerita.',
          description:
            'Riwayat kesehatan dan perawatan dapat menjadi konteks yang berharga bagi orang-orang yang melanjutkan perjalanan bersama seekor hewan.',
          metrics: [
            'Riwayat Kesehatan',
            'Riwayat Vaksinasi',
            'Catatan Perawatan',
          ],
        },

        {
          id: 'community',
          title: '04. KOMUNITAS',
          headline: 'Ketika Lebih Banyak Orang Bisa Hadir.',
          description:
            'Komunitas membuat kepedulian menjadi tindakan. Orang, shelter, relawan, klinik, dan mitra dapat terhubung di sekitar kebutuhan yang nyata.',
          metrics: [
            'Respons Komunitas',
            'Laporan Kehilangan',
            'Dukungan Lokal',
          ],
        },
      ],

      identityDeepDive: {
        pill: 'IDENTITAS FISIK & DIGITAL',
        title: 'Dari Satu Identitas Menjadi Sebuah Cerita.',
        titleHighlight: 'Satu Identitas',
        desc:
          'Sebuah tag dapat menjadi pintu masuk sederhana untuk menemukan konteks yang lebih lengkap tentang seekor hewan — siapa dia, siapa yang merawatnya, dan apa yang perlu diketahui.',
        bullet1: 'Dapat dipindai tanpa aplikasi khusus.',
        bullet2:
          'Informasi dapat dibagikan sesuai kebutuhan dan hak akses yang sesuai.',
        bullet3:
          'Menjadi titik temu antara hewan, pengasuh, dan pihak yang membantu merawatnya.',
        diagramLabel: 'Simulasi Pemindaian Tag',
      },

      relationshipsDeepDive: {
        pill: 'HUBUNGAN & PERJALANAN',
        title: 'Karena Tidak Ada Perjalanan yang Benar-Benar Sendiri.',
        desc:
          'Di balik setiap hewan ada orang-orang yang pernah hadir. Menjaga hubungan tersebut membantu cerita tetap memiliki konteks ketika perjalanan berlanjut.',
      },

      integrationOverview: {
        pill: 'PERAWATAN TERHUBUNG',
        title: 'Riwayat Perawatan yang Bisa Mengikuti Perjalanan.',
        desc:
          'Perawatan yang baik membutuhkan konteks. Dengan riwayat yang tetap terhubung, pihak yang merawat dapat memahami apa yang sudah terjadi dan apa yang mungkin dibutuhkan berikutnya.',
        linkText: 'Jelajahi Perawatan Terhubung',
      },

      communityOverview: {
        pill: 'JARINGAN KOMUNITAS',
        title: 'Satu Komunitas, Banyak Cara untuk Hadir.',
        desc:
          'Tidak semua orang membantu dengan cara yang sama. Ada yang merawat, menyelamatkan, mengobati, mencari, mendukung, atau sekadar membuka jalan bagi orang lain untuk membantu.',
        linkText: 'Jelajahi Jaringan Komunitas',
      },
    },

    cta: {
      pill: 'TEMUKAN PERAN ANDA',
      title: 'Ekosistem Ini Tumbuh dari Orang-Orang yang Peduli.',
      description:
        'Anda tidak harus melakukan semuanya. Temukan bagian yang dapat Anda bantu dalam perjalanan seekor hewan.',

      roles: {
        adopters: {
          title: 'Adopter & Pengasuh',
          desc:
            'Bawa cerita, identitas, dan kebutuhan hewan yang Anda rawat tetap terhubung.',
        },
        shelters: {
          title: 'Shelter & Rescue',
          desc:
            'Bantu setiap hewan membawa riwayatnya ketika berpindah dari satu tangan ke tangan berikutnya.',
        },
        vets: {
          title: 'Dokter Hewan & Klinik',
          desc:
            'Tambahkan konteks perawatan yang dapat membantu perjalanan kesehatan berlanjut.',
        },
      },

      button: 'Mulai Menjelajah',
    },

    regional: {
      regionName: 'Indonesia',
      currency: 'IDR',
      partnerCount: 48,

      featuredStory: {
        quote:
          'Ketika informasi yang penting tetap terhubung, kita dapat lebih mudah memahami apa yang dibutuhkan seekor hewan.',
        body:
          'Bagi komunitas lokal, keterhubungan bukan hanya tentang menyimpan informasi. Ini tentang membuat orang yang tepat dapat menemukan konteks yang tepat ketika dibutuhkan.',
        entity: 'Jakarta Animal Welfare Alliance',
        type: 'Mitra Shelter',
        badge: 'KISAH LOKAL',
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
        community:
          'People who can show up, help, and respond together.',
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
      architectureTitle:
        'Four Things That Keep a Journey Connected.',
      architectureDesc:
        'Anima Unity brings identity, relationships, care, and community together — not as separate features, but as parts of the same story.',

      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITY',
          headline: 'One Identity for a Long Journey.',
          description:
            'Identity becomes a meeting point between an animal and the information that matters about them, allowing their journey to be recognised from one place to another.',
          metrics: [
            'Physical QR Tag',
            'Digital Profile',
            'Connected Identity',
          ],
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
          metrics: [
            'Health History',
            'Vaccination History',
            'Care Records',
          ],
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
        community:
          'People who can show up, help, and respond together.',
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
      architectureTitle:
        'Four Things That Keep a Journey Connected.',
      architectureDesc:
        'Anima Unity brings identity, relationships, care, and community together — not as separate features, but as parts of the same story.',

      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITY',
          headline: 'One Identity for a Long Journey.',
          description:
            'Identity becomes a meeting point between an animal and the information that matters about them, allowing their journey to be recognised from one place to another.',
          metrics: [
            'Physical QR Tag',
            'Digital Profile',
            'Connected Identity',
          ],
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
          metrics: [
            'Health History',
            'Vaccination History',
            'Care Records',
          ],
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
        community:
          'People who can show up, help, and respond together.',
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
      architectureTitle:
        'Four Things That Keep a Journey Connected.',
      architectureDesc:
        'Anima Unity brings identity, relationships, care, and community together — not as separate features, but as parts of the same story.',

      pillarsData: [
        {
          id: 'identity',
          title: '01. IDENTITY',
          headline: 'One Identity for a Long Journey.',
          description:
            'Identity becomes a meeting point between an animal and the information that matters about them, allowing their journey to be recognised from one place to another.',
          metrics: [
            'Physical QR Tag',
            'Digital Profile',
            'Connected Identity',
          ],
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
          metrics: [
            'Health History',
            'Vaccination History',
            'Care Records',
          ],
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
