import React from 'react';

const primaryCapabilities = [
  {
    tag: 'Compliance & Legal',
    title: 'Verifikasi Dokumen & SIP Dokter Terstruktur',
    description:
      'Validasi otomatis lisensi praktek dokter hewan (SIP) dan entitas klinik. Dilengkapi fitur penunjukan Lead Doctor untuk menjamin akuntabilitas operasional medis.',
    highlight: 'Proses Verifikasi Bertingkat',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: (
      <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    tag: 'Anti-Commercial Welfare',
    title: 'Adopsi Etis & Digital Agreement Legal',
    description:
      'Mencegah eksploitasi dan komersialisasi satwa dengan batasan kuota listing dinamis (rate-limiting) serta perjanjian adopsi berbasis kontrak digital.',
    highlight: 'PDP-Compliant Agreement',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: (
      <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457-.39-2.823-1.07-4" />
      </svg>
    ),
  },
  {
    tag: 'Emergency Rescue',
    title: 'PawHelp Crowdfunding & Respon Darurat',
    description:
      'Penggalangan dana medis darurat hewan terlantar yang langsung terhubung ke payment gateway resmi, lengkap dengan bukti tindakan medis transparan.',
    highlight: 'Midtrans Integrated',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: (
      <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

const secondaryFeatures = [
  {
    title: 'Rekam Medis Terenkripsi Column-Level',
    description: 'Riwayat klinis, vaksinasi, dan resep dilindungi enkripsi data tingkat lanjut demi menjaga integritas data medis pasien.',
  },
  {
    title: 'Keamanan Akses Dual Audit Trail',
    description: 'Seluruh aktivitas sistem dan perubahan status rekam medis tercatat secara real-time untuk keperluan transparansi audit.',
  },
  {
    title: 'Manajemen Jadwal Praktik & Kuota Konsultasi',
    description: 'Fleksibilitas penuh bagi dokter dan klinik untuk mengorganisir jam kerja, kuota reservasi, serta rekap janji temu.',
  },
  {
    title: 'Komunitas Medis & Forum Diskusi Terstruktur',
    description: 'Wadah kolaborasi antar dokter hewan dan pencinta hewan dengan sistem topik bertingkat (nested replies) dan voting.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-background border-b scroll-mt-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
            Arsitektur Fitur Integratif
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Didesain untuk Kompleksitas Operasional Medis Modern
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Kombinasi standar keamanan kelas enterprise, etika perlindungan satwa, dan efisiensi manajemen praktek harian.
          </p>
        </div>

        {/* Primary Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {primaryCapabilities.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border bg-card p-8 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-muted/60 border group-hover:bg-background transition-colors">
                    {item.icon}
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border ${item.badgeColor}`}>
                    {item.highlight}
                  </span>
                </div>
                <span className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider">
                  {item.tag}
                </span>
                <h3 className="text-xl font-bold text-foreground mt-2 mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Features / Compliance & Ecosystem Anchor */}
        <div id="compliance" className="scroll-mt-24 rounded-2xl border bg-muted/30 p-8 sm:p-12">
          <div className="mb-8 border-b pb-6">
            <h3 className="text-lg font-bold text-foreground">Kapabilitas Pendukung Platform & Keamanan PDP</h3>
            <p className="text-xs text-muted-foreground mt-1">Standar teknis yang diterapkan di seluruh ekosistem web & mobile AnimaUnity.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {secondaryFeatures.map((feat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-primary font-mono text-xs font-bold">0{i + 1}.</div>
                <h4 className="text-sm font-bold text-foreground">{feat.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
