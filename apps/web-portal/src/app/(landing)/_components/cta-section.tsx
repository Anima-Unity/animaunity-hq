import React from 'react';

export function CTASection() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Siap Meningkatkan Layanan Klinik Anda?
        </h2>
        <p className="mt-4 text-primary-foreground/80 text-lg">
          Bergabunglah dengan jaringan profesional AnimaUnity dan wujudkan tata kelola medis hewan yang modern.
        </p>
        <div className="mt-8">
          <a
            href="/register"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-background px-8 text-sm font-semibold text-foreground shadow transition-colors hover:bg-background/90"
          >
            Mulai Pendaftaran
          </a>
        </div>
      </div>
    </section>
  );
}
