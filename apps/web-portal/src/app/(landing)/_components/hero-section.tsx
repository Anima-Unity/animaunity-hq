import React from 'react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 bg-background border-b">
      {/* Background Subtle Mesh Gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_60%,rgba(var(--primary-rgb),0.08),transparent)]" />

      <div className="container mx-auto px-4">
        {/* Top Badge */}
        <div className="flex justify-center">
          <a
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3.5 py-1.5 text-xs font-medium text-foreground transition-all hover:bg-muted"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-muted-foreground">Arsitektur Terverifikasi PDP & Standard Medis</span>
            <span className="text-primary font-semibold">&rarr;</span>
          </a>
        </div>

        {/* Main Heading & Copywriter */}
        <div className="mt-8 text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Standardisasi Ekosistem Medis & Welfare Hewan dalam Satu Portal
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-normal leading-relaxed">
            Menghubungkan klinik veteriner, dokter hewan terlisensi, dan shelter terverifikasi. Kelola rekam medis terenkripsi, alur adopsi etis, hingga darurat medis secara transparan.
          </p>

          {/* Primary Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3.5 justify-center items-center">
            <a
              href="/register"
              className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90 active:scale-[0.98]"
            >
              Registrasi Instansi / Dokter
            </a>
            <a
              href="/login"
              className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-lg border border-input bg-background px-8 text-sm font-semibold text-foreground shadow-xs transition-all hover:bg-accent hover:text-accent-foreground active:scale-[0.98]"
            >
              Masuk Portal
            </a>
          </div>

          <p className="text-xs text-muted-foreground pt-1">
            Tanpa biaya tersembunyi. Khusus praktisi & lembaga medis hewan terverifikasi.
          </p>
        </div>

        {/* Live Mockup / Visual Hero Preview */}
        <div className="mt-14 max-w-5xl mx-auto rounded-xl border bg-card/60 p-2 sm:p-3 shadow-2xl backdrop-blur-sm">
          <div className="rounded-lg border bg-background overflow-hidden">
            {/* Top Bar Mockup */}
            <div className="flex items-center justify-between border-b px-4 py-3 bg-muted/40">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-400/80" />
                <div className="h-3 w-3 rounded-full bg-amber-400/80" />
                <div className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-xs font-mono text-muted-foreground">
                  portal.animaunity.org/vet/medical-records
                </span>
              </div>
              <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                HIPAA / PDP Encrypted
              </span>
            </div>

            {/* Mockup Dashboard Content */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="border rounded-lg p-4 bg-card">
                <span className="text-xs text-muted-foreground uppercase font-mono tracking-wider">Verifikasi Lisensi</span>
                <p className="text-lg font-semibold mt-1">SIP & Doc Status</p>
                <span className="inline-block mt-2 text-xs text-emerald-600 font-medium">✓ Active License Verified</span>
              </div>
              <div className="border rounded-lg p-4 bg-card">
                <span className="text-xs text-muted-foreground uppercase font-mono tracking-wider">Adopsi Etis</span>
                <p className="text-lg font-semibold mt-1">Digital Agreement</p>
                <span className="inline-block mt-2 text-xs text-blue-600 font-medium">Anti-Commercial Lifetime Filter</span>
              </div>
              <div className="border rounded-lg p-4 bg-card">
                <span className="text-xs text-muted-foreground uppercase font-mono tracking-wider">Audit Trail</span>
                <p className="text-lg font-semibold mt-1">Dual-Logging System</p>
                <span className="inline-block mt-2 text-xs text-purple-600 font-medium">Real-time Encrypted Activity</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enterprise Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-border/60">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-6">
            Dipercaya Oleh Ekosistem Medis & Penyelamat Hewan
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all">
            <span className="text-sm font-bold tracking-tight text-foreground/80">Klinik Veteriner Terpadu</span>
            <span className="text-sm font-bold tracking-tight text-foreground/80">Ikatan Dokter Hewan</span>
            <span className="text-sm font-bold tracking-tight text-foreground/80">Shelter & Rescue Resmi</span>
            <span className="text-sm font-bold tracking-tight text-foreground/80">Jaringan PawHelp Indonesia</span>
          </div>
        </div>
      </div>
    </section>
  );
}
