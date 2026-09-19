import React from 'react';

export function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand & Mission Statement */}
          <div className="md:col-span-2 space-y-4">
            <a href="/" className="flex items-center space-x-2 font-extrabold text-xl tracking-tight">
              <span className="text-primary">Anima</span>
              <span>Unity</span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Platform ekosistem kesehatan & perawatan hewan terpadu. Menghubungkan praktik medik veteriner, shelter terverifikasi, dan pemilik hewan secara etis dan terenkripsi.
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs text-muted-foreground">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              <span>Sistem Operasional & API Aktif</span>
            </div>
          </div>

          {/* Navigation Column 1: Portal & Layanan */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
              Portal Medis
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href="/login" className="hover:text-foreground transition-colors">
                  Portal Dokter Hewan
                </a>
              </li>
              <li>
                <a href="/login" className="hover:text-foreground transition-colors">
                  Dashboard Management Klinik
                </a>
              </li>
              <li>
                <a href="/register" className="hover:text-foreground transition-colors">
                  Registrasi Verifikasi SIP
                </a>
              </li>
              <li>
                <a href="/register" className="hover:text-foreground transition-colors">
                  Pendaftaran Shelter Resmi
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation Column 2: Ekosistem & Welfare */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
              Ekosistem
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href="/about" className="hover:text-foreground transition-colors">
                  Adopsi Etis & Rate-Limiting
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-foreground transition-colors">
                  PawHelp Crowdfunding
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-foreground transition-colors">
                  Komunitas & Forum Diskusi
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-foreground transition-colors">
                  Audit Trail & Compliance PDP
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation Column 3: Keamanan & Legal */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
              Kebijakan & Privasi
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href="/privacy" className="hover:text-foreground transition-colors">
                  Privasi Data (PDP Law)
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-foreground transition-colors">
                  Digital Adoption Agreement
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-foreground transition-colors">
                  Syarat & Ketentuan Layanan
                </a>
              </li>
              <li>
                <a href="mailto:security@animaunity.org" className="hover:text-foreground transition-colors">
                  Pelaporan Isu Keamanan
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AnimaUnity HQ. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex items-center space-x-6">
            <span>Standar Keamanan Enkripsi Column-Level</span>
            <span>•</span>
            <span>REST API v1</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
