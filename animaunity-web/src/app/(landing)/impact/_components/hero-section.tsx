'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart, Play, PawPrint } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

// URL Aset Gambar Maskot Impact Hero
export const IMPACT_HERO_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ec99649f-6fc4-4fa3-831e-6a9a6bb495ef.png';

/* -------------------------------------------------------------------------- */
/*  Types & constants                                                          */
/* -------------------------------------------------------------------------- */

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

interface Particle {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  tr: number;
  size: number;
  tone: number;
}

export interface HeroSectionProps {
  /** Opsional: dipanggil saat tombol sekunder (Play) ditekan. */
  onWatchClick?: () => void;
}

// Hati + jejak kaki: sesuai tema animal welfare, warna dari token yang sudah ada.
const PARTICLE_TONES = [
  { Icon: Heart, className: 'fill-rose-400 text-rose-400' },
  { Icon: Heart, className: 'fill-rose-300 text-rose-300' },
  { Icon: PawPrint, className: 'fill-emerald-500 text-emerald-500' },
  { Icon: PawPrint, className: 'fill-emerald-300 text-emerald-300' },
];

/* -------------------------------------------------------------------------- */
/*  Styles (keyframes + hook CSS). Entrance murni CSS: tanpa flash saat SSR.   */
/* -------------------------------------------------------------------------- */

const STYLES = `
@keyframes hc-pop-in{from{opacity:0;transform:translateY(18px) scale(.98);filter:blur(6px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes hc-mascot-in{from{opacity:0;transform:translateY(34px) scale(.93) rotate(-2deg);filter:blur(8px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes hc-wipe{from{clip-path:inset(-15% 100% -15% 0)}to{clip-path:inset(-15% -5% -15% 0)}}
@keyframes hc-underline{from{scale:0 1}to{scale:1 1}}
@keyframes hc-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes hc-ground{0%,100%{scale:1;opacity:.25}50%{scale:.84;opacity:.14}}
@keyframes hc-bob{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:8deg}}
@keyframes hc-sway{0%,100%{translate:0 0}50%{translate:8px 16px}}
@keyframes hc-drift{0%,100%{scale:1}50%{scale:1.14}}
@keyframes hc-breathe{0%,100%{scale:1}50%{scale:1.06}}
@keyframes hc-beat{0%,100%{scale:1}14%{scale:1.28}28%{scale:1}42%{scale:1.2}70%{scale:1}}
@keyframes hc-wiggle{0%,84%,100%{rotate:0deg}88%{rotate:-16deg}92%{rotate:14deg}96%{rotate:-6deg}}
@keyframes hc-shine{from{transform:translateX(-160%) skewX(-18deg)}to{transform:translateX(430%) skewX(-18deg)}}
@keyframes hc-badge-shine{0%,55%{translate:-140% 0}100%{translate:360% 0}}
@keyframes hc-ring{0%{scale:1;opacity:.55}100%{scale:2;opacity:0}}
@keyframes hc-burst{0%{transform:translate(-50%,-50%) scale(.3) rotate(0deg);opacity:0}12%{opacity:1}100%{transform:translate(calc(-50% + var(--tx)),calc(-50% + var(--ty))) scale(1) rotate(var(--tr));opacity:0}}

/* Entrance: satu urutan terorkestrasi saat halaman dimuat */
.hc-reveal{animation:hc-pop-in .85s cubic-bezier(.2,.8,.2,1) var(--d,0ms) both}
.hc-mascot{animation:hc-mascot-in 1.1s cubic-bezier(.2,.8,.2,1) .2s both}
.hc-write{animation:hc-wipe .9s cubic-bezier(.4,0,.2,1) var(--d,0ms) both}
.hc-underline{transform-origin:left center;animation:hc-underline .7s cubic-bezier(.2,.8,.2,1) 1s both}

/* Parallax: pointer (--px/--py) + scroll (--sc), di-set pada section */
.hc-par{translate:calc(var(--px,0)*var(--ox,0)*1px) calc(var(--py,0)*var(--oy,0)*1px + var(--sc,0)*var(--oz,0)*1px);transition:translate .5s cubic-bezier(.2,.8,.2,1);will-change:translate}

/* Tilt 3D maskot + magnetic CTA */
.hc-tilt{transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transform-style:preserve-3d;transition:transform .4s cubic-bezier(.2,.8,.2,1);will-change:transform}
.hc-magnet{transform:translate3d(var(--mx,0px),var(--my,0px),0);transition:transform .35s cubic-bezier(.2,.8,.2,1)}

/* Loop halus */
.hc-float{animation:hc-float 6.5s ease-in-out infinite}
.hc-ground{animation:hc-ground 6.5s ease-in-out infinite}
.hc-bob{animation:hc-bob 5s ease-in-out infinite}
.hc-sway{animation:hc-sway 12s ease-in-out infinite}
.hc-drift{animation:hc-drift 15s ease-in-out infinite}
.hc-breathe{animation:hc-breathe 8s ease-in-out infinite}
.hc-beat{animation:hc-beat 2.4s ease-in-out infinite}
.hc-wiggle{animation:hc-wiggle 5s ease-in-out infinite}
.hc-badge-shine{animation:hc-badge-shine 5.5s ease-in-out infinite}
.hc-ring{animation:hc-ring 2.4s ease-out infinite}

/* Respons terhadap aksi pengguna */
.hc-particle{animation:hc-burst 1.15s cubic-bezier(.15,.8,.3,1) forwards;will-change:transform,opacity}
.hc-shine{position:absolute;top:0;bottom:0;left:0;width:34%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);transform:translateX(-160%) skewX(-18deg);pointer-events:none}
.hc-btn:hover .hc-shine{animation:hc-shine .85s ease-out}
.hc-play:hover .hc-ring{animation-play-state:paused;opacity:0}

/* Hemat tenaga: pause semua animasi saat hero di luar layar */
.hc[data-active="false"] *{animation-play-state:paused !important}

/* Hormati prefers-reduced-motion */
@media (prefers-reduced-motion:reduce){
  .hc *,.hc *::before,.hc *::after{animation:none !important;transition:none !important}
  .hc-ring{display:none}
  .hc-par,.hc-magnet,.hc-tilt{translate:none;transform:none}
}
`;

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

export function HeroSection({ onWatchClick }: HeroSectionProps) {
  const { dictionary } = useLocale();
  const t = dictionary.impactHero;

  const sectionRef = useRef<HTMLElement>(null);
  const pointerFrame = useRef(0);
  const scrollFrame = useRef(0);
  const particleId = useRef(0);
  const reducedMotion = useRef(false);
  const activeRef = useRef(true);

  const [active, setActive] = useState(true);
  const [particles, setParticles] = useState<Particle[]>([]);

  /* ---- Visibilitas, reduced motion, dan parallax scroll ---- */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.current = mq.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion.current = e.matches;
    };
    mq.addEventListener('change', onMotionChange);

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => {
        activeRef.current = entry.isIntersecting;
        setActive(entry.isIntersecting);
      });
      observer.observe(el);
    }

    const onScroll = () => {
      if (reducedMotion.current || !activeRef.current) return;
      cancelAnimationFrame(scrollFrame.current);
      scrollFrame.current = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / r.height));
        el.style.setProperty('--sc', p.toFixed(3));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      mq.removeEventListener('change', onMotionChange);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(pointerFrame.current);
      cancelAnimationFrame(scrollFrame.current);
    };
  }, []);

  /* ---- Pointer tracking section: spotlight + parallax (tanpa re-render) ---- */
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion.current) return;
    const el = sectionRef.current;
    if (!el) return;
    const { clientX, clientY } = e;

    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      el.style.setProperty('--sx', `${x}px`);
      el.style.setProperty('--sy', `${y}px`);
      el.style.setProperty('--px', ((x / r.width) * 2 - 1).toFixed(3));
      el.style.setProperty('--py', ((y / r.height) * 2 - 1).toFixed(3));
    });
  };

  const handlePointerLeave = () => {
    cancelAnimationFrame(pointerFrame.current);
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  /* ---- Tilt 3D + aura maskot ---- */
  const handleMascotMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion.current) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', `${((nx - 0.5) * 14).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - ny) * 10).toFixed(2)}deg`);
    el.style.setProperty('--ax', `${(nx * 100).toFixed(1)}%`);
    el.style.setProperty('--ay', `${(ny * 100).toFixed(1)}%`);
  };

  const handleMascotLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  /* ---- Magnetic CTA ---- */
  const handleMagnetMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion.current) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.setProperty('--mx', `${(dx * 0.16).toFixed(1)}px`);
    el.style.setProperty('--my', `${(dy * 0.26).toFixed(1)}px`);
  };

  const handleMagnetLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--mx', '0px');
    e.currentTarget.style.setProperty('--my', '0px');
  };

  /* ---- Ledakan hati & jejak kaki (klik maskot) ---- */
  const burst = useCallback((clientX: number, clientY: number, count = 12) => {
    const el = sectionRef.current;
    if (!el || reducedMotion.current) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const batch: Particle[] = Array.from({ length: count }, () => {
      const angle = -Math.PI * (0.06 + Math.random() * 0.88); // kipas ke atas
      const distance = 80 + Math.random() * 120;
      return {
        id: ++particleId.current,
        x,
        y,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance + 40, // sedikit "gravitasi"
        tr: (Math.random() - 0.5) * 90,
        size: 12 + Math.random() * 14,
        tone: Math.floor(Math.random() * PARTICLE_TONES.length),
      };
    });

    setParticles((prev) => [...prev, ...batch].slice(-48));
  }, []);

  const removeParticle = useCallback((id: number) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleMascotClick = (e: React.MouseEvent<HTMLElement>) => {
    burst(e.clientX, e.clientY, 12);
  };

  /* ---- CTA utama: smooth scroll ke #impact-dashboard (fallback ke native) ---- */
  const handlePrimaryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({
      behavior: reducedMotion.current ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(window.history.state, '', href);
  };

  return (
    <section
      ref={sectionRef}
      data-active={active}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="hc group/hero relative isolate min-h-[640px] sm:min-h-[700px] lg:min-h-[760px] overflow-hidden select-none bg-gradient-to-b from-[#eaf8f5] via-[#f2faf7] to-[#e6f7f3] pt-20 pb-16 sm:pb-24"
    >
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* 1. ATMOSPHERIC BACKGROUND GRADIENTS & BLUR ACCENTS */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className="hc-par hc-drift absolute top-0 right-1/4 h-[500px] w-[500px] rounded-full bg-radial from-white/90 via-sky-100/40 to-transparent blur-3xl"
          style={{ '--ox': 14, '--oy': 8, '--oz': 40 } as CSSVars}
        />
        <div
          className="hc-par absolute -left-20 top-12 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl"
          style={{ '--ox': -18, '--oy': -10, '--oz': -30 } as CSSVars}
        />
        <div
          className="hc-par hc-drift absolute right-0 top-24 h-96 w-96 rounded-full bg-sky-200/25 blur-3xl"
          style={{ '--ox': 22, '--oy': 12, '--oz': 60 } as CSSVars}
        />
        <div
          className="hc-par absolute bottom-10 left-1/3 h-72 w-[450px] rounded-full bg-mint-200/30 blur-3xl"
          style={{ '--ox': -12, '--oy': -8, '--oz': -20 } as CSSVars}
        />

        {/* Dot grid halus, memudar ke tepi */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(6,78,59,0.12) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at 60% 45%, black 20%, transparent 72%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 60% 45%, black 20%, transparent 72%)',
          }}
        />

        {/* Spotlight mengikuti kursor */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/hero:opacity-100"
          style={{
            background:
              'radial-gradient(460px circle at var(--sx, 50%) var(--sy, 50%), rgba(167,243,208,0.4), rgba(186,230,253,0.18) 45%, transparent 70%)',
          }}
        />
      </div>

      <div className="pointer-events-none absolute left-0 top-0 h-full w-40 opacity-40">
        <div className="hc-sway absolute -left-12 top-16 h-56 w-28 rotate-[-25deg] rounded-full bg-emerald-300/30 blur-md" />
        <div
          className="hc-sway absolute -left-8 top-60 h-48 w-24 rotate-[20deg] rounded-full bg-lime-200/40 blur-md"
          style={{ animationDelay: '-5s' }}
        />
      </div>

      {/* 2. HERO CONTAINER & CONTENT GRID */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16">
        <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* ================= KIRI: TEKS & CALL TO ACTION (5/12) ================= */}
          <div className="relative z-10 lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="hc-reveal mb-5" style={{ '--d': '0ms' } as CSSVars}>
              <div
                className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-emerald-200/80 bg-white/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest backdrop-blur-md shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-white hover:shadow-md hover:shadow-emerald-900/5"
                style={{ color: 'var(--color-brand-dark, #064E3B)' }}
              >
                <span
                  aria-hidden
                  className="hc-badge-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent"
                />
                <PawPrint className="hc-wiggle relative h-3.5 w-3.5 fill-emerald-600 text-emerald-600" />
                <span className="relative">{t.badge}</span>
              </div>
            </div>

            <h1
              className="font-handwriting text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-black leading-[1.02] tracking-tight"
              style={{ color: 'var(--color-brand-dark, #064E3B)' }}
            >
              <span className="hc-reveal inline-block" style={{ '--d': '100ms' } as CSSVars}>
                {t.titleLine1}
              </span>
              <br />
              <span className="relative inline-block mt-1">
                <span className="hc-reveal inline-block" style={{ '--d': '230ms' } as CSSVars}>
                  {t.titleLine2}
                </span>
                <span
                  className="hc-underline absolute -bottom-1.5 left-0 h-2 w-full rounded-full opacity-80 -rotate-1 pointer-events-none"
                  style={{ backgroundColor: 'var(--color-brand-mint, #D1FAE5)' }}
                />
              </span>
              <span className="hc-beat ml-2 inline-block text-rose-400 font-normal">♡</span>
            </h1>

            <p
              className="hc-reveal mt-6 max-w-md text-sm sm:text-base leading-relaxed font-medium"
              style={{ '--d': '360ms', color: 'var(--color-neutral-600, #64748B)' } as CSSVars}
            >
              {t.description}
            </p>

            <div
              className="hc-reveal mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
              style={{ '--d': '480ms' } as CSSVars}
            >
              {/* CTA utama */}
              <div
                className="-m-3 p-3"
                onPointerMove={handleMagnetMove}
                onPointerLeave={handleMagnetLeave}
              >
                <div className="hc-magnet">
                  <a
                    href="#impact-dashboard"
                    onClick={handlePrimaryClick}
                    className="hc-btn group/cta relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-md hover:shadow-xl hover:shadow-emerald-900/25 transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2faf7]"
                    style={{
                      backgroundImage:
                        'linear-gradient(to bottom, var(--color-brand-dark, #064E3B), #052317)',
                      borderWidth: '1px',
                      borderColor: 'var(--color-brand-forest, #047857)',
                    }}
                  >
                    <span aria-hidden className="hc-shine" />
                    <span className="relative">{t.ctaPrimary}</span>
                    <ArrowRight className="relative h-4 w-4 stroke-[2.5] transition-transform duration-300 group-hover/cta:translate-x-1" />
                  </a>
                </div>
              </div>

              {/* CTA sekunder */}
              <div
                className="-m-3 p-3"
                onPointerMove={handleMagnetMove}
                onPointerLeave={handleMagnetLeave}
              >
                <div className="hc-magnet">
                  <button
                    type="button"
                    onClick={onWatchClick}
                    className="hc-play group/play inline-flex items-center justify-center gap-2.5 rounded-full border border-slate-200/90 bg-white/90 px-5 py-3.5 text-xs sm:text-sm font-bold text-slate-700 shadow-xs backdrop-blur-md transition-all hover:bg-white hover:border-emerald-200 hover:shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2faf7]"
                  >
                    <span className="relative grid h-6 w-6 place-items-center rounded-full bg-emerald-50 border border-emerald-200 transition-colors duration-300 group-hover/play:bg-emerald-700 group-hover/play:border-emerald-700">
                      <span
                        aria-hidden
                        className="hc-ring pointer-events-none absolute inset-0 rounded-full bg-emerald-400/40"
                      />
                      <Play className="relative ml-0.5 h-3 w-3 fill-emerald-700 text-emerald-700 transition-colors duration-300 group-hover/play:fill-white group-hover/play:text-white" />
                    </span>
                    <span>{t.ctaSecondary}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ================= KANAN: VISUAL MASCOT ARTWORK (7/12) ================= */}
          <div className="relative z-10 lg:col-span-7 flex flex-col items-center justify-center min-h-[360px] sm:min-h-[460px] lg:min-h-[520px]">
            <div
              className="absolute -top-4 right-2 sm:top-2 sm:right-6 rotate-[-6deg] text-right font-handwriting font-black z-20 pointer-events-none select-none"
              style={{ color: 'var(--color-brand-dark, #064E3B)' }}
            >
              <div className="hc-par" style={{ '--ox': 22, '--oy': -12, '--oz': -30 } as CSSVars}>
                <span
                  className="hc-write block text-xs sm:text-base leading-tight"
                  style={{ '--d': '900ms' } as CSSVars}
                >
                  {t.doodleLine1}
                </span>
                <span
                  className="hc-write block text-base sm:text-2xl font-black leading-tight"
                  style={{ '--d': '1250ms' } as CSSVars}
                >
                  {t.doodleLine2}{' '}
                  <span className="hc-beat inline-block text-rose-400 font-normal">♡</span>
                </span>
              </div>
            </div>

            {/* Jejak kaki dekoratif, bergerak dengan kedalaman berbeda */}
            <span aria-hidden className="pointer-events-none absolute left-[4%] top-[24%] hidden sm:block">
              <span className="hc-par block" style={{ '--ox': -26, '--oy': -14, '--oz': 50 } as CSSVars}>
                <PawPrint className="hc-bob h-7 w-7 -rotate-12 fill-emerald-200/70 text-emerald-300/80" />
              </span>
            </span>
            <span aria-hidden className="pointer-events-none absolute right-[3%] bottom-[28%] hidden sm:block">
              <span className="hc-par block" style={{ '--ox': 30, '--oy': 12, '--oz': -40 } as CSSVars}>
                <PawPrint
                  className="hc-bob h-9 w-9 rotate-[18deg] fill-emerald-200/60 text-emerald-300/70"
                  style={{ animationDelay: '-2s' }}
                />
              </span>
            </span>
            <span aria-hidden className="pointer-events-none absolute left-[16%] bottom-[10%]">
              <span className="hc-par block" style={{ '--ox': -16, '--oy': 8, '--oz': 30 } as CSSVars}>
                <PawPrint
                  className="hc-bob h-5 w-5 rotate-6 fill-rose-200/60 text-rose-300/70"
                  style={{ animationDelay: '-3.5s' }}
                />
              </span>
            </span>

            <div
              className="hc-breathe absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-[60%] rounded-full blur-2xl pointer-events-none -z-10"
              style={{ backgroundColor: 'var(--color-brand-mint, #D1FAE5)', opacity: 0.6 }}
            />

            {/* Area interaktif maskot: tilt 3D + aura mengikuti kursor */}
            <div
              className="group/mascot relative w-full max-w-[540px] sm:max-w-[620px]"
              style={{ perspective: '1100px' }}
              onPointerMove={handleMascotMove}
              onPointerLeave={handleMascotLeave}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[-6%] -z-10 opacity-0 transition-opacity duration-500 group-hover/mascot:opacity-100"
                style={{
                  background:
                    'radial-gradient(closest-side at var(--ax, 50%) var(--ay, 50%), rgba(255,255,255,0.95), rgba(167,243,208,0.4) 55%, transparent 100%)',
                  filter: 'blur(26px)',
                }}
              />

              <div
                className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[90%] h-8 blur-lg rounded-full pointer-events-none hc-ground"
                style={{
                  background:
                    'linear-gradient(to right, transparent, var(--color-brand-dark, #064E3B), transparent)',
                  opacity: 0.25,
                }}
              />

              <div className="hc-mascot hc-par" style={{ '--ox': 8, '--oy': -5, '--oz': 46 } as CSSVars}>
                <div className="hc-float">
                  <div className="hc-tilt">
                    <img
                      src={IMPACT_HERO_IMAGE}
                      alt={t.imageAlt}
                      loading="eager"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onClick={handleMascotClick}
                      className="relative z-10 w-full h-auto cursor-pointer object-contain drop-shadow-sm transition-transform duration-500 [-webkit-tap-highlight-color:transparent] hover:scale-[1.03] active:scale-[0.98]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM ORGANIC TRANSITION OVERLAY */}
      <div className="absolute bottom-0 left-1/2 h-12 w-[90%] -translate-x-1/2 translate-y-1/2 rounded-[50%] bg-white/60 blur-xl pointer-events-none" />

      {/* ===== LAYER PARTIKEL (klik maskot) ===== */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-30">
        {particles.map((p) => {
          const { Icon, className } = PARTICLE_TONES[p.tone];
          return (
            <span
              key={p.id}
              className="hc-particle absolute"
              style={
                {
                  left: p.x,
                  top: p.y,
                  '--tx': `${p.tx.toFixed(1)}px`,
                  '--ty': `${p.ty.toFixed(1)}px`,
                  '--tr': `${p.tr.toFixed(0)}deg`,
                } as CSSVars
              }
              onAnimationEnd={() => removeParticle(p.id)}
            >
              <Icon className={className} style={{ width: p.size, height: p.size }} />
            </span>
          );
        })}
      </div>
    </section>
  );
}

export default HeroSection;
