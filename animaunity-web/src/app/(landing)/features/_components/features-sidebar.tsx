'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useEffect, useRef, useState } from 'react';
import {
  LayoutGrid,
  Shield,
  Heart,
  Activity,
  Cpu,
  Users,
  PawPrint,
  ChevronRight,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import type { FeaturesSidebarDictionary } from './features-sidebar.dictionary';

interface CategoryItem {
  id: keyof FeaturesSidebarDictionary['categories'];
  icon: React.ElementType;
}

const categories: CategoryItem[] = [
  { id: 'all', icon: LayoutGrid },
  { id: 'identity', icon: Shield },
  { id: 'relationships', icon: Heart },
  { id: 'health', icon: Activity },
  { id: 'integration', icon: Cpu },
  { id: 'community', icon: Users },
];

// Tinggi item (h-12 = 3rem) + gap (gap-1 = 0.25rem). Dipakai untuk menggeser indikator aktif.
const ITEM_STEP_REM = 3.25;
// Selama smooth-scroll hasil klik, scroll-spy dijeda supaya indikator tidak "berkedip" di section lain.
const SCROLL_LOCK_MS = 900;

interface FloatingHeart {
  id: number;
  left: number;
  dx: number;
}

// Keyframes lokal (tanpa tanda kutip agar aman di-inject). Boleh dipindah ke globals.css.
const KEYFRAMES = `@keyframes fsb-heart{0%{opacity:0;transform:translate(0,0) scale(.5)}15%{opacity:1}100%{opacity:0;transform:translate(var(--dx,0px),-96px) scale(1.15)}}`;

export function FeaturesSidebar() {
  const { dictionary } = useLocale();
  const t = dictionary.featuresSidebar;
  const [activeSection, setActiveSection] = useState('all');
  const [progress, setProgress] = useState(0);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  const lockUntil = useRef(0);
  const updateRef = useRef<(() => void) | null>(null);
  const heartId = useRef(0);
  const timers = useRef<number[]>([]);

  // URL Gambar Ilustrasi Better Together dari link yang diberikan
  const betterTogetherImage =
    'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ec99649f-6fc4-4fa3-831e-6a9a6bb495ef.png';

  const activeIndex = Math.max(
    0,
    categories.findIndex((c) => c.id === activeSection),
  );

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    window.requestAnimationFrame(() => {
      lockUntil.current = performance.now() + SCROLL_LOCK_MS;
    });
    timers.current.push(
      window.setTimeout(() => updateRef.current?.(), SCROLL_LOCK_MS + 60),
    );

    if (id === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Deteksi Otomatis Posisi Scroll untuk Highlight Menu + progress halaman
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.round(Math.min(1, Math.max(0, y / max)) * 100) : 0);

      if (performance.now() < lockUntil.current) return;

      const probe = y + 200;
      let current = 'all';
      for (const cat of categories) {
        if (cat.id === 'all') continue;
        const el = document.getElementById(cat.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (probe >= top && probe < top + el.offsetHeight) {
          current = cat.id;
          break;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    updateRef.current = update;
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    },
    [],
  );

  // Klik maskot -> hati beterbangan
  const handleMascotClick = () => {
    const batch: FloatingHeart[] = Array.from({ length: 5 }, () => ({
      id: heartId.current++,
      left: 30 + Math.round(Math.random() * 40),
      dx: Math.round((Math.random() - 0.5) * 90),
    }));
    const ids = new Set(batch.map((h) => h.id));
    setHearts((prev) => [...prev, ...batch]);
    timers.current.push(
      window.setTimeout(() => setHearts((prev) => prev.filter((h) => !ids.has(h.id))), 1100),
    );
  };

  return (
    <div className="sticky top-28 space-y-6 select-none">
      <style dangerouslySetInnerHTML={{ __html: KEYFRAMES }} />

      {/* 1. LIST NAVIGASI KATEGORI */}
      <nav className="relative overflow-hidden rounded-3xl border border-emerald-900/5 bg-white p-3 shadow-xs">
        {/* Progress baca halaman */}
        <div className="absolute inset-x-0 top-0 h-0.5 bg-emerald-900/5">
          <div
            className="h-full origin-left bg-emerald-500 transition-transform duration-200 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <div className="relative flex flex-col gap-1 pt-1">
          {/* Indikator aktif yang meluncur antar item */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-12 rounded-2xl bg-[#e7f7f0] shadow-2xs transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none"
            style={{ transform: `translateY(${activeIndex * ITEM_STEP_REM}rem)` }}
          />

          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeSection === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToSection(cat.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`group relative z-10 flex h-12 w-full items-center gap-3.5 rounded-2xl px-4 text-sm font-semibold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-emerald-500/60 ${
                  isActive
                    ? 'text-[#0d3827] font-bold'
                    : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
                }`}
              >
                <Icon
                  className={`h-4.5 w-4.5 transition-all duration-200 group-hover:scale-110 ${
                    isActive ? 'text-[#0d3827]' : 'text-neutral-400'
                  }`}
                />
                <span>{t.categories[cat.id]}</span>
                <ChevronRight
                  className={`ml-auto h-4 w-4 transition-all duration-200 ${
                    isActive
                      ? 'translate-x-0 text-[#0d3827] opacity-100'
                      : '-translate-x-1 text-neutral-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* 2. ILUSTRASI MASCOT & DOODLE "BETTER TOGETHER" */}
      <div className="group/mascot relative px-2 pt-2 text-center">
        {/* Coretan / Doodle Teks di Atas Ilustrasi */}
        <div className="absolute right-4 top-0 z-10 rotate-6 font-handwriting text-sm font-extrabold leading-tight text-[#0d3827] transition-transform duration-300 group-hover/mascot:rotate-[10deg]">
          {t.betterTogetherLine1} <br /> {t.betterTogetherLine2}
          <span className="-mt-1 block text-xs font-normal text-emerald-600">
            ♡ ♡
          </span>
        </div>

        {/* Gambar Maskot (klik untuk hati beterbangan) */}
        <button
          type="button"
          onClick={handleMascotClick}
          className="relative mx-auto block w-full max-w-[200px] cursor-pointer rounded-3xl outline-none transition-transform duration-300 hover:-rotate-2 hover:scale-105 focus-visible:ring-2 focus-visible:ring-emerald-500/60 active:scale-95"
        >
          <img
            src={betterTogetherImage}
            alt={t.betterTogetherAlt}
            draggable={false}
            className="h-auto w-full object-contain drop-shadow-sm"
          />
          {hearts.map((h) => (
            <span
              key={h.id}
              aria-hidden
              className="pointer-events-none absolute bottom-1/3 z-20 animate-[fsb-heart_1000ms_ease-out_forwards] text-base text-rose-400 motion-reduce:hidden"
              style={{ left: `${h.left}%`, '--dx': `${h.dx}px` } as React.CSSProperties}
            >
              ♡
            </span>
          ))}
        </button>
      </div>

      {/* 3. CARD INFO WIDGET (ECOSYSTEM) */}
      <div className="group/eco relative space-y-3 overflow-hidden rounded-3xl border border-emerald-100 bg-[#edf8f3] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-emerald-900/5">
        <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-emerald-200/40 blur-2xl transition-transform duration-500 group-hover/eco:scale-150" />

        <h4 className="relative font-handwriting text-lg font-black leading-snug text-[#0d3827]">
          {t.ecosystemTitleLine1} <br /> {t.ecosystemTitleLine2}
        </h4>

        <p className="relative text-[11px] font-medium leading-relaxed text-neutral-600">
          {t.ecosystemDescription}
        </p>

        {/* Paw Icon Badge + ring progress scroll */}
        <div className="relative flex items-center justify-between pt-1">
          <div className="relative h-9 w-9">
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="16" strokeWidth="2" className="stroke-emerald-200/70" />
              <circle
                cx="18"
                cy="18"
                r="16"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={100}
                strokeDashoffset={100 - progress}
                className="stroke-emerald-500 transition-[stroke-dashoffset] duration-200"
              />
            </svg>
            <div className="absolute inset-1 inline-flex items-center justify-center rounded-full bg-emerald-200/60 text-[#0d3827] transition-transform duration-300 group-hover/eco:rotate-12 group-hover/eco:scale-110">
              <PawPrint className="h-3.5 w-3.5" />
            </div>
          </div>
          <span className="text-[10px] font-bold tabular-nums text-emerald-700">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
