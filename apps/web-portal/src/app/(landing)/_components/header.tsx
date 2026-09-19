'use client';

import React, { useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Brand Logo */}
        <a href="/" className="flex items-center space-x-2 font-extrabold text-xl tracking-tight text-foreground">
          <span className="text-primary">Anima</span>
          <span>Unity</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#features" className="transition-colors hover:text-foreground">
            Fitur Utama
          </a>
          <a href="#compliance" className="transition-colors hover:text-foreground">
            Keamanan & PDP
          </a>
          <a href="#ecosystem" className="transition-colors hover:text-foreground">
            Ekosistem
          </a>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="/login"
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground px-3 py-2 rounded-md hover:bg-muted/50"
          >
            Masuk Portal
          </a>
          <a
            href="/register"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-xs transition-all hover:opacity-90 active:scale-[0.98]"
          >
            Registrasi Instansi
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex items-center justify-center p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted sm:hidden focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-border bg-background/95 backdrop-blur-lg px-4 pt-3 pb-6 space-y-4">
          <nav className="flex flex-col space-y-3 text-sm font-medium">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md text-foreground hover:bg-muted transition-colors"
            >
              Fitur Utama
            </a>
            <a
              href="#compliance"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md text-foreground hover:bg-muted transition-colors"
            >
              Keamanan & PDP
            </a>
            <a
              href="#ecosystem"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md text-foreground hover:bg-muted transition-colors"
            >
              Ekosistem
            </a>
          </nav>

          <div className="pt-2 border-t flex flex-col gap-2">
            <a
              href="/login"
              className="w-full text-center py-2.5 text-sm font-semibold text-foreground border rounded-lg hover:bg-muted"
            >
              Masuk Portal
            </a>
            <a
              href="/register"
              className="w-full text-center py-2.5 text-sm font-semibold bg-primary text-primary-foreground rounded-lg shadow-sm"
            >
              Registrasi Instansi
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
