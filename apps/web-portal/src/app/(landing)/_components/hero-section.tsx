import React from 'react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-b from-background via-background/80 to-muted/30">
      <div className="container mx-auto px-4 text-center">
        <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-inset ring-primary/20 mb-6">
          Ekosistem Perawatan & Kesehatan Hewan Terpadu
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-tight">
          Satu Platform untuk Klinik, Dokter Hewan, dan Pemilik Anabul
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Kelola rekam medis digital, penjadwalan janji temu, hingga verifikasi lisensi dokter dalam satu portal terintegrasi.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="/register"
            className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90"
          >
            Daftarkan Klinik / Dokter
          </a>
          <a
            href="/login"
            className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-lg border border-input bg-background px-8 text-sm font-semibold shadow-sm transition-all hover:bg-accent hover:text-accent-foreground"
          >
            Masuk Portal
          </a>
        </div>
      </div>
    </section>
  );
}
