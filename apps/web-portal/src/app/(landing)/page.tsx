import React from 'react';

export default function LandingPage() {
  return (
    <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
      <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
        <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
          Platform Ekosistem Kesehatan & Perawatan Hewan Terpadu
        </h1>
        <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
          Solusi manajemen klinik hewan, pendaftaran medis, dan kolaborasi dokter hewan dalam satu platform AnimaUnity.
        </p>
        <div className="space-x-4">
          <a
            href="/register"
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Mulai Sekarang
          </a>
          <a
            href="/login"
            className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Portal Masuk
          </a>
        </div>
      </div>
    </section>
  );
}
