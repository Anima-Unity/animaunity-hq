import React from 'react';

const features = [
  {
    title: 'Manajemen Rekam Medis',
    description: 'Pencatatan riwayat kesehatan hewan digital yang terstruktur, aman, dan mudah diakses oleh tim medis.',
    icon: '📋',
  },
  {
    title: 'Penjadwalan & Onboarding Dokter',
    description: 'Atur jadwal praktik dokter hewan, verifikasi dokumen verikasi/SIP, dan kuota konsultasi secara otomatis.',
    icon: '🩺',
  },
  {
    title: 'Verifikasi & Audit Trail',
    description: 'Sistem audit ganda berbasis transparansi untuk menjamin kepatuhan data dan keamanan operasional klinik.',
    icon: '🛡️',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Dirancang Khusus untuk Kebutuhan Operasional Medis
          </h2>
          <p className="mt-4 text-muted-foreground">
            Fitur lengkap yang mendukung efisiensi kerja tim medis hewan dan kenyamanan pemilik hewan.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border bg-card p-8 shadow-sm transition-all hover:shadow-md"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
