'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Copy,
  Heart,
  HeartPulse,
  Play,
  QrCode,
  Users,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

/* -------------------------------------------------------------------------- */
/*  Motion & interaction layer (pure CSS + refs, no extra dependencies)        */
/*  - Satu urutan entrance saat load (orchestrated), bukan efek tersebar       */
/*  - Parallax mengikuti pointer, tilt kartu & maskot, burst saat maskot di-tap */
/*  - Semua animasi dimatikan otomatis untuk prefers-reduced-motion            */
/* -------------------------------------------------------------------------- */
const HERO_CSS = `
.hero-root{--mx:0;--my:0;--spot:0}

@keyframes hero-rise{from{opacity:0;transform:translate3d(0,22px,0)}to{opacity:1;transform:none}}
@keyframes hero-pop{from{opacity:0;transform:translate3d(0,28px,0) scale(.9)}to{opacity:1;transform:none}}
@keyframes hero-fade{from{opacity:0}to{opacity:1}}
@keyframes hero-draw{to{stroke-dashoffset:0}}
@keyframes hero-float{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-10px,0)}}
@keyframes hero-shadow{0%,100%{transform:translateX(-50%) scaleX(1);opacity:.9}50%{transform:translateX(-50%) scaleX(.82);opacity:.55}}
@keyframes hero-scan{0%,100%{top:6%;opacity:0}12%,88%{opacity:1}50%{top:86%}}
@keyframes hero-sweep{0%{transform:translateX(-140%) skewX(-18deg)}100%{transform:translateX(460%) skewX(-18deg)}}
@keyframes hero-burst{
  0%{opacity:1;transform:translate3d(0,0,0) scale(.4) rotate(0)}
  100%{opacity:0;transform:translate3d(var(--dx),var(--dy),0) scale(var(--s)) rotate(var(--r))}
}

.hero-rise{animation:hero-rise .85s cubic-bezier(.2,.8,.2,1) backwards;animation-delay:var(--d,0ms)}
.hero-pop{animation:hero-pop .9s cubic-bezier(.2,.8,.2,1) backwards;animation-delay:var(--d,0ms)}
.hero-fade{animation:hero-fade .6s ease backwards;animation-delay:var(--d,0ms)}
.hero-draw{stroke-dasharray:1 2;stroke-dashoffset:1;animation:hero-draw 1s ease-out forwards;animation-delay:var(--d,0ms)}
.hero-float{animation:hero-float 6s ease-in-out infinite}
.hero-shadow{animation:hero-shadow 6s ease-in-out infinite}
.hero-scan{animation:hero-scan 3.2s ease-in-out infinite}
.hero-sweep{animation:hero-sweep 1.5s ease-out 1.1s 1 forwards;transform:translateX(-140%) skewX(-18deg)}

/* Parallax berlapis: tiap lapisan bergerak dengan kedalaman berbeda */
.hero-depth{transition:transform .4s cubic-bezier(.2,.8,.2,1);will-change:transform}
.hero-d1{transform:translate3d(calc(var(--mx,0) * -10px),calc(var(--my,0) * -8px),0)}
.hero-d2{transform:translate3d(calc(var(--mx,0) * 14px),calc(var(--my,0) * 10px),0)}
.hero-d3{transform:translate3d(calc(var(--mx,0) * 26px),calc(var(--my,0) * 20px),0)}

/* Tilt 3D (kartu ID & maskot) */
.hero-tilt{
  transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--sc,1));
  transition:transform .25s ease-out;will-change:transform
}
.hero-glare{
  background:radial-gradient(240px circle at var(--gx,50%) var(--gy,0%),rgba(16,185,129,.16),rgba(56,189,248,.12) 45%,transparent 70%);
  opacity:var(--glare,0);transition:opacity .3s
}

/* Spotlight mengikuti kursor + grid titik halus */
.hero-spot{
  background:radial-gradient(520px circle at var(--sx,50%) var(--sy,30%),rgba(255,255,255,.6),transparent 65%);
  opacity:var(--spot,0);transition:opacity .5s
}
.hero-dots{
  background-image:radial-gradient(rgba(11,60,41,.09) 1px,transparent 1.2px);
  background-size:22px 22px;
  -webkit-mask-image:radial-gradient(ellipse at 60% 45%,#000,transparent 72%);
  mask-image:radial-gradient(ellipse at 60% 45%,#000,transparent 72%)
}

/* Burst hati/paw saat maskot di-tap */
.hero-burst{
  position:absolute;left:var(--x);top:var(--y);margin:-9px 0 0 -9px;
  font-size:18px;line-height:1;pointer-events:none;
  animation:hero-burst 1.1s cubic-bezier(.2,.7,.3,1) forwards
}

@media (prefers-reduced-motion:reduce){
  .hero-root *,.hero-root *::before,.hero-root *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    animation-delay:0ms!important;transition-duration:.001ms!important
  }
  .hero-draw{stroke-dashoffset:0}
  .hero-sweep{display:none}
}
`;

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */
const cssVars = (vars: Record<string, string | number>) =>
  vars as unknown as React.CSSProperties;
const delay = (ms: number) => cssVars({ '--d': `${ms}ms` });

/** Tilt 3D berbasis CSS variable: tanpa re-render, 1 rAF per frame. */
function useTilt<T extends HTMLElement>(max = 8, scale = 1.02) {
  const ref = useRef<T>(null);
  const raf = useRef(0);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      if (e.pointerType === 'touch') return;
      const el = ref.current;
      if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const { clientX, clientY } = e;
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (clientX - r.left) / r.width;
        const py = (clientY - r.top) / r.height;
        el.style.setProperty('--rx', `${((0.5 - py) * max * 2).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${((px - 0.5) * max * 2).toFixed(2)}deg`);
        el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        el.style.setProperty('--sc', String(scale));
        el.style.setProperty('--glare', '1');
      });
    },
    [max, scale],
  );

  const onPointerLeave = useCallback(() => {
    cancelAnimationFrame(raf.current);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--sc', '1');
    el.style.setProperty('--glare', '0');
  }, []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return { ref, onPointerMove, onPointerLeave };
}

type Burst = {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  r: number;
  s: number;
  glyph: string;
  color: string;
};

type ActiveLabel = 'identity' | 'integration' | null;

const BURST_GLYPHS = ['♡', '✦', '🐾', '♡', '✧'];
const BURST_COLORS = ['#059669', '#f43f5e', '#0b3c29', '#10b981'];

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */
export function HeroSection({ onWatchDemo }: { onWatchDemo?: () => void } = {}) {
  // Asumsi: useLocale mengembalikan `dictionary` (tipe Dictionary) untuk locale aktif.
  const { dictionary } = useLocale();
  const t = dictionary.hero;

  const luna3DImage =
    'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/1251e1b7-e981-47d7-a692-d3cb959b471c.png';

  /* ---------- Section-level pointer: parallax + spotlight ---------- */
  const sectionRef = useRef<HTMLElement>(null);
  const sectionRaf = useRef(0);

  const handleSectionMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(sectionRaf.current);
    sectionRaf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      el.style.setProperty('--sx', `${x}px`);
      el.style.setProperty('--sy', `${y}px`);
      el.style.setProperty('--mx', (x / r.width - 0.5).toFixed(3));
      el.style.setProperty('--my', (y / r.height - 0.5).toFixed(3));
      el.style.setProperty('--spot', '1');
    });
  }, []);

  const handleSectionLeave = useCallback(() => {
    cancelAnimationFrame(sectionRaf.current);
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
    el.style.setProperty('--spot', '0');
  }, []);

  useEffect(() => () => cancelAnimationFrame(sectionRaf.current), []);

  /* ---------- Tilt: kartu ID & maskot ---------- */
  const { ref: cardTiltRef, onPointerMove: onCardPointerMove, onPointerLeave: onCardPointerLeave } = useTilt<HTMLDivElement>(9, 1.02);
  const { ref: mascotTiltRef, onPointerMove: onMascotPointerMove, onPointerLeave: onMascotPointerLeave } = useTilt<HTMLButtonElement>(7, 1.02);

  /* ---------- Burst saat maskot di-tap ---------- */
  const [bursts, setBursts] = useState<Burst[]>([]);
  const burstId = useRef(0);

  const spawnBurst = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // detail === 0 → diaktifkan via keyboard, pusatkan di tengah
    const x = e.detail === 0 ? rect.width / 2 : e.clientX - rect.left;
    const y = e.detail === 0 ? rect.height / 2 : e.clientY - rect.top;
    const items: Burst[] = Array.from({ length: 7 }, (_, i) => {
      const angle = (-Math.PI / 2) + (Math.random() - 0.5) * Math.PI * 1.3;
      const dist = 60 + Math.random() * 70;
      return {
        id: burstId.current++,
        x,
        y,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 20,
        r: (Math.random() - 0.5) * 80,
        s: 0.9 + Math.random() * 0.8,
        glyph: BURST_GLYPHS[i % BURST_GLYPHS.length],
        color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
      };
    });
    setBursts((prev) => [...prev.slice(-21), ...items]);
  }, []);

  /* ---------- Label ↔ kartu: hover label menyorot bagian kartu ---------- */
  const [activeLabel, setActiveLabel] = useState<ActiveLabel>(null);

  /* ---------- Salin ID kartu ---------- */
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copyId = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(String(t.card.idValue));
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard tidak tersedia — abaikan */
    }
  }, [t.card.idValue]);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  /* ---------- CTA: smooth scroll ke #ecosystem ---------- */
  const handleCta = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('ecosystem');
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', '#ecosystem');
  }, []);

  const integrationItems = [
    { key: 'health', Icon: HeartPulse, text: t.labels.integrationItems.health },
    { key: 'relationships', Icon: Heart, text: t.labels.integrationItems.relationships },
    { key: 'community', Icon: Users, text: t.labels.integrationItems.community },
  ];

  return (
    <section
      ref={sectionRef}
      onPointerMove={handleSectionMove}
      onPointerLeave={handleSectionLeave}
      className="hero-root relative overflow-hidden bg-gradient-to-b from-[#dff2fb] via-[#e8f6ef] to-[#e1f3fe] pt-24 pb-32 select-none lg:pt-32 lg:pb-36"
    >
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />

      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/80 via-transparent to-transparent" />

      {/* BACKGROUND DEPTH: grid titik, aurora lembut, spotlight kursor */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="hero-dots absolute inset-0" />
        <div className="hero-depth hero-d1 absolute -top-24 right-[6%]">
          <div className="h-80 w-80 rounded-full bg-sky-200/50 blur-3xl" />
        </div>
        <div className="hero-depth hero-d2 absolute bottom-10 left-[2%]">
          <div className="h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
        </div>
        <div className="hero-spot absolute inset-0" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">

          {/* ============ LEFT: HEADLINE (col-span-4) ============ */}
          <div className="space-y-4 text-left lg:col-span-4">

            {/* Badge */}
            <div
              className="hero-rise inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1 text-[10px] font-extrabold text-emerald-800 shadow-sm backdrop-blur"
              style={delay(0)}
            >
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/70 motion-safe:animate-ping" />
                <span className="relative text-emerald-600 text-[10px] leading-none">✦</span>
              </span>
              <span className="uppercase tracking-wider">{t.badge}</span>
            </div>

            {/* Headline */}
            <div className="relative pt-2">
              {/* Crown di atas "Animal" */}
              <span className="absolute left-[42%] -top-3 hidden lg:block">
                <svg
                  className="h-7 w-9 -rotate-6 text-emerald-600"
                  viewBox="0 0 50 35"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path className="hero-draw" pathLength={1} style={delay(500)} d="M5 30 L10 10 L25 22 L40 10 L45 30 Z" />
                  <circle className="hero-fade" style={delay(1300)} cx="10" cy="8" r="2.5" fill="currentColor" />
                  <circle className="hero-fade" style={delay(1400)} cx="25" cy="20" r="2.5" fill="currentColor" />
                  <circle className="hero-fade" style={delay(1500)} cx="40" cy="8" r="2.5" fill="currentColor" />
                </svg>
              </span>

              <h1 className="font-handwriting text-4xl sm:text-5xl lg:text-[52px] font-black leading-[1.02] tracking-tight text-[#0f2e21]">
                <span className="hero-rise block" style={delay(100)}>{t.titleLead}</span>
                <span className="hero-rise block" style={delay(220)}>{t.titleHighlight}</span>
                <span className="hero-rise relative inline-block text-[#0b3c29]" style={delay(340)}>
                  {t.titleEnd}
                  <span className="absolute -right-8 top-1 rotate-12 text-2xl sm:text-3xl font-normal text-emerald-700">
                    ♡
                  </span>
                  <svg
                    className="absolute -bottom-2 left-0 h-2.5 w-full text-emerald-500"
                    viewBox="0 0 160 15"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path className="hero-draw" pathLength={1} style={delay(800)} d="M2 5 C40 2, 120 8, 158 4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <path className="hero-draw" pathLength={1} style={delay(1000)} d="M10 11 C50 8, 110 13, 150 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p
              className="hero-rise max-w-sm pt-1 text-xs sm:text-sm font-medium leading-relaxed text-neutral-700"
              style={delay(450)}
            >
              {t.description}
            </p>

            {/* Buttons */}
            <div className="hero-rise flex flex-wrap items-center gap-2.5 pt-1" style={delay(550)}>
              <Link
                href="#ecosystem"
                onClick={handleCta}
                className="group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-2xl bg-[#093828] px-4.5 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#06291d] hover:shadow-xl hover:shadow-emerald-950/30 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative">{t.ctaPrimary}</span>
                <ArrowRight className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={onWatchDemo}
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-2xl border border-neutral-200 bg-white/90 px-3.5 py-3 text-xs sm:text-sm font-bold text-neutral-800 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-white hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                <span className="relative flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 transition-colors duration-300 group-hover:bg-emerald-800 group-hover:text-white">
                  <span className="absolute inset-0 rounded-full bg-emerald-300/70 motion-safe:animate-ping" />
                  <Play className="relative ml-0.5 h-2.5 w-2.5 fill-current" />
                </span>
                <span>{t.ctaSecondary}</span>
              </button>
            </div>

            {/* Avatars */}
            <div className="hero-rise group flex items-center gap-2.5 pt-1" style={delay(650)}>
              <div className="flex -space-x-2">
                <img className="inline-block h-7 w-7 rounded-full object-cover ring-2 ring-white transition-all duration-300 group-hover:-translate-x-1 hover:z-10 hover:-translate-y-1 hover:scale-110" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="User 1" decoding="async" />
                <img className="inline-block h-7 w-7 rounded-full object-cover ring-2 ring-white transition-all duration-300 hover:z-10 hover:-translate-y-1 hover:scale-110" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" alt="User 2" decoding="async" />
                <img className="inline-block h-7 w-7 rounded-full object-cover ring-2 ring-white transition-all duration-300 group-hover:translate-x-1 hover:z-10 hover:-translate-y-1 hover:scale-110" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" alt="User 3" decoding="async" />
              </div>
              <div className="text-[11px]">
                <span className="flex items-center gap-1 font-bold text-neutral-900">
                  {t.social.title} <span className="font-normal text-emerald-700">♡</span>
                </span>
                <span className="text-neutral-600">{t.social.subtitle}</span>
              </div>
            </div>

          </div>

          {/* ============ CENTER: MASCOT & "MEET LUNA" (col-span-3) ============ */}
          <div className="relative flex items-center justify-center lg:col-span-3 pt-8 pb-4 lg:py-0">
            <div className="relative w-56 sm:w-64 lg:w-full max-w-[240px] flex flex-col lg:flex-row items-center justify-center">

              {/* "MEET LUNA ♡" */}
              <div className="hero-depth hero-d3 relative self-start mb-3 lg:mb-0 lg:absolute lg:bottom-[calc(100%-2rem)] lg:-left-2 z-30 select-none">
                <div className="hero-rise font-handwriting leading-tight text-emerald-950" style={delay(700)}>
                  <span className="block text-base sm:text-lg">{t.mascot.meet}</span>
                  <span className="block text-lg sm:text-xl font-bold">{t.mascot.name}</span>
                  <p className="max-w-[130px] font-sans text-[9px] sm:text-[10px] font-medium text-neutral-600 leading-tight">
                    {t.mascot.tagline}
                  </p>
                  <svg className="mt-1 ml-10 h-6 w-7 text-emerald-800 rotate-6" viewBox="0 0 50 45" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path className="hero-draw" pathLength={1} style={delay(1100)} d="M5 5 Q 25 12 35 30" strokeLinecap="round" />
                    <path className="hero-draw" pathLength={1} style={delay(1700)} d="M26 27 L36 33 L33 23" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              {/* GAMBAR MASCOT */}
              <div className="hero-pop relative w-full" style={delay(300)}>
                {/* Halo di belakang maskot */}
                <div aria-hidden className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-emerald-300/50 via-sky-200/60 to-white/0 blur-2xl" />

                {/* Chip dekoratif — parallax paling dalam */}
                <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
                  <div className="hero-depth hero-d3 absolute -right-3 top-6">
                    <span className="hero-pop flex h-8 w-8 items-center justify-center rounded-full border border-emerald-100 bg-white/85 text-sm text-rose-500 shadow-md backdrop-blur" style={delay(900)}>♡</span>
                  </div>
                  <div className="hero-depth hero-d3 absolute -left-2 bottom-12">
                    <span className="hero-pop flex h-7 w-7 items-center justify-center rounded-full border border-emerald-100 bg-white/85 text-xs shadow-md backdrop-blur" style={delay(1050)}>🐾</span>
                  </div>
                  <div className="hero-depth hero-d2 absolute right-2 bottom-4">
                    <span className="hero-pop flex h-6 w-6 items-center justify-center rounded-full border border-emerald-100 bg-white/85 text-[10px] text-emerald-600 shadow-md backdrop-blur" style={delay(1200)}>✦</span>
                  </div>
                </div>

                <div className="hero-depth hero-d2 relative">
                  <div className="hero-float relative">
                    <button
                      type="button"
                      ref={mascotTiltRef}
                      onPointerMove={onMascotPointerMove}
                      onPointerLeave={onMascotPointerLeave}
                      onClick={spawnBurst}
                      aria-label={t.mascot.name}
                      className="hero-tilt block w-full cursor-pointer rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
                    >
                      <img
                        src={luna3DImage}
                        alt="Luna 3D Pet Character"
                        draggable={false}
                        className="w-full h-auto object-contain drop-shadow-2xl transition-transform duration-300 hover:scale-105"
                      />
                    </button>

                    {/* Layer burst */}
                    <div aria-hidden className="pointer-events-none absolute inset-0 z-40">
                      {bursts.map((b) => (
                        <span
                          key={b.id}
                          className="hero-burst"
                          style={{
                            ...cssVars({
                              '--x': `${b.x}px`,
                              '--y': `${b.y}px`,
                              '--dx': `${b.dx}px`,
                              '--dy': `${b.dy}px`,
                              '--r': `${b.r}deg`,
                              '--s': b.s,
                            }),
                            color: b.color,
                          }}
                          onAnimationEnd={() =>
                            setBursts((prev) => prev.filter((x) => x.id !== b.id))
                          }
                        >
                          {b.glyph}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bayangan lantai, sinkron dengan gerak melayang */}
                  <div aria-hidden className="hero-shadow pointer-events-none absolute -bottom-1 left-1/2 h-3 w-2/3 rounded-full bg-emerald-950/15 blur-md" />
                </div>
              </div>
            </div>
          </div>

          {/* ============ RIGHT: ID CARD & LABELS (col-span-5) ============ */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center pt-6 pb-8 lg:py-6">

            <div className="relative w-full max-w-[280px] sm:max-w-[300px]">

              {/* IDENTITY: di atas kartu (desktop) */}
              <div
                tabIndex={0}
                onMouseEnter={() => setActiveLabel('identity')}
                onMouseLeave={() => setActiveLabel(null)}
                onFocus={() => setActiveLabel('identity')}
                onBlur={() => setActiveLabel(null)}
                className="hero-rise hidden lg:flex items-end gap-1 mb-1 pl-3 font-handwriting select-none cursor-default rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                style={delay(600)}
              >
                <div className="text-left pb-2">
                  <div className={`text-lg font-bold transition-colors duration-300 ${activeLabel === 'identity' ? 'text-emerald-700' : 'text-[#0b3c29]'}`}>• {t.labels.identity}</div>
                  <p className="font-sans text-[9px] text-neutral-500 font-medium -mt-1 ml-3">{t.labels.identityDesc}</p>
                </div>
                <svg className={`h-11 w-16 shrink-0 -mb-1 text-emerald-700 transition-transform duration-300 ${activeLabel === 'identity' ? 'translate-y-1' : ''}`} viewBox="0 0 64 44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path className="hero-draw" pathLength={1} style={delay(1200)} d="M4 8 C 30 2, 50 12, 54 38" />
                  <path className="hero-draw" pathLength={1} style={delay(1800)} d="M47 31 L54 39 L60 30" />
                </svg>
              </div>

              {/* REPLICATED PHYSICAL ID CARD DESIGN */}
              <div className="hero-pop relative z-20" style={delay(450)}>
                <div className="hero-depth hero-d1">
                  <div
                    ref={cardTiltRef}
                    onPointerMove={onCardPointerMove}
                    onPointerLeave={onCardPointerLeave}
                    className="hero-tilt w-full rounded-2xl border-2 border-emerald-900/15 bg-white p-3 text-xs shadow-2xl relative overflow-hidden"
                  >
                    {/* Strip holografik + kilau tunggal saat load */}
                    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-sky-300 to-emerald-600" />
                    <div aria-hidden className="hero-glare pointer-events-none absolute inset-0 z-10" />
                    <span aria-hidden className="hero-sweep pointer-events-none absolute inset-y-0 left-0 z-10 w-1/5 bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                    {/* Header Kartu: Logo & Mahkota */}
                    <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-2 pt-0.5">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-950 text-[10px] tracking-tight">
                        <span className="h-3.5 w-3.5 rounded-full bg-emerald-800 text-white flex items-center justify-center text-[8px]">🐾</span>
                        {t.card.brand}
                      </div>
                      {/* Mahkota Doodle */}
                      <svg className="h-3.5 w-4 text-emerald-700" viewBox="0 0 50 35" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 30 L10 10 L25 22 L40 10 L45 30 Z" />
                      </svg>
                    </div>

                    {/* Foto Profil & Nama Luna (♀) */}
                    <div
                      className={`-mx-1 mb-2.5 flex items-center gap-2.5 rounded-xl p-1 transition-all duration-300 ${
                        activeLabel === 'identity'
                          ? 'bg-emerald-50 ring-2 ring-emerald-400/60'
                          : 'ring-2 ring-transparent'
                      }`}
                    >
                      <img src={luna3DImage} className="h-10 w-10 rounded-xl object-cover border border-emerald-200 bg-emerald-50 shrink-0" alt={t.card.name} />
                      <div>
                        <h4 className="font-extrabold text-neutral-900 text-xs sm:text-sm flex items-center gap-1">
                          {t.card.name} <span className="text-rose-500 font-normal">♀</span>
                          <BadgeCheck className="h-3 w-3 text-emerald-600" />
                        </h4>
                        <p className="text-[10px] text-neutral-500 font-medium">{t.card.breed}</p>
                      </div>
                    </div>

                    {/* Bagian Bawah Kartu: QR Code & Detail ID */}
                    <div
                      className={`flex items-center gap-2.5 bg-emerald-50/50 p-2 rounded-xl border border-emerald-100/60 mb-2 transition-all duration-300 ${
                        activeLabel === 'integration' ? 'ring-2 ring-emerald-400/60 bg-emerald-50' : 'ring-2 ring-transparent'
                      }`}
                    >
                      {/* QR Code Box */}
                      <div className="relative overflow-hidden bg-white p-1 rounded-lg border border-emerald-200 shadow-2xs shrink-0">
                        <QrCode className="h-8 w-8 text-emerald-900" />
                        <span aria-hidden className="hero-scan pointer-events-none absolute inset-x-0.5 h-0.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.9)]" />
                      </div>
                      {/* Detail Grid */}
                      <div className="grid grid-cols-2 gap-x-1.5 gap-y-0.5 text-[9px] w-full">
                        <div>
                          <span className="text-neutral-400 block font-medium">{t.card.idLabel}</span>
                          <button
                            type="button"
                            onClick={copyId}
                            title={t.card.idLabel}
                            className="group/id inline-flex items-center gap-1 rounded font-mono font-bold text-neutral-800 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
                          >
                            {t.card.idValue}
                            {copied ? (
                              <Check className="h-2.5 w-2.5 text-emerald-600" />
                            ) : (
                              <Copy className="h-2.5 w-2.5 text-neutral-300 transition-colors group-hover/id:text-emerald-600" />
                            )}
                          </button>
                        </div>
                        <div>
                          <span className="text-neutral-400 block font-medium">{t.card.bornLabel}</span>
                          <span className="font-bold text-neutral-800">{t.card.bornValue}</span>
                        </div>
                        <div className="col-span-2 pt-0.5 border-t border-emerald-100/60 flex justify-between">
                          <div>
                            <span className="text-neutral-400 inline mr-1">{t.card.breedLabel}:</span>
                            <span className="font-semibold text-neutral-800">{t.card.breed}</span>
                          </div>
                          <div>
                            <span className="text-neutral-400 inline mr-1">{t.card.genderLabel}:</span>
                            <span className="font-semibold text-rose-500">{t.card.genderValue}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer Tagline Kartu */}
                    <div className="text-center pt-0.5">
                      <span className="font-handwriting text-emerald-800 text-[11px] font-bold tracking-wide">
                        {t.card.tagline}
                      </span>
                    </div>

                  </div>
                </div>
              </div>

              {/* MOBILE RESPONSIVE LABELS LIST (tap untuk menyorot bagian kartu) */}
              <div className="hero-rise grid grid-cols-2 gap-3 pt-4 lg:hidden font-handwriting text-emerald-950 text-center" style={delay(700)}>
                <button
                  type="button"
                  aria-pressed={activeLabel === 'identity'}
                  onClick={() => setActiveLabel((a) => (a === 'identity' ? null : 'identity'))}
                  className={`bg-white/85 backdrop-blur-sm p-2.5 rounded-xl shadow-xs border transition-all duration-300 active:scale-95 ${
                    activeLabel === 'identity' ? 'border-emerald-400 bg-white' : 'border-emerald-100'
                  }`}
                >
                  <span className="font-bold text-[#0b3c29] text-base">• {t.labels.identity}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={activeLabel === 'integration'}
                  onClick={() => setActiveLabel((a) => (a === 'integration' ? null : 'integration'))}
                  className={`bg-white/85 backdrop-blur-sm p-2.5 rounded-xl shadow-xs border transition-all duration-300 active:scale-95 ${
                    activeLabel === 'integration' ? 'border-emerald-400 bg-white' : 'border-emerald-100'
                  }`}
                >
                  <span className="block font-bold text-[#0b3c29] text-base">• {t.labels.integration}</span>
                  <span className="block font-sans text-[9px] text-neutral-600">{t.labels.integrationShort}</span>
                </button>
              </div>

              {/* INTEGRATION: di bawah kartu (desktop) */}
              <div
                tabIndex={0}
                onMouseEnter={() => setActiveLabel('integration')}
                onMouseLeave={() => setActiveLabel(null)}
                onFocus={() => setActiveLabel('integration')}
                onBlur={() => setActiveLabel(null)}
                className="hero-rise hidden lg:flex items-start gap-1 mt-1 pl-3 font-handwriting select-none cursor-default rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                style={delay(750)}
              >
                <svg className={`h-11 w-16 shrink-0 -mt-1 text-emerald-700 transition-transform duration-300 ${activeLabel === 'integration' ? '-translate-y-1' : ''}`} viewBox="0 0 64 44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path className="hero-draw" pathLength={1} style={delay(1400)} d="M60 30 C 36 40, 14 30, 10 6" />
                  <path className="hero-draw" pathLength={1} style={delay(2000)} d="M3 13 L10 5 L16 14" />
                </svg>
                <div className="text-left pt-3">
                  <div className={`text-lg font-bold transition-colors duration-300 ${activeLabel === 'integration' ? 'text-emerald-700' : 'text-[#0b3c29]'}`}>• {t.labels.integration}</div>
                  <div className="font-sans text-[9px] text-neutral-600 font-medium -mt-0.5 ml-3 space-y-0.5">
                    {integrationItems.map(({ key, Icon, text }) => (
                      <p key={key} className="flex items-center gap-1">
                        <span>• {text}</span>
                        <Icon className="h-2.5 w-2.5 text-emerald-600/70" />
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* BETTER TOGETHER (DIBAWAH KARTU DALAM ALUR DOKUMEN NORMAL, DIJAMIN TIDAK TERTIMPA) */}
            <div
              className="hero-rise w-full max-w-[280px] sm:max-w-[300px] mt-4 text-right font-handwriting text-2xl sm:text-3xl font-bold leading-tight text-[#0b3c29] select-none"
              style={delay(900)}
            >
              {t.closing.line1} <br />
              {t.closing.line2}
              <div className="mt-0.5 flex justify-end gap-1">
                <span className="text-[10px] text-emerald-700">♡</span>
                <span className="text-[10px] text-emerald-700">♡</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* BOTTOM WAVE — lapisan belakang untuk kedalaman */}
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 right-0 z-[5] w-full overflow-hidden leading-none">
        <svg className="relative block h-12 w-full text-white/50 sm:h-[4.5rem]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,30 C200,-10 380,70 560,25 C760,-20 960,60 1200,10 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

      {/* BOTTOM WAVE */}
      <div className="absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-none">
        <svg className="relative block h-10 w-full text-white sm:h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

    </section>
  );
}
