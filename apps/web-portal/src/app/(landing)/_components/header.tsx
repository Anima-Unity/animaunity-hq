'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { LanguageRegionSelector } from '@/components/i18n/locale-selector';
import { Shield, Menu, X, ArrowUpRight, Activity } from 'lucide-react';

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/80 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* BRAND IDENTITY */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-10 w-10 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-black shadow-md shadow-primary/20 transition-transform group-hover:scale-105">
              <Shield className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-black tracking-tight text-foreground flex items-center gap-1.5">
                ANIMA UNITY
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground font-bold">
                OS FOR ANIMAL WELFARE
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION LINKS */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
            <a href="#ecosystem" className="hover:text-primary transition-colors flex items-center gap-1">
              <span>{nav.ecosystem}</span>
            </a>
            <a href="#identity" className="hover:text-primary transition-colors">
              {nav.identity}
            </a>
            <a href="#relationships" className="hover:text-primary transition-colors">
              {nav.relationships}
            </a>
            <a href="#integration" className="hover:text-primary transition-colors">
              {nav.integration}
            </a>
            <a href="#community" className="hover:text-primary transition-colors">
              {nav.community}
            </a>
          </nav>

          {/* RIGHT ACTIONS (LOCALE + CTA) */}
          <div className="hidden sm:flex items-center gap-4">
            <LanguageRegionSelector />

            <Link
              href="/login"
              className="text-xs font-mono uppercase tracking-wider font-bold text-foreground hover:text-primary transition-colors px-3 py-2"
            >
              {nav.login}
            </Link>

            <Link
              href="/register"
              className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-mono uppercase font-bold tracking-wider shadow-md hover:shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-1.5"
            >
              <span>{nav.explore}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 rounded-xl bg-card border border-border/80 text-foreground"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU EXPANDED */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-card/95 backdrop-blur-2xl border-b border-border/80 p-6 space-y-6 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-4 text-sm font-mono uppercase font-bold text-foreground">
            <a href="#ecosystem" onClick={() => setMobileMenuOpen(false)}>
              {nav.ecosystem}
            </a>
            <a href="#identity" onClick={() => setMobileMenuOpen(false)}>
              {nav.identity}
            </a>
            <a href="#relationships" onClick={() => setMobileMenuOpen(false)}>
              {nav.relationships}
            </a>
            <a href="#integration" onClick={() => setMobileMenuOpen(false)}>
              {nav.integration}
            </a>
            <a href="#community" onClick={() => setMobileMenuOpen(false)}>
              {nav.community}
            </a>
          </nav>

          <div className="pt-4 border-t border-border/60 space-y-4">
            <LanguageRegionSelector isMobile />
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/login"
                className="py-3 text-center rounded-xl border border-border/80 font-mono text-xs uppercase font-bold text-foreground"
              >
                {nav.login}
              </Link>
              <Link
                href="/register"
                className="py-3 text-center rounded-xl bg-primary text-primary-foreground font-mono text-xs uppercase font-bold"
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
