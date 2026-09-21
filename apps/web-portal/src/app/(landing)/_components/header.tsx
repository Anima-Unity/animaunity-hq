'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { LanguageRegionSelector } from '@/components/i18n/locale-selector';
import { Shield, Menu, X, ArrowUpRight } from 'lucide-react';

export function Header() {
  const { dictionary } = useLocale();
  const { nav } = dictionary;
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
      className={`fixed top-0 left-0 right-0 z-50 px-3 transition-all duration-500 sm:px-4 ${
        scrolled ? 'pt-3' : 'pt-4'
      }`}
    >
      {/* FLOATING ISLAND: transparan di atas, berubah jadi kapsul kaca saat scroll */}
      <div
        className={`relative mx-auto rounded-2xl border transition-all duration-500 ${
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

        {/* READING PROGRESS (pasif, tanpa navigasi) */}
        <span
          ref={barRef}
          aria-hidden
          className={`pointer-events-none absolute inset-x-6 bottom-0 h-0.5 origin-left rounded-full bg-linear-to-r from-amber-400 via-rose-400 to-violet-400 transition-opacity duration-500 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* MOBILE MENU EXPANDED */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-6xl space-y-4 rounded-2xl border border-border/80 bg-card/95 p-4 shadow-xl shadow-black/10 backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none sm:hidden">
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
      )}
    </header>
  );
}
