'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  PawPrint,
  Home,
  HeartPulse,
  Heart,
  HandHeart,
  Users,
  ArrowRight,
  Sparkles,
  Check,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import { ChapterStyles, handleSpotlight, resetSpotlight, useInView, vars } from './chapter-effects';

export function Chapter03Community() {
  const { dictionary } = useLocale();
  const t = dictionary.communityChapter;
  const [activeRole, setActiveRole] = useState<number | null>(null);
  const [hop, setHop] = useState(0); // memicu maskot "melompat" saat peran dipilih
  const [sectionRef, inView] = useInView<HTMLElement>();
  const roleRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Data Peran Komunitas (Sesuai Token Warna & Presisi Design System Mockup)
  const roles = [
    {
      id: 1,
      label: t.roles.petOwner,
      icon: PawPrint,
      // Mint Green Token (#E7F7F2 bg, #059669 icon)
      iconBg: 'bg-[#E7F7F2] text-[#059669]',
      solid: 'bg-[#059669] text-white',
      spot: 'rgba(5,150,105,0.14)',
    },
    {
      id: 2,
      label: t.roles.shelters,
      icon: Home,
      // Emerald / Teal Token (#E6F4F1 bg, #0D9488 icon)
      iconBg: 'bg-[#E6F4F1] text-[#0D9488]',
      solid: 'bg-[#0D9488] text-white',
      spot: 'rgba(13,148,136,0.14)',
    },
    {
      id: 3,
      label: t.roles.vet,
      icon: HeartPulse,
      // Soft Lavender / Purple Token (#F3E8FF bg, #9333EA icon)
      iconBg: 'bg-[#F3E8FF] text-[#9333EA]',
      solid: 'bg-[#9333EA] text-white',
      spot: 'rgba(147,51,234,0.12)',
    },
    {
      id: 4,
      label: t.roles.volunteers,
      icon: Heart,
      // Soft Pink / Rose Token (#FFE4E6 bg, #E11D48 icon)
      iconBg: 'bg-[#FFE4E6] text-[#E11D48]',
      solid: 'bg-[#E11D48] text-white',
      spot: 'rgba(225,29,72,0.12)',
    },
    {
      id: 5,
      label: t.roles.donors,
      icon: HandHeart,
      // Soft Peach / Orange Token (#FFEDD5 bg, #EA580C icon)
      iconBg: 'bg-[#FFEDD5] text-[#EA580C]',
      solid: 'bg-[#EA580C] text-white',
      spot: 'rgba(234,88,12,0.12)',
    },
    {
      id: 6,
      label: t.roles.partners,
      icon: Users,
      // Soft Sky / Light Blue Token (#E0F2FE bg, #0284C7 icon)
      iconBg: 'bg-[#E0F2FE] text-[#0284C7]',
      solid: 'bg-[#0284C7] text-white',
      spot: 'rgba(2,132,199,0.12)',
    },
  ];

  const selected = roles.find((r) => r.id === activeRole) ?? null;
  const SelectedIcon = selected?.icon;

  // Klik: pilih / batalkan pilihan
  const toggleRole = (id: number) => {
    setActiveRole((prev) => (prev === id ? null : id));
    setHop((h) => h + 1);
  };

  // Keyboard: panah / Home / End memindahkan fokus + pilihan
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const cur = Math.max(0, roles.findIndex((r) => r.id === (activeRole ?? roles[0].id)));
    let next = cur;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (cur + 1) % roles.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (cur - 1 + roles.length) % roles.length;
    else if (e.key === 'Home') next = 0;
    else next = roles.length - 1;
    setActiveRole(roles[next].id);
    setHop((h) => h + 1);
    roleRefs.current[next]?.focus();
  };

  const hopClass = hop === 0 ? '' : hop % 2 ? 'ch-hop-a' : 'ch-hop-b';

  return (
    <section
      ref={sectionRef}
      data-in={inView}
      className="relative w-full bg-white py-10 sm:py-16 select-none overflow-hidden"
    >
      <ChapterStyles />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Outer Container dengan Polesan Enterprise */}
        <div
          className="ch-reveal relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-emerald-100/80 bg-[#F4FAF7]/70 p-6 sm:p-8 lg:p-10 backdrop-blur-xs"
          style={vars({ '--d': '0ms' })}
        >
          {/* Dekorasi latar: glow lembut + jejak kaki samar */}
          <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl" />
            <div className="absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />
            <PawPrint className="absolute right-6 top-6 h-10 w-10 rotate-12 text-emerald-300/40" />
            <PawPrint className="absolute bottom-6 left-[38%] h-8 w-8 -rotate-12 text-emerald-300/30" />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">

            {/* ============ (A) KIRI: MASCOTS & DOODLE ============ */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-4 order-first lg:order-none">

              {/* "Together We Care ♡" Doodle Text + Panah Proporsional */}
              <div
                className="ch-reveal relative mb-1 flex flex-col items-center pointer-events-none z-10"
                style={vars({ '--d': '250ms' })}
              >
                <span className="font-handwriting text-lg sm:text-xl font-bold italic text-[#0F2E21] tracking-wide -rotate-3 text-center leading-tight drop-shadow-2xs">
                  {t.togetherWeCare}{' '}
                  <span className="ch-beat text-rose-500 font-sans not-italic">♡</span>
                </span>

                {/* Panah Doodle Menunjuk Maskot */}
                <span className="ch-nudge">
                  <svg
                    className="h-7 w-7 text-[#14A068] mt-1 my-0.5"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path d="M16 3 C 18 11, 15 18, 16 25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M11 20 L 16 26 L 21 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>

              {/* Maskot Tiga Karakter — bereaksi saat peran dipilih */}
              <div
                className="ch-reveal relative h-48 sm:h-56 lg:h-60 w-full max-w-[280px] sm:max-w-[320px] flex items-end justify-center"
                style={vars({ '--d': '150ms' })}
              >
                <span aria-hidden className="absolute inset-x-0 bottom-4 mx-auto h-32 w-40 rounded-full bg-[#14A068]/20 blur-2xl" />
                <span className={`relative flex h-full items-end justify-center ${hopClass}`}>
                  <img
                    src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/a783081e-02a6-4506-b186-207ab1f69bf9.png"
                    alt="Anima Unity Community Mascots"
                    draggable={false}
                    className="h-full w-auto object-contain filter drop-shadow-xs transition-transform duration-300 hover:scale-102"
                  />
                </span>
              </div>
            </div>

            {/* ============ (B) TENGAH: TEXT CONTENT & CTA ============ */}
            <div className="flex flex-col items-start space-y-3.5 sm:space-y-4 lg:col-span-4">

              {/* Pill Badge */}
              <div
                className="ch-reveal inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-[#E8FAF3] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#14A068]"
                style={vars({ '--d': '100ms' })}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#14A068] animate-pulse" />
                <span>{t.badge}</span>
                <span className="text-neutral-300">•</span>
                <span className="text-neutral-500">{t.chapterLabel}</span>
              </div>

              {/* Headline */}
              <h2
                className="ch-reveal font-handwriting text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F2E21] leading-[1.18] tracking-tight"
                style={vars({ '--d': '200ms' })}
              >
                {t.titleLine1} <br />
                {t.titleLine2}
              </h2>

              {/* Subtitle */}
              <p
                className="ch-reveal text-xs sm:text-sm font-medium leading-relaxed text-[#526058] max-w-sm"
                style={vars({ '--d': '300ms' })}
              >
                {t.description}
              </p>

              {/* CTA Button */}
              <div className="ch-reveal pt-1 sm:pt-2" style={vars({ '--d': '400ms' })}>
                <Link
                  href="/community"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#0F2E21] px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-950/10 transition-all duration-300 hover:bg-[#14A068] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068] focus-visible:ring-offset-2"
                >
                  <span className="ch-shine" aria-hidden />
                  <span className="relative">{t.cta}</span>
                  <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* ============ (C) KANAN: 3x2 ROLE CARDS GRID (Sesuai Referensi Mockup) ============ */}
            <div className="lg:col-span-4 w-full">
              <div
                role="group"
                onKeyDown={onKeyDown}
                className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:gap-3.5 w-full"
              >
                {roles.map((r, i) => {
                  const Icon = r.icon;
                  const isActive = activeRole === r.id;

                  return (
                    <div key={r.id} className="ch-reveal" style={vars({ '--d': `${250 + i * 80}ms` })}>
                      <button
                        type="button"
                        ref={(el) => {
                          roleRefs.current[i] = el;
                        }}
                        aria-pressed={isActive}
                        data-active={isActive}
                        tabIndex={isActive || (activeRole === null && i === 0) ? 0 : -1}
                        onClick={() => toggleRole(r.id)}
                        onPointerMove={handleSpotlight}
                        onPointerLeave={resetSpotlight}
                        style={vars({ '--spot': r.spot })}
                        className={`ch-tilt group relative flex h-full w-full flex-col items-center justify-center overflow-hidden text-center px-2 py-3.5 sm:px-3 sm:py-4.5 rounded-[20px] sm:rounded-[24px] bg-white transition-all duration-300 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068]/50 ${
                          isActive
                            ? 'shadow-md border border-[#14A068] ring-2 ring-[#14A068]/20 -translate-y-0.5'
                            : 'border border-slate-100/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-emerald-200 hover:-translate-y-0.5 active:scale-95'
                        }`}
                      >
                        <span aria-hidden className="ch-spot" />

                        {/* Penanda terpilih */}
                        <span
                          aria-hidden
                          className={`absolute right-1.5 top-1.5 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-[#14A068] text-white transition-all duration-300 ${
                            isActive ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                          }`}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>

                        {/* Container Ikon Squircle Presisi */}
                        <div
                          className={`ch-ico relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-[16px] sm:rounded-[18px] mb-2 transition-all duration-300 group-hover:scale-108 ${
                            isActive ? r.solid : r.iconBg
                          }`}
                        >
                          <Icon className="h-5 w-5 stroke-[2.2]" />
                        </div>

                        {/* Label Teks Peran Presisi */}
                        <span className="relative z-10 text-[11px] sm:text-xs font-bold text-[#1F2937] leading-[1.25] tracking-tight max-w-[95px] sm:max-w-[110px] flex items-center justify-center min-h-[2.25rem]">
                          {r.label}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Umpan balik pilihan (ruang tetap agar layout tidak bergeser) */}
              <div className="mt-3 flex min-h-[2rem] items-center justify-center lg:justify-start" aria-live="polite">
                {selected && SelectedIcon && (
                  <span
                    key={selected.id}
                    className="ch-fade-up inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white py-1 pl-1.5 pr-3 text-[11px] font-bold text-[#0F2E21] shadow-sm"
                  >
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full ${selected.solid}`}>
                      <SelectedIcon className="h-3.5 w-3.5" />
                    </span>
                    {selected.label}
                    <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#14A068]" />
                  </span>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

// Default export untuk mencegah timbulnya Runtime Error "Element type is invalid" jika di-import sebagai default import.
export default Chapter03Community;
