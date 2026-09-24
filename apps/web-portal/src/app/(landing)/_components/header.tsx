'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Fredoka } from 'next/font/google';
import { useLocale } from '@/components/i18n/locale-provider';
import { LanguageRegionSelector } from '@/components/i18n/locale-selector';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const fredokaFont = Fredoka({
  subsets: ['latin'],
  weight: ['700'],
});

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
            ? 'max-w-6xl rounded-2xl border border-neutral-300/80 bg-white/90 px-4 py-2.5 shadow-md backdrop-blur-md'
            : 'max-w-7xl border-transparent bg-transparent px-2 py-2 sm:px-4 lg:px-8'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* BRAND LOGO (MATCHING REFERENCE IMAGE) */}
          <Link href="/" className="group flex shrink-0 items-center gap-2">
            {/* BIG PINK 'A' WITH SPARKLE STAR */}
            <div className="relative flex items-center justify-center">
              <span className={`${fredokaFont.className} text-3xl font-extrabold leading-none text-pink-500 transition-transform group-hover:scale-105`}>
                A
              </span>
              <svg
                className="absolute -top-1 -right-2 h-3.5 w-3.5 fill-pink-500 text-pink-500"
                viewBox="0 0 24 24"
              >
                <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
              </svg>
            </div>

            {/* STACKED 'anima' AND 'unity.' */}
            <div className={`flex flex-col leading-none ${fredokaFont.className} text-slate-900`}>
              <span className="text-[15px] font-extrabold tracking-tight transition-colors group-hover:text-pink-600">
                anima
              </span>
              <span className="text-[15px] font-extrabold tracking-tight transition-colors group-hover:text-pink-600 -mt-0.5">
                unity.
              </span>
            </div>
          </Link>

          {/* DESKTOP ACTIONS */}
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <LanguageRegionSelector />

            <Link
              href="/login"
              className="font-heading rounded-xl px-4 py-2 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100"
            >
              {nav.login}
            </Link>

            <Link
              href="/register"
              className="group font-heading flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white shadow-xs transition-all hover:bg-primary-dark hover:shadow-md active:translate-y-px"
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
            className="rounded-xl border border-neutral-300 bg-white p-2 text-neutral-900 transition-colors active:bg-neutral-100 sm:hidden"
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
        <div className="mx-auto mt-2 max-w-6xl space-y-4 rounded-2xl border border-neutral-300 bg-white p-4 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none sm:hidden">
          <LanguageRegionSelector isMobile />
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/login"
              className="font-heading rounded-xl border border-neutral-300 py-3 text-center text-sm font-semibold text-neutral-900 transition-colors active:bg-neutral-100"
            >
              {nav.login}
            </Link>
            <Link
              href="/register"
              className="font-heading rounded-xl bg-primary py-3 text-center text-sm font-bold text-white transition-colors active:bg-primary-dark"
            >
              {nav.explore}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
