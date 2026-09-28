'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { LanguageRegionSelector } from '@/components/i18n/locale-selector';
import { Menu, X, ArrowUpRight, PawPrint } from 'lucide-react';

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
      className={`fixed top-0 left-0 right-0 z-50 px-3 transition-all duration-300 sm:px-4 ${
        scrolled ? 'pt-3' : 'pt-4'
      }`}
    >
      <div
        className={`relative mx-auto transition-all duration-300 ${
          scrolled
            ? 'max-w-6xl rounded-2xl border border-emerald-100 bg-white/90 px-4 py-2.5 shadow-md backdrop-blur-md'
            : 'max-w-7xl border-transparent bg-transparent px-2 py-2 sm:px-4 lg:px-8'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          
          {/* BRAND LOGO */}
          <Link href="/" className="group flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900 text-white transition-transform group-hover:scale-105">
              <PawPrint className="h-5 w-5" />
            </div>
            <span className="font-sans text-lg font-bold text-emerald-950 tracking-tight">
              Anima Unity<sup>®</sup>
            </span>
          </Link>

          {/* DESKTOP NAV LINKS */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
            <Link href="#features" className="hover:text-emerald-800 transition-colors">
              Features
            </Link>
            <Link href="#ecosystem" className="hover:text-emerald-800 transition-colors">
              Ecosystem
            </Link>
            <Link href="#community" className="hover:text-emerald-800 transition-colors">
              Community
            </Link>
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <LanguageRegionSelector />

            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-emerald-900"
            >
              {nav?.login || 'Sign In'}
            </Link>

            <Link
              href="/register"
              className="group flex items-center gap-1.5 rounded-full bg-emerald-900 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-emerald-800 active:scale-[0.98]"
            >
              <span>{nav?.explore || 'Explore Ecosystem'}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
            className="rounded-xl border border-neutral-200 bg-white p-2 text-neutral-900 transition-colors active:bg-neutral-100 sm:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* READING PROGRESS BAR */}
        <span
          ref={barRef}
          aria-hidden
          className={`pointer-events-none absolute inset-x-4 bottom-0 h-0.5 origin-left rounded-full bg-emerald-600 transition-opacity duration-300 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* MOBILE PANEL */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-6xl space-y-4 rounded-2xl border border-emerald-100 bg-white p-4 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200 sm:hidden">
          <LanguageRegionSelector isMobile />
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/login"
              className="rounded-xl border border-neutral-200 py-3 text-center text-sm font-semibold text-neutral-700 transition-colors active:bg-neutral-100"
            >
              {nav?.login || 'Sign In'}
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-emerald-900 py-3 text-center text-xs font-bold text-white transition-colors active:bg-emerald-800"
            >
              {nav?.explore || 'Explore Ecosystem'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
