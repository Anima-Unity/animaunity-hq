'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { LanguageRegionSelector } from '@/components/i18n/locale-selector';
import { Shield, Menu, X, ArrowUpRight } from 'lucide-react';

const DISPLAY = 'font-[family-name:var(--font-space-grotesk)]';

export function Header() {
  const { dictionary, locale } = useLocale();
  const { nav } = dictionary;
  const isId = locale.startsWith('id');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const updateBar = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      updateBar();
    };
    updateBar();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateBar);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateBar);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-3 transition-all duration-300 sm:px-4 ${
        scrolled ? 'pt-3' : 'pt-4'
      }`}
    >
      <div
        className={`relative mx-auto rounded-card border transition-all duration-300 ${
          scrolled
            ? 'max-w-6xl border-border bg-card px-4 py-2 shadow-flat'
            : 'max-w-7xl border-transparent bg-transparent px-2 py-2 sm:px-4 lg:px-8'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* BRAND */}
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            {/* Ganti dengan aset mascot resmi Anima Unity bila sudah tersedia */}
            <div className="flex h-10 w-10 items-center justify-center rounded-control bg-primary text-primary-foreground transition-colors group-hover:bg-primary-dark">
              <Shield className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className={`text-base font-bold leading-tight tracking-tight text-foreground ${DISPLAY}`}>
                ANIMA UNITY
              </span>
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                {isId ? 'Platform kesejahteraan hewan' : 'Animal welfare platform'}
              </span>
            </div>
          </Link>

          {/* DESKTOP ACTIONS */}
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <LanguageRegionSelector />

            <Link
              href="/login"
              className={`rounded-control px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary hover:text-primary-ink ${DISPLAY}`}
            >
              {nav.login}
            </Link>

            <Link
              href="/register"
              className={`group flex items-center gap-1.5 rounded-control border border-primary-dark bg-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-flat transition-colors hover:bg-primary-dark active:translate-y-px ${DISPLAY}`}
            >
              <span>{nav.explore}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
            className="rounded-control border border-border bg-card p-2 text-foreground transition-colors active:bg-secondary sm:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* READING PROGRESS */}
        <span
          ref={barRef}
          aria-hidden
          className={`pointer-events-none absolute inset-x-4 bottom-0 h-0.5 origin-left rounded-full bg-primary transition-opacity duration-300 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* MOBILE PANEL */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-6xl space-y-4 rounded-card border border-border bg-card p-4 shadow-lift animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none sm:hidden">
          <LanguageRegionSelector isMobile />
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/login"
              className={`rounded-control border border-border py-3 text-center text-sm font-semibold text-foreground transition-colors active:bg-secondary ${DISPLAY}`}
            >
              {nav.login}
            </Link>
            <Link
              href="/register"
              className={`rounded-control border border-primary-dark bg-primary py-3 text-center text-sm font-bold text-primary-foreground transition-colors active:bg-primary-dark ${DISPLAY}`}
            >
              {nav.explore}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
