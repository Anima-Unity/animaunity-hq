import React from 'react';

export function Footer() {
  return (
    <footer className="border-t bg-background py-8 md:py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-bold text-lg text-foreground">AnimaUnity</span>
          <p className="text-xs text-muted-foreground text-center md:text-left">
            Platform ekosistem kesehatan & perawatan hewan terpadu.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <a href="/about" className="hover:text-foreground transition-colors">Tentang Kami</a>
          <a href="/privacy" className="hover:text-foreground transition-colors">Kebijakan Privasi</a>
          <a href="/terms" className="hover:text-foreground transition-colors">Syarat & Ketentuan</a>
        </div>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} AnimaUnity. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
