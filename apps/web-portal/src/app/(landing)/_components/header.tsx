'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { LanguageRegionSelector } from '@/components/i18n/locale-selector';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';

export function Header() {
  const {
    dictionary,
    suggestedLocale,
    bannerDismissed,
    dismissBanner,
    setLocale,
  } = useLocale();
  const { nav } = dictionary;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {mounted && suggestedLocale && !bannerDismissed && (
        <div className="bg-primary text-primary-foreground px-4 py-2 text-xs font-mono flex items-center justify-between border-b border-primary-foreground/20">
          <div className="flex items-center gap-2 container mx-auto">
            <Globe className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {suggestedLocale === 'id-ID'
                ? 'Tampilan Anima Unity saat ini dalam bahasa Inggris. Beralih ke Bahasa Indonesia?'
                : `You are viewing Anima Unity in a different locale. Switch to ${suggestedLocale}?`}
            </span>
            <button
              onClick={() => {
                setLocale(suggestedLocale);
                dismissBanner();
              }}
              className="ml-2 font-bold underline shrink-0 hover:opacity-80 transition-opacity"
            >
              {suggestedLocale === 'id-ID' ? 'Ganti Bahasa' : 'Switch Locale'}
            </button>
          </div>
          <button
            onClick={dismissBanner}
            className="p-1 hover:bg-primary-foreground/10 rounded shrink-0"
            aria-label="Dismiss locale suggestion"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border/50 py-3 shadow-xs'
            : 'bg-background/80 backdrop-blur-xs py-4'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-3 group focus-visible:outline-none rounded-lg"
            >
              <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black text-lg transition-transform group-hover:scale-105">
                A
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-foreground leading-none">
                  Anima<span className="text-primary font-medium">Unity</span>
                </span>
                <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase pt-0.5">
                  Ecosystem
                </span>
              </div>
            </Link>

            <nav
              aria-label="Ecosystem Navigation"
              className="hidden md:flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            >
              <a href="#ecosystem" className="hover:text-foreground transition-colors px-1">
                {nav.ecosystem}
              </a>
              <a href="#identity" className="hover:text-foreground transition-colors px-1">
                {nav.identity}
              </a>
              <a href="#relationships" className="hover:text-foreground transition-colors px-1">
                {nav.relationships}
              </a>
              <a href="#integration" className="hover:text-foreground transition-colors px-1">
                {nav.integration}
              </a>
              <a href="#community" className="hover:text-foreground transition-colors px-1">
                {nav.community}
              </a>
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <LanguageRegionSelector />
              <Link
                href="/login"
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
              >
                {nav.login}
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 transition-transform active:scale-95 shadow-xs"
              >
                <span>{nav.explore}</span>
                <ArrowUpRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 p-5 rounded-2xl bg-card border border-border/80 shadow-2xl space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="pb-3 border-b border-border/60">
                <LanguageRegionSelector isMobile={true} />
              </div>
              <nav className="flex flex-col gap-3 text-sm font-medium">
                <a
                  href="#ecosystem"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {nav.ecosystem}
                </a>
                <a
                  href="#identity"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {nav.identity}
                </a>
                <a
                  href="#relationships"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {nav.relationships}
                </a>
                <a
                  href="#integration"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {nav.integration}
                </a>
                <a
                  href="#community"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {nav.community}
                </a>
              </nav>
              <div className="pt-4 border-t border-border flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 text-xs font-semibold uppercase tracking-wider border border-border rounded-lg"
                >
                  {nav.login}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground rounded-lg"
                >
                  {nav.explore}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
