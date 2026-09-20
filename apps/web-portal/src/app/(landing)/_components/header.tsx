'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { LanguageRegionSelector } from '@/components/i18n/locale-selector';
import { Shield, Menu, X, ArrowUpRight } from 'lucide-react';

/* Dot warna = pilar yang sama dengan hero. Urutan link tidak berubah. */
const NAV_ITEMS = [
  { href: '#ecosystem', key: 'ecosystem', dot: 'bg-primary' },
  { href: '#identity', key: 'identity', dot: 'bg-amber-500' },
  { href: '#relationships', key: 'relationships', dot: 'bg-rose-500' },
  { href: '#integration', key: 'integration', dot: 'bg-sky-500' },
  { href: '#community', key: 'community', dot: 'bg-violet-500' },
] as const;

export function Header() {
  const { dictionary } = useLocale();
  const { nav } = dictionary;
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-3 transition-all duration-500 sm:px-4 ${
        scrolled ? 'pt-3' : 'pt-4'
      }`}
    >
      {/* FLOATING ISLAND: transparan di atas, berubah jadi kapsul kaca saat scroll */}
      <div
        className={`mx-auto rounded-2xl border transition-all duration-500 ${
          scrolled
            ? 'max-w-6xl border-border/70 bg-background/75 px-4 py-2 shadow-lg shadow-black/5 backdrop-blur-xl'
            : 'max-w-7xl border-transparent bg-transparent px-2 py-2 sm:px-4 lg:px-8'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* BRAND IDENTITY */}
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <div className="rounded-2xl bg-linear-to-br from-amber-400 via-rose-400 to-violet-400 p-px shadow-md shadow-primary/10 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[15px] bg-primary font-black text-primary-foreground">
                <Shield className="h-5 w-5" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="flex items-center gap-1.5 text-base font-black tracking-tight text-foreground">
                ANIMA UNITY
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 motion-reduce:animate-none" />
              </span>
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                OS FOR ANIMAL WELFARE
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION LINKS */}
          <nav className="hidden items-center gap-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground lg:flex xl:gap-1 xl:text-xs">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="group relative rounded-full px-2.5 py-2 transition-colors hover:bg-secondary/60 hover:text-primary xl:px-3"
              >
                <span>{nav[item.key]}</span>
                <span
                  aria-hidden
                  className={`absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 scale-0 rounded-full opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 ${item.dot}`}
                />
              </a>
            ))}
          </nav>

          {/* RIGHT ACTIONS (LOCALE + CTA) */}
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <LanguageRegionSelector />

            <Link
              href="/login"
              className="rounded-full px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:bg-secondary/60 hover:text-primary"
            >
              {nav.login}
            </Link>

            <Link
              href="/register"
              className="group flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 active:scale-95"
            >
              <span>{nav.explore}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
            className="rounded-xl border border-border/80 bg-card p-2 text-foreground transition-all active:scale-95 sm:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU EXPANDED */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-6xl space-y-5 rounded-2xl border border-border/80 bg-card/95 p-4 shadow-xl shadow-black/10 backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-200 sm:hidden">
          <nav className="flex flex-col font-mono text-sm font-bold uppercase text-foreground">
            {NAV_ITEMS.map((item, i) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{ animationDelay: `${i * 45}ms` }}
                className="group flex items-center justify-between rounded-xl px-3 py-3.5 transition-colors animate-in fade-in slide-in-from-top-2 fill-mode-backwards duration-300 active:bg-secondary"
              >
                <span className="flex items-center gap-3">
                  <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                  <span>{nav[item.key]}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-active:translate-x-0.5" />
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-border/60 pt-4">
            <LanguageRegionSelector isMobile />
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/login"
                className="rounded-xl border border-border/80 py-3 text-center font-mono text-xs font-bold uppercase text-foreground transition-colors active:bg-secondary"
              >
                {nav.login}
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-primary py-3 text-center font-mono text-xs font-bold uppercase text-primary-foreground shadow-md shadow-primary/20 transition-transform active:scale-95"
              >
                {nav.explore}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
