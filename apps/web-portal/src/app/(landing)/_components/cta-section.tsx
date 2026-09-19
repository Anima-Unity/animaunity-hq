import React from 'react';

export function CTASection() {
  return (
    <section id="ecosystem" className="scroll-mt-16 relative overflow-hidden py-20 md:py-28 bg-primary text-primary-foreground">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 -z-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="container relative z-10 mx-auto px-4 text-center max-w-4xl">
        <span className="inline-block rounded-full bg-primary-foreground/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground ring-1 ring-inset ring-primary-foreground/20 mb-6">
          Gabung Dalam Ekosistem Medis Terverifikasi
        </span>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
          Siap Meningkatkan Standar Layanan & Transparansi Klinik Anda?
        </h2>

        <p className="mt-6 text-base sm:text-xl text-primary-foreground/90 max-w-2xl mx-auto font-normal leading-relaxed">
          Daftarkan praktik dokter hewan atau entitas klinik Anda sekarang. Dapatkan akses penuh ke manajemen rekam medis terenkripsi, penjadwalan terpadu, dan jaringan adopsi etis.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="/register"
            className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-lg bg-background px-8 text-sm font-semibold text-foreground shadow-lg transition-all hover:bg-background/95 active:scale-[0.98]"
          >
            Mulai Registrasi Instansi
          </a>
          <a
            href="/login"
            className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-lg border border-primary-foreground/30 px-8 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/10 active:scale-[0.98]"
          >
            Masuk Portal Praktisi
          </a>
        </div>

        <p className="mt-8 text-xs text-primary-foreground/70">
          Butuh verifikasi verikasi/SIP khusus atau bantuan migrasi data klinik? <a href="mailto:support@animaunity.org" className="underline underline-offset-2 hover:text-primary-foreground">Hubungi Tim Layanan Teknis</a>.
        </p>
      </div>
    </section>
  );
}
