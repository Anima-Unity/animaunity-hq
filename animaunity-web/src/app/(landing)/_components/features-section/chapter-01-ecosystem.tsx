'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ShieldCheck, HeartHandshake, QrCode, Stethoscope } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import { ChapterStyles, handleSpotlight, resetSpotlight, useInView, vars } from './chapter-effects';

export function Chapter01Ecosystem() {
  const { dictionary } = useLocale();
  const t = dictionary.ecosystemChapter;
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [sectionRef, inView] = useInView<HTMLElement>();

  const pillars = [
    {
      id: 'identity',
      title: t.pillars.identity.title,
      desc: t.pillars.identity.desc,
      icon: ShieldCheck,
      image: 'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/61af6855-1ba4-4039-877a-69e825332ed0.png',
      iconBg: 'bg-[#10b981] text-white group-hover:rotate-6',
      linkColor: 'text-[#059669]',
      glowColor: 'ring-2 ring-emerald-500 shadow-emerald-500/20 -translate-y-2',
      href: '#identity',
      bar: 'bg-[#10b981]',
      spot: 'rgba(16,185,129,0.18)',
    },
    {
      id: 'relationships',
      title: t.pillars.relationships.title,
      desc: t.pillars.relationships.desc,
      icon: HeartHandshake,
      image: 'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/d3b1db85-51f3-4e0d-b54c-1e79c5f7a4bc.png',
      iconBg: 'bg-[#f43f5e] text-white group-hover:-rotate-6',
      linkColor: 'text-[#e11d48]',
      glowColor: 'ring-2 ring-rose-500 shadow-rose-500/20 -translate-y-2',
      href: '#relationships',
      bar: 'bg-[#f43f5e]',
      spot: 'rgba(244,63,94,0.16)',
    },
    {
      id: 'health',
      title: t.pillars.health.title,
      desc: t.pillars.health.desc,
      icon: Stethoscope,
      image: 'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/3acae9be-9ceb-4035-9be7-a691e73408b1.png',
      iconBg: 'bg-[#f59e0b] text-white group-hover:rotate-6',
      linkColor: 'text-[#d97706]',
      glowColor: 'ring-2 ring-amber-500 shadow-amber-500/20 -translate-y-2',
      href: '#health',
      bar: 'bg-[#f59e0b]',
      spot: 'rgba(245,158,11,0.18)',
    },
    {
      id: 'integration',
      title: t.pillars.integration.title,
      desc: t.pillars.integration.desc,
      icon: QrCode,
      image: 'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ca905efb-49fc-42f7-9fe7-d68225e6e489.png',
      iconBg: 'bg-[#8b5cf6] text-white group-hover:-rotate-6',
      linkColor: 'text-[#7c3aed]',
      glowColor: 'ring-2 ring-purple-500 shadow-purple-500/20 -translate-y-2',
      href: '#integration',
      bar: 'bg-[#8b5cf6]',
      spot: 'rgba(139,92,246,0.16)',
    },
  ];

  const active = pillars.find((p) => p.id === activeCard) ?? null;

  return (
    <section
      ref={sectionRef}
      data-in={inView}
      className="relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20 select-none"
    >
      <ChapterStyles />

      {/* Dekorasi latar: glow lembut + dot-grid yang memudar ke tepi */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-24 top-8 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-purple-200/30 blur-3xl" />
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(#a7f3d0_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">

          {/* ============ LEFT COLUMN ============ */}
          <div className="flex flex-col items-start space-y-4 lg:col-span-4">
            <div
              className="ch-reveal inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/50 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-800"
              style={vars({ '--d': '0ms' })}
            >
              <span className="text-emerald-600 animate-pulse">✦</span>
              <span>{t.badge}</span>
              <span className="text-neutral-300">•</span>
              <span className="text-neutral-500">{t.chapterLabel}</span>
            </div>

            <h2
              className="ch-reveal font-handwriting text-3xl sm:text-4xl lg:text-[40px] font-black leading-[1.15] text-[#0b3c29]"
              style={vars({ '--d': '100ms' })}
            >
              {t.titleLine1} <br className="hidden sm:inline" />
              {t.titleLine2} <br className="hidden sm:inline" />
              <span className="relative inline-block text-[#0b3c29]">
                {t.titleHighlight}
                <span className="absolute -right-6 top-0 rotate-12 font-sans text-xl font-normal text-emerald-600 transition-transform duration-300 hover:scale-125">
                  <span className="ch-beat">♡</span>
                </span>
                <svg
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-emerald-500"
                  viewBox="0 0 200 15"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    className="ch-draw"
                    pathLength={1}
                    d="M2 6 C50 2, 150 10, 198 5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p
              className="ch-reveal max-w-md text-xs sm:text-sm font-medium leading-relaxed text-neutral-600"
              style={vars({ '--d': '200ms' })}
            >
              {t.description}
            </p>

            <div className="ch-reveal pt-2" style={vars({ '--d': '300ms' })}>
              <Link
                href="/features"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#093828] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-[#06291d] hover:shadow-lg hover:shadow-emerald-900/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                <span className="ch-shine" aria-hidden />
                <span className="relative">{t.cta}</span>
                <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Navigator pilar: sinkron dengan kartu di kanan */}
            <div className="ch-reveal pt-2" style={vars({ '--d': '400ms' })}>
              <div className="flex items-center gap-1" role="group">
                {pillars.map((p) => {
                  const on = activeCard === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-label={p.title}
                      aria-pressed={on}
                      onClick={() => setActiveCard(p.id)}
                      onMouseEnter={() => setActiveCard(p.id)}
                      onFocus={() => setActiveCard(p.id)}
                      className="flex h-6 items-center px-0.5 focus-visible:outline-none"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          on ? `w-7 ${p.bar}` : 'w-2 bg-neutral-200 hover:bg-neutral-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <div className="mt-1 h-4 text-[11px] font-bold text-neutral-500" aria-live="polite">
                {active && (
                  <span key={active.id} className="ch-fade-up inline-block">
                    {active.title}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* ============ RIGHT COLUMN: CARDS GRID ============ */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8 lg:grid-cols-4">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              const isActive = activeCard === p.id;

              return (
                <div key={p.id} className="ch-reveal" style={vars({ '--d': `${200 + i * 110}ms` })}>
                  <Link
                    href={p.href}
                    data-active={isActive}
                    onClick={() => setActiveCard(p.id)}
                    onMouseEnter={() => setActiveCard(p.id)}
                    onFocus={() => setActiveCard(p.id)}
                    onPointerMove={handleSpotlight}
                    onPointerLeave={resetSpotlight}
                    style={vars({ '--spot': p.spot })}
                    className={`ch-tilt group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-neutral-100 bg-white p-3.5 sm:p-4 shadow-md cursor-pointer hover:-translate-y-2 hover:shadow-xl active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      isActive ? p.glowColor : ''
                    }`}
                  >
                    <span aria-hidden className="ch-spot" />

                    <div className="relative z-10">
                      {/* Image Zoom Effect */}
                      <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-xl bg-neutral-50 sm:rounded-2xl">
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-1"
                        />
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        />
                        <span
                          aria-hidden
                          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-neutral-800 opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 -translate-y-1 group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      {/* Icon & Title */}
                      <div className="mb-1.5 flex items-center gap-2">
                        <div
                          className={`ch-ico flex h-6 w-6 shrink-0 items-center justify-center rounded-full sm:h-7 sm:w-7 transition-all duration-300 ${p.iconBg}`}
                        >
                          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </div>
                        <h3 className="text-xs sm:text-sm font-extrabold text-neutral-900 group-hover:text-emerald-950">
                          {p.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-[10px] sm:text-xs font-normal leading-relaxed text-neutral-500 line-clamp-3 sm:line-clamp-none">
                        {p.desc}
                      </p>
                    </div>

                    {/* Card Link Action */}
                    <div className="relative z-10 pt-3 sm:pt-4">
                      <span className={`inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold ${p.linkColor}`}>
                        {t.learnMore}
                        <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </span>
                    </div>

                    {/* Aksen warna pilar di dasar kartu */}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 bottom-0 h-1 origin-left transition-transform duration-500 ${p.bar} ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
