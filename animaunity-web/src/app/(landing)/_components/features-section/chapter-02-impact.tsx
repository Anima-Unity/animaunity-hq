'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, Users, Building2, Calendar, TrendingUp } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import {
  ChapterStyles,
  handleSpotlight,
  resetSpotlight,
  useCountUp,
  useInView,
  vars,
} from './chapter-effects';

/** Sparkline dekoratif (viewBox 96x28). Ganti `spark` dengan data riil bila tersedia. */
const sparkPath = (v: number[], w = 96, h = 28, pad = 3) => {
  const min = Math.min(...v);
  const max = Math.max(...v);
  return v
    .map((y, i) => {
      const px = (i / (v.length - 1)) * w;
      const py = h - pad - ((y - min) / (max - min || 1)) * (h - pad * 2);
      return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(' ');
};

function StatValue({ value, active }: { value: string; active: boolean }) {
  const text = useCountUp(value, active);
  return <span className="tabular-nums">{text}</span>;
}

type HeartBurst = { id: number; x: number; s: number; d: number };

export function Chapter02Impact() {
  const { dictionary } = useLocale();
  const t = dictionary.impactChapter;
  const [activeStat, setActiveStat] = useState<number | null>(null);
  const [sectionRef, inView] = useInView<HTMLElement>();

  // Maskot: klik untuk memunculkan hati melayang
  const [hearts, setHearts] = useState<HeartBurst[]>([]);
  const heartId = useRef(0);
  const burst = () => {
    const batch: HeartBurst[] = Array.from({ length: 6 }, () => ({
      id: ++heartId.current,
      x: Math.round(Math.random() * 120 - 60),
      s: 0.8 + Math.random() * 0.8,
      d: Math.round(Math.random() * 200),
    }));
    setHearts((h) => [...h, ...batch]);
    window.setTimeout(() => setHearts((h) => h.filter((x) => !batch.some((b) => b.id === x.id))), 1800);
  };

  // Data Statistik Disesuaikan dengan Token Warna Design System
  const stats = [
    {
      id: 1,
      label: t.stats.happyPets,
      value: '120K+',
      trend: '+12%',
      icon: Heart,
      iconBg: 'bg-[#E8FAF3] text-[#14A068]', // Mint Green Token
      tone: 'text-[#14A068]',
      spot: 'rgba(20,160,104,0.14)',
      spark: [4, 6, 5, 8, 7, 10, 12],
    },
    {
      id: 2,
      label: t.stats.activeMembers,
      value: '45K+',
      trend: '+8%',
      icon: Users,
      iconBg: 'bg-[#EBF5FF] text-[#2563EB]', // Sky Blue Token
      tone: 'text-[#2563EB]',
      spot: 'rgba(37,99,235,0.12)',
      spark: [3, 4, 4, 6, 7, 7, 9],
    },
    {
      id: 3,
      label: t.stats.organizations,
      value: '1.2K+',
      trend: '+15%',
      icon: Building2,
      iconBg: 'bg-[#F0FDFA] text-[#0D9488]', // Teal/Mint Gradient Token
      tone: 'text-[#0D9488]',
      spot: 'rgba(13,148,136,0.14)',
      spark: [2, 3, 5, 4, 6, 8, 9],
    },
    {
      id: 4,
      label: t.stats.events,
      value: '850+',
      trend: '+24%',
      icon: Calendar,
      iconBg: 'bg-[#FFF1F2] text-[#E11D48]', // Sunset/Peach Token
      tone: 'text-[#E11D48]',
      spot: 'rgba(225,29,72,0.12)',
      spark: [1, 2, 4, 3, 6, 8, 11],
    },
  ];

  return (
    <section
      ref={sectionRef}
      data-in={inView}
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#dff2fb] via-[#e8f6ef] to-[#e1f3fe] pt-28 pb-28 sm:pt-32 sm:pb-32 lg:py-36 select-none"
    >
      <ChapterStyles />

      {/* TOP WAVE (hero wave dibalik vertikal) */}
      <div className="pointer-events-none absolute -top-px left-0 right-0 z-0 w-full overflow-hidden leading-none" aria-hidden>
        <svg className="relative block h-10 w-full text-white sm:h-16" style={{ transform: 'scaleY(-1)' }} viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

      {/* BOTTOM WAVE (sama dengan hero) */}
      <div className="pointer-events-none absolute -bottom-px left-0 right-0 z-0 w-full overflow-hidden leading-none" aria-hidden>
        <svg className="relative block h-10 w-full text-white sm:h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Dekorasi latar: glow lembut di belakang maskot & grid statistik */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-[8%] top-1/3 h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute right-[6%] top-1/4 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">

          {/* ============ LEFT COLUMN: HEADER & CTA ============ */}
          <div className="flex flex-col items-start space-y-4 lg:col-span-5">

            {/* Pill Badge */}
            <div
              className="ch-reveal mt-2 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-[#E8FAF3] px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#14A068] shadow-xs"
              style={vars({ '--d': '0ms' })}
            >
              <span className="text-[#14A068] animate-pulse">✦</span>
              <span>{t.badge}</span>
              <span className="text-neutral-300">•</span>
              <span className="text-neutral-500">{t.chapterLabel}</span>
            </div>

            {/* Headline + Heart & Red Doodle Underline */}
            <h2
              className="ch-reveal font-handwriting text-3xl sm:text-4xl lg:text-[44px] font-black leading-[1.15] text-[#0F2E21]"
              style={vars({ '--d': '100ms' })}
            >
              {t.titleLine1} <br />
              <span className="relative inline-block text-[#0F2E21]">
                {t.titleHighlight}
                {/* Heart Doodle */}
                <span className="absolute -right-7 top-0 rotate-12 font-sans text-2xl font-normal text-rose-500 transition-transform duration-300 hover:scale-125">
                  <span className="ch-beat">♡</span>
                </span>
                {/* Red/Pink Underline Doodle */}
                <svg
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-rose-400"
                  viewBox="0 0 200 15"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    className="ch-draw"
                    pathLength={1}
                    d="M2 8 C60 2, 140 12, 198 6"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            {/* Subtitle */}
            <p
              className="ch-reveal max-w-md text-xs sm:text-sm font-medium leading-relaxed text-[#64748B]"
              style={vars({ '--d': '200ms' })}
            >
              {t.description}
            </p>

            {/* CTA Button */}
            <div className="ch-reveal pt-1" style={vars({ '--d': '300ms' })}>
              <Link
                href="/impact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#14A068] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-900/10 transition-all duration-300 hover:bg-[#0E8052] hover:shadow-lg active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068] focus-visible:ring-offset-2"
              >
                <span className="ch-shine" aria-hidden />
                <span className="relative">{t.cta}</span>
                <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* ============ MIDDLE COLUMN: MASCOT & HANDWRITTEN DOODLE ============ */}
          <div className="relative flex flex-col items-center justify-center my-4 lg:my-0 lg:col-span-3">

            {/* Small steps create big changes - HandDrawn Text & Arrow */}
            <div
              className="ch-reveal relative mb-2 flex flex-col items-center lg:absolute lg:-top-14 lg:left-0 lg:mb-0 z-20 pointer-events-none"
              style={vars({ '--d': '350ms' })}
            >
              <span className="font-handwriting text-sm sm:text-base font-bold italic text-[#0F2E21] tracking-wide -rotate-6 text-center leading-tight drop-shadow-xs max-w-[8rem] text-balance">
                {t.smallSteps}
              </span>

              {/* Panah Doodle Menunjuk ke Maskot */}
              <span className="ch-nudge">
                <svg
                  className="h-8 w-8 text-[#14A068] mt-1 sm:mt-1.5 -translate-x-1 rotate-12"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path d="M10 4 C 14 12, 18 18, 20 25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M14 21 L 20 25 L 23 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>

            {/* Maskot Kucing Hijau — klik untuk hati melayang */}
            <div className="ch-reveal w-full max-w-[280px] sm:max-w-[320px]" style={vars({ '--d': '250ms' })}>
              <button
                type="button"
                onClick={burst}
                className="group relative flex h-60 sm:h-72 lg:h-80 w-full items-end justify-center rounded-3xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068]/40 active:scale-[0.97] transition-transform duration-200"
              >
                {/* Glow & bayangan tanah */}
                <span aria-hidden className="absolute inset-x-0 bottom-6 mx-auto h-40 w-40 rounded-full bg-[#14A068]/20 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-70" />
                <span aria-hidden className="ch-ground absolute inset-x-0 bottom-0 mx-auto h-3 w-24 rounded-full bg-emerald-900/15 blur-md" />

                <span className="ch-float relative flex h-full items-end justify-center">
                  <img
                    src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/404226ab-a8c2-4c38-97a5-5ba11ef465f0.png"
                    alt="Anima Unity Mascot"
                    draggable={false}
                    className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2 filter drop-shadow-sm"
                  />
                </span>

                {hearts.map((h) => (
                  <span
                    key={h.id}
                    aria-hidden
                    className="ch-heart left-1/2 bottom-1/2 text-xl text-rose-500"
                    style={{ ...vars({ '--x': `${h.x}px`, '--s': h.s }), animationDelay: `${h.d}ms` }}
                  >
                    ♥
                  </span>
                ))}
              </button>
            </div>
          </div>

          {/* ============ RIGHT COLUMN: KPI / METRIC CARD GRID 2x2 ============ */}
          <div className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {stats.map((s, i) => {
                const Icon = s.icon;
                const isActive = activeStat === s.id;

                return (
                  <div key={s.id} className="ch-reveal" style={vars({ '--d': `${200 + i * 100}ms` })}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      data-active={isActive}
                      onClick={() => setActiveStat(isActive ? null : s.id)}
                      onPointerMove={handleSpotlight}
                      onPointerLeave={resetSpotlight}
                      style={vars({ '--spot': s.spot })}
                      className={`ch-tilt group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-4.5 text-left transition-all duration-300 cursor-pointer select-none shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068]/40 ${
                        isActive
                          ? 'border-[#14A068] ring-2 ring-[#14A068]/20 shadow-md -translate-y-1 bg-gradient-to-br from-white to-[#E8FAF3]'
                          : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-md hover:-translate-y-1 active:scale-95'
                      }`}
                    >
                      <span aria-hidden className="ch-spot" />

                      {/* Top Row: Icon Container & Trend Indicator */}
                      <div className="relative z-10 flex items-center justify-between mb-3">
                        <div className={`ch-ico flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${s.iconBg}`}>
                          <Icon className="h-5 w-5 stroke-[2.2]" />
                        </div>

                        {/* Trend Badge ala Design System Metric Card */}
                        <div className="flex items-center gap-0.5 text-[10px] font-bold text-[#14A068] bg-[#E8FAF3] px-1.5 py-0.5 rounded-md">
                          <TrendingUp className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          <span>{s.trend}</span>
                        </div>
                      </div>

                      {/* Value & Label */}
                      <div className="relative z-10">
                        <div className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#1F2937] leading-none mb-1">
                          <StatValue value={s.value} active={inView} />
                        </div>
                        <div className="text-[11px] sm:text-xs font-medium text-[#64748B]">
                          {s.label}
                        </div>

                        {/* Sparkline dekoratif */}
                        <svg className={`mt-3 h-7 w-24 ${s.tone}`} viewBox="0 0 96 28" fill="none" aria-hidden>
                          <path d={`${sparkPath(s.spark)} L96,28 L0,28 Z`} fill="currentColor" className="opacity-10" />
                          <path
                            className="ch-draw"
                            pathLength={1}
                            d={sparkPath(s.spark)}
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ transitionDelay: `${600 + i * 120}ms` }}
                          />
                        </svg>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
