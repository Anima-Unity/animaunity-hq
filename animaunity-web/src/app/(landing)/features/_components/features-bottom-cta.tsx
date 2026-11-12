'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, PawPrint, Sparkles } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

// Aset Gambar Banner Panoramic Asli
const subscribeReducedMotion = (callback: () => void) => {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
};
const getReducedMotionSnapshot = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getReducedMotionServerSnapshot = () => false;

export const CTA_BANNER_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/a783081e-02a6-4506-b186-207ab1f69bf9.png';

/* -------------------------------------------------------------------------- */
/*  HELPERS & DATA                                                            */
/* -------------------------------------------------------------------------- */

// Helper kecil agar CSS custom property (--x) & properti modern (translate) aman di TS
const css = (v: Record<string, string | number>) => v as React.CSSProperties;

// Dua keyframe kurva organik (titik awal & akhir sama persis => transisi ke section lain tetap seamless)
const WAVE_A = 'M0,50 C320,105 640,15 980,70 C1240,115 1380,35 1440,45 L1440,800 L0,800 Z';
const WAVE_B = 'M0,50 C320,78 640,38 980,52 C1240,92 1380,58 1440,45 L1440,800 L0,800 Z';

type ParticleKind = 'heart' | 'paw' | 'spark';

interface Particle {
  kind: ParticleKind;
  top: string;
  left: string;
  size: number;
  delay: number;
  duration: number;
  depth: number; // kekuatan parallax (semakin besar = semakin "dekat")
  hideOnMobile?: boolean;
}

// Posisi statis (bukan random) supaya aman dari hydration mismatch
const PARTICLES: Particle[] = [
  { kind: 'paw', top: '22%', left: '3%', size: 22, delay: 0, duration: 7.5, depth: 1.4 },
  { kind: 'heart', top: '58%', left: '6%', size: 18, delay: 1.2, duration: 6.5, depth: 0.8 },
  { kind: 'spark', top: '34%', left: '44%', size: 16, delay: 0.6, duration: 5, depth: 1.8, hideOnMobile: true },
  { kind: 'heart', top: '16%', left: '47%', size: 20, delay: 2.1, duration: 8, depth: 1.1, hideOnMobile: true },
  { kind: 'paw', top: '70%', left: '48%', size: 20, delay: 0.3, duration: 7, depth: 1.6, hideOnMobile: true },
  { kind: 'spark', top: '24%', left: '92%', size: 18, delay: 1.7, duration: 5.5, depth: 1.2 },
  { kind: 'heart', top: '52%', left: '94%', size: 22, delay: 0.9, duration: 7, depth: 0.9 },
  { kind: 'paw', top: '78%', left: '88%', size: 18, delay: 2.4, duration: 6, depth: 1.5 },
  { kind: 'spark', top: '80%', left: '12%', size: 14, delay: 1.4, duration: 4.8, depth: 1.0 },
];

interface Burst {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  scale: number;
  tone: 0 | 1 | 2;
}

/* -------------------------------------------------------------------------- */
/*  STYLES (keyframes & state-driven animation, scoped dengan prefix `fbc-`)   */
/*  Semua warna tetap memakai design token yang sama + fallback aslinya.      */
/* -------------------------------------------------------------------------- */

const FBC_CSS = `
.fbc-root{--px:0;--py:0;--sx:50%;--sy:50%}

/* Parallax layer: pakai properti "translate" supaya tidak bentrok dengan transform lain */
.fbc-layer{transition:translate .9s cubic-bezier(.22,1,.36,1);will-change:translate}

/* Spotlight mengikuti kursor (hanya perangkat dengan hover) */
.fbc-spot{opacity:0;transition:opacity .4s ease;
  background:radial-gradient(520px circle at var(--sx) var(--sy),color-mix(in srgb,var(--color-background,#fff) 55%,transparent),transparent 65%)}
@media (hover:hover) and (pointer:fine){.fbc-root:hover .fbc-spot{opacity:1}}

/* Scroll reveal (dikontrol satu atribut data-revealed di root) */
.fbc-reveal{opacity:0;transform:translate3d(0,22px,0) scale(.985);
  transition:opacity .7s cubic-bezier(.22,1,.36,1) var(--d,0ms),transform .85s cubic-bezier(.22,1,.36,1) var(--d,0ms)}
.fbc-from-left{transform:translate3d(-40px,10px,0) scale(.96)}
.fbc-root[data-revealed='true'] .fbc-reveal{opacity:1;transform:none}

/* Awan melayang */
.fbc-drift-a{animation:fbc-drift-a 18s ease-in-out infinite}
.fbc-drift-b{animation:fbc-drift-b 22s ease-in-out infinite}
.fbc-drift-c{animation:fbc-drift-c 26s ease-in-out infinite}
@keyframes fbc-drift-a{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(36px,10px,0)}}
@keyframes fbc-drift-b{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-44px,-8px,0)}}
@keyframes fbc-drift-c{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(28px,-12px,0)}}

/* Partikel dekoratif */
.fbc-particle{animation:fbc-particle 7s ease-in-out infinite}
.fbc-twinkle{animation:fbc-twinkle 5s ease-in-out infinite}
@keyframes fbc-particle{0%,100%{transform:translate3d(0,0,0) rotate(-6deg);opacity:.35}50%{transform:translate3d(0,-18px,0) rotate(10deg);opacity:.85}}
@keyframes fbc-twinkle{0%,100%{transform:scale(.7) rotate(0);opacity:.3}50%{transform:scale(1.15) rotate(25deg);opacity:.95}}

/* Maskot: melayang, bayangan sinkron, glow, tilt 3D, squash saat di-tap */
.fbc-float{animation:fbc-float 5s ease-in-out infinite}
.fbc-shadow{animation:fbc-shadow 5s ease-in-out infinite}
.fbc-glow{animation:fbc-glow 6s ease-in-out infinite}
.fbc-tilt{transition:transform .25s ease-out;transform-style:preserve-3d;will-change:transform}
.fbc-pop{animation:fbc-pop .55s cubic-bezier(.34,1.56,.64,1)}
@keyframes fbc-float{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-12px,0)}}
@keyframes fbc-shadow{0%,100%{scale:1 1}50%{scale:.82 1}}
@keyframes fbc-glow{0%,100%{opacity:.45;transform:scale(1)}50%{opacity:.75;transform:scale(1.08)}}
@keyframes fbc-pop{0%{transform:scale(1)}28%{transform:scale(1.07,.93)}55%{transform:translateY(-16px) scale(.97,1.05)}80%{transform:translateY(0) scale(1.03,.97)}100%{transform:scale(1)}}

/* Burst hati saat maskot di-tap */
.fbc-burst{pointer-events:none;animation:fbc-burst 1s cubic-bezier(.2,.8,.3,1) forwards}
@keyframes fbc-burst{
  0%{opacity:0;transform:translate(-50%,-50%) scale(.2) rotate(0)}
  15%{opacity:1}
  100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(var(--s)) rotate(var(--rot))}}
.fbc-ping{animation:fbc-ping 1.8s cubic-bezier(0,0,.2,1) infinite}
@keyframes fbc-ping{0%{transform:scale(1);opacity:.7}80%,100%{transform:scale(2.2);opacity:0}}

/* Doodle */
.fbc-bob{animation:fbc-bob 3.6s ease-in-out infinite}
.fbc-beat{animation:fbc-beat 1.8s ease-in-out infinite}
@keyframes fbc-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes fbc-beat{0%,60%,100%{transform:scale(1)}20%{transform:scale(1.35)}40%{transform:scale(1.1)}}

/* Garis tangan: panah doodle & garis bawah judul digambar saat reveal */
.fbc-draw{stroke-dasharray:1;stroke-dashoffset:1}
.fbc-root[data-revealed='true'] .fbc-draw{animation:fbc-draw 1s ease .9s forwards}
.fbc-root[data-revealed='true'] .fbc-draw-arrow{animation:fbc-draw .8s ease .5s forwards}
@keyframes fbc-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}

/* Mahkota */
.fbc-crown{opacity:0;transition:opacity .5s ease 1s;animation:fbc-crown 3.2s ease-in-out 1.2s infinite backwards}
.fbc-root[data-revealed='true'] .fbc-crown{opacity:1}
@keyframes fbc-crown{0%,100%{transform:rotate(15deg) scale(1)}50%{transform:rotate(26deg) translateY(-3px) scale(1.12)}}

/* Tombol: magnetic, halo, shine */
.fbc-magnet{transition:translate .35s cubic-bezier(.22,1,.36,1)}
.fbc-halo{animation:fbc-halo 3s ease-in-out infinite}
.fbc-shine{transform:translateX(-120%) skewX(-20deg);animation:fbc-shine 5.5s ease-in-out 2s infinite}
.fbc-cta:hover .fbc-shine{animation:fbc-shine-fast .9s ease-in-out 1}
.fbc-cta:focus-visible{outline:3px solid var(--color-brand-forest,#047857);outline-offset:3px}
@keyframes fbc-halo{0%,100%{opacity:.22;transform:scale(.96)}50%{opacity:.5;transform:scale(1.06)}}
@keyframes fbc-shine{0%,70%{transform:translateX(-120%) skewX(-20deg)}100%{transform:translateX(420%) skewX(-20deg)}}
@keyframes fbc-shine-fast{0%{transform:translateX(-120%) skewX(-20deg)}100%{transform:translateX(420%) skewX(-20deg)}}

/* Hormati preferensi reduced motion */
@media (prefers-reduced-motion:reduce){
  .fbc-root *,.fbc-root *::before,.fbc-root *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    animation-delay:0s!important;transition-duration:.001ms!important;transition-delay:0s!important}
  .fbc-reveal{opacity:1!important;transform:none!important}
}
`;

const NOSCRIPT_CSS =
  '.fbc-reveal{opacity:1!important;transform:none!important}.fbc-draw{stroke-dashoffset:0!important}.fbc-crown{opacity:1!important}';

/* -------------------------------------------------------------------------- */
/*  COMPONENT                                                                 */
/* -------------------------------------------------------------------------- */

export function FeaturesBottomCta() {
  const { dictionary } = useLocale();
  const t = dictionary.featuresBottomCta;

  const headingId = useId();

  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const magnetRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const burstId = useRef(0);
  const tapCount = useRef(0);
  const timeouts = useRef<number[]>([]);

  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const [tapped, setTapped] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);

  /* ---- Scroll reveal ---- */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduceMotion]);

  /* ---- Cleanup ---- */
  useEffect(
    () => () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      timeouts.current.forEach((id) => window.clearTimeout(id));
    },
    []
  );

  /* ---- Parallax + spotlight (langsung ke CSS var, tanpa re-render) ---- */
  const handleSectionMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reduceMotion || e.pointerType === 'touch') return;
      const el = sectionRef.current;
      if (!el) return;
      const { clientX, clientY } = e;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const nx = (clientX - r.left) / r.width;
        const ny = (clientY - r.top) / r.height;
        el.style.setProperty('--px', ((nx - 0.5) * 2).toFixed(3));
        el.style.setProperty('--py', ((ny - 0.5) * 2).toFixed(3));
        el.style.setProperty('--sx', `${clientX - r.left}px`);
        el.style.setProperty('--sy', `${clientY - r.top}px`);
      });
    },
    [reduceMotion]
  );

  const handleSectionLeave = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  }, []);

  /* ---- Tilt 3D maskot ---- */
  const handleTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType === 'touch') return;
    const el = tiltRef.current;
    if (!el) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${(x * 12).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(
      2
    )}deg) scale3d(1.03,1.03,1.03)`;
  };

  const resetTilt = () => {
    if (tiltRef.current) tiltRef.current.style.transform = '';
  };

  /* ---- Tap maskot: squash + burst hati ---- */
  const handleMascotTap = (e: React.PointerEvent<HTMLDivElement>) => {
    setTapped(true);
    if (reduceMotion) return;

    const pop = popRef.current;
    if (pop) {
      pop.classList.remove('fbc-pop');
      void pop.offsetWidth; // restart animasi saat tap beruntun
      pop.classList.add('fbc-pop');
    }

    tapCount.current += 1;
    const big = tapCount.current % 5 === 0; // setiap tap ke-5 = ledakan besar
    const count = big ? 16 : 8;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;

    const created: Burst[] = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.6;
      const dist = (big ? 90 : 55) + Math.random() * (big ? 90 : 55);
      return {
        id: ++burstId.current,
        x,
        y,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 30,
        rot: (Math.random() - 0.5) * 80,
        scale: 0.8 + Math.random() * (big ? 1 : 0.6),
        tone: (i % 3) as 0 | 1 | 2,
      };
    });

    setBursts((prev) => [...prev, ...created].slice(-48));
    const ids = new Set(created.map((c) => c.id));
    const tid = window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !ids.has(b.id)));
    }, 1100);
    timeouts.current.push(tid);
  };

  /* ---- Tombol magnetic ---- */
  const handleMagnet = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const el = magnetRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
    el.style.translate = `${(dx * 14).toFixed(1)}px ${(dy * 10).toFixed(1)}px`;
  };

  const resetMagnet = () => {
    if (magnetRef.current) magnetRef.current.style.translate = '';
  };

  const titleWords = String(t.title).split(' ');

  return (
    /*
      FULL-BLEED SECTION WITH SEAMLESS NEWSLETTER TRANSITION
      `-mb-12 sm:-mb-16` compensates for parent section gaps and brings the
      subsequent Newsletter section flush against the bottom of the CTA.
    */
    <section
      ref={sectionRef}
      data-revealed={revealed ? 'true' : 'false'}
      aria-labelledby={headingId}
      onPointerMove={handleSectionMove}
      onPointerLeave={handleSectionLeave}
      className="fbc-root relative w-screen left-1/2 -translate-x-1/2 overflow-hidden select-none -mt-8 sm:-mt-14 pt-12 sm:pt-20 pb-4 sm:pb-6 -mb-12 sm:-mb-16"
    >
      <style>{FBC_CSS}</style>
      <noscript>
        <style>{NOSCRIPT_CSS}</style>
      </noscript>

      {/* 1. UNIFIED FULL-BLEED BACKGROUND & SINGLE ORGANIC TOP CURVE (kini "bernapas" pelan) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <svg
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          preserveAspectRatio="none"
        >
          <path d={WAVE_A} fill="url(#cta-unified-fullbleed-gradient)">
            {!reduceMotion && (
              <animate
                attributeName="d"
                dur="14s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
                values={`${WAVE_A};${WAVE_B};${WAVE_A}`}
              />
            )}
          </path>
          <defs>
            <linearGradient id="cta-unified-fullbleed-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="25%" stopColor="var(--color-brand-mint, #D1FAE5)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="var(--color-brand-soft, #ECFDF5)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 2. ATMOSPHERIC CLOUDS (melayang + parallax berlapis mengikuti kursor) */}
      <div
        className="fbc-layer fbc-drift-a absolute top-[10%] left-[8%] w-[35vw] h-[160px] rounded-[100%] blur-3xl pointer-events-none z-0"
        style={css({
          backgroundColor: 'var(--color-background, #FFFFFF)',
          opacity: 0.4,
          translate: 'calc(var(--px, 0) * -26px) calc(var(--py, 0) * -14px)',
        })}
      />
      <div
        className="fbc-layer fbc-drift-b absolute top-[14%] right-[5%] w-[45vw] h-[200px] rounded-[100%] blur-3xl pointer-events-none z-0"
        style={css({
          backgroundColor: 'var(--color-background, #FFFFFF)',
          opacity: 0.35,
          translate: 'calc(var(--px, 0) * 34px) calc(var(--py, 0) * 18px)',
        })}
      />
      <div
        className="fbc-layer fbc-drift-c absolute bottom-[10%] left-[30%] w-[40vw] h-[160px] rounded-[100%] blur-3xl pointer-events-none z-0"
        style={css({
          backgroundColor: 'var(--color-brand-mint, #D1FAE5)',
          opacity: 0.4,
          translate: 'calc(var(--px, 0) * -18px) calc(var(--py, 0) * 12px)',
        })}
      />

      {/* 2b. SPOTLIGHT KURSOR */}
      <div aria-hidden className="fbc-spot absolute inset-0 pointer-events-none z-0" />

      {/* 2c. PARTIKEL DEKORATIF (paw, hati, kilau) */}
      <div aria-hidden className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className={`fbc-layer absolute ${p.hideOnMobile ? 'hidden sm:block' : ''}`}
            style={css({
              top: p.top,
              left: p.left,
              translate: `calc(var(--px, 0) * ${p.depth * 16}px) calc(var(--py, 0) * ${p.depth * 11}px)`,
            })}
          >
            <div
              className={`${p.kind === 'spark' ? 'fbc-twinkle' : 'fbc-particle'} ${
                p.kind === 'heart' ? 'text-rose-400' : ''
              }`}
              style={css({
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
                ...(p.kind !== 'heart' ? { color: 'var(--color-brand-forest, #047857)' } : {}),
              })}
            >
              {p.kind === 'heart' && <Heart width={p.size} height={p.size} fill="currentColor" strokeWidth={0} />}
              {p.kind === 'paw' && <PawPrint width={p.size} height={p.size} fill="currentColor" strokeWidth={0} />}
              {p.kind === 'spark' && <Sparkles width={p.size} height={p.size} strokeWidth={2} />}
            </div>
          </div>
        ))}
      </div>

      {/* 3. CTA CONTENT AREA */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 lg:gap-16">
          {/* ================= KIRI: GAMBAR MASKOT & DOODLE ================= */}
          <div className="relative w-full md:w-1/2 flex flex-col items-center justify-center">
            {/* Doodle + panah tulisan tangan menunjuk ke maskot */}
            <div
              className="fbc-reveal relative self-start mb-1 ml-2 z-10"
              style={css({ '--d': '80ms' })}
            >
              <div
                className="font-handwriting text-xs sm:text-base md:text-lg font-black leading-tight -rotate-6"
                style={{ color: 'var(--color-brand-dark, #064E3B)' }}
              >
                <div className="fbc-bob">
                  <span>{t.doodleLine1}</span> <br />
                  <span>
                    {t.doodleLine2}{' '}
                    <span className="fbc-beat inline-block text-rose-500 font-normal">♡</span>
                  </span>
                </div>
              </div>
              <svg
                aria-hidden
                viewBox="0 0 60 44"
                fill="none"
                className="absolute left-[88%] top-[62%] w-9 sm:w-14 h-auto pointer-events-none"
                style={{ color: 'var(--color-brand-forest, #047857)' }}
              >
                <path
                  pathLength={1}
                  className="fbc-draw fbc-draw-arrow"
                  d="M3 5 C 24 0, 46 10, 52 34"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  pathLength={1}
                  className="fbc-draw fbc-draw-arrow"
                  d="M43 30 L52 36 L55 25"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Maskot interaktif: tilt 3D mengikuti kursor, tap untuk hujan hati */}
            <div
              className="fbc-reveal fbc-from-left relative w-full max-w-[340px] sm:max-w-[420px] cursor-pointer"
              style={css({ '--d': '160ms', touchAction: 'manipulation' })}
              onPointerMove={handleTilt}
              onPointerLeave={resetTilt}
              onPointerDown={handleMascotTap}
            >
              {/* Glow lembut di belakang maskot */}
              <div
                aria-hidden
                className="fbc-glow absolute inset-[-6%] rounded-full blur-2xl pointer-events-none z-0"
                style={{ backgroundColor: 'var(--color-brand-mint, #D1FAE5)' }}
              />

              <div
                className="fbc-shadow absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-[90%] h-6 blur-md rounded-full pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to right, transparent, var(--color-brand-dark, #064E3B), transparent)',
                  opacity: 0.15,
                }}
              />
              <div
                className="fbc-shadow absolute bottom-0 left-1/2 -translate-x-1/2 w-[75%] h-3 blur-sm rounded-full pointer-events-none"
                style={{ backgroundColor: 'var(--color-brand-dark, #064E3B)', opacity: 0.1 }}
              />

              {/* Layer: parallax > float > tilt > squash > gambar */}
              <div
                className="fbc-layer relative z-10"
                style={css({ translate: 'calc(var(--px, 0) * 8px) calc(var(--py, 0) * 6px)' })}
              >
                <div className="fbc-float">
                  <div ref={tiltRef} className="fbc-tilt">
                    <div ref={popRef}>
                      <img
                        src={CTA_BANNER_IMAGE}
                        alt={t.imageAlt}
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        referrerPolicy="no-referrer"
                        className="relative z-10 w-full h-auto object-contain drop-shadow-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Petunjuk visual "bisa di-tap" (hilang setelah tap pertama) */}
              {!tapped && (
                <span
                  aria-hidden
                  className="absolute top-1 right-2 sm:right-6 z-20 grid place-items-center h-8 w-8 rounded-full shadow-md pointer-events-none"
                  style={{ backgroundColor: 'var(--color-background, #FFFFFF)' }}
                >
                  <span className="fbc-ping absolute inset-0 rounded-full bg-rose-300" />
                  <Heart className="relative h-4 w-4 text-rose-500" fill="currentColor" strokeWidth={0} />
                </span>
              )}

              {/* Burst hati */}
              <div aria-hidden className="absolute inset-0 pointer-events-none z-30">
                {bursts.map((b) => (
                  <span
                    key={b.id}
                    className="fbc-burst absolute"
                    style={css({
                      left: b.x,
                      top: b.y,
                      '--dx': `${b.dx}px`,
                      '--dy': `${b.dy}px`,
                      '--rot': `${b.rot}deg`,
                      '--s': b.scale,
                      color: b.tone === 0 ? '#fb7185' : 'var(--color-brand-forest, #047857)',
                    })}
                  >
                    {b.tone === 2 ? (
                      <Sparkles className="h-5 w-5" />
                    ) : (
                      <Heart className="h-5 w-5" fill="currentColor" strokeWidth={0} />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ================= KANAN: KONTEN TEKS & TOMBOL ================= */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-3 sm:space-y-4 z-10">
            <div className="relative inline-block">
              <h2
                id={headingId}
                className="font-handwriting text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-snug"
                style={{ color: 'var(--color-brand-dark, #064E3B)' }}
              >
                {titleWords.map((word, i) => (
                  <React.Fragment key={`${word}-${i}`}>
                    <span
                      className="fbc-reveal inline-block"
                      style={css({ '--d': `${240 + i * 70}ms` })}
                    >
                      {word}
                    </span>{' '}
                  </React.Fragment>
                ))}
              </h2>
              <span
                aria-hidden
                className="fbc-crown absolute -top-3 -right-5 sm:-top-4 sm:-right-7 text-base sm:text-2xl pointer-events-none"
              >
                👑
              </span>
              {/* Garis bawah tulisan tangan */}
              <svg
                aria-hidden
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                fill="none"
                className="absolute left-0 -bottom-2 w-full h-3 pointer-events-none"
                style={{ color: 'var(--color-brand-forest, #047857)' }}
              >
                <path
                  pathLength={1}
                  className="fbc-draw"
                  d="M2 8 C 24 2, 40 12, 62 6 S 104 2, 126 7 S 170 11, 198 4"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            <p
              className="fbc-reveal text-xs sm:text-sm md:text-base font-semibold max-w-md leading-relaxed"
              style={css({ '--d': '420ms', color: 'var(--color-neutral-600, #64748B)' })}
            >
              {t.description}
            </p>

            <div className="fbc-reveal pt-1 sm:pt-2" style={css({ '--d': '560ms' })}>
              {/* Area tarik magnetic sedikit lebih luas dari tombol */}
              <div
                ref={magnetRef}
                className="fbc-magnet relative inline-block p-3 -m-3"
                onPointerMove={handleMagnet}
                onPointerLeave={resetMagnet}
              >
                <div className="relative">
                  <span
                    aria-hidden
                    className="fbc-halo absolute -inset-1 rounded-full blur-xl pointer-events-none"
                    style={{ backgroundColor: 'var(--color-brand-forest, #047857)' }}
                  />
                  <Link
                    href="/get-started"
                    className="fbc-cta relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 group"
                    style={{
                      backgroundImage: 'linear-gradient(to bottom, var(--color-brand-dark, #064E3B), #052317)',
                      borderWidth: '1px',
                      borderColor: 'var(--color-brand-forest, #047857)',
                    }}
                  >
                    <span
                      aria-hidden
                      className="fbc-shine pointer-events-none absolute inset-y-0 left-0 w-1/4"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
                      }}
                    />
                    <span className="relative">{t.button}</span>
                    <ArrowRight className="relative h-4 w-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesBottomCta;
