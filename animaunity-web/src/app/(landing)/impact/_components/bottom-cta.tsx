'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

const BIRD_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/d8364629-7e2f-4ecc-94ad-054294342fca.png';
const FOX_TURTLE_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/0f1fe0d5-7178-485f-b249-9f875fb79ad8.png';

/* -------------------------------------------------------------------------- */
/*  Types & constants                                                          */
/* -------------------------------------------------------------------------- */

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;
type RevealState = 'idle' | 'armed' | 'shown';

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

export interface BottomCTAProps {
  /** Opsional: dipanggil saat tombol CTA ditekan (setelah efek hati muncul). */
  onCtaClick?: () => void;
}

const PARTICLE_TONES = [
  'fill-rose-500 text-rose-500',
  'fill-pink-400 text-pink-400',
  'fill-pink-300 text-pink-300',
  'fill-emerald-300 text-emerald-300',
];

// Statis (bukan Math.random) agar SSR dan hidrasi selalu cocok.
const AMBIENT_HEARTS = [
  { left: '14%', delay: '0s', dur: '10s', size: 14 },
  { left: '36%', delay: '4s', dur: '12s', size: 11 },
  { left: '61%', delay: '2s', dur: '11s', size: 15 },
  { left: '84%', delay: '6s', dur: '10.5s', size: 12 },
];

/* -------------------------------------------------------------------------- */
/*  Styles (keyframes + state hooks). Dipisah agar JSX tetap bersih.           */
/* -------------------------------------------------------------------------- */

const STYLES = `
@keyframes bcta-pop-in{from{opacity:0;transform:translateY(18px) scale(.98);filter:blur(6px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes bcta-float-a{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-10px) rotate(1.5deg)}}
@keyframes bcta-float-b{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-8px) rotate(-1.5deg)}}
@keyframes bcta-ground{0%,100%{scale:1;opacity:.9}50%{scale:.8;opacity:.45}}
@keyframes bcta-aurora-a{0%,100%{translate:0 0;scale:1}50%{translate:42px -26px;scale:1.12}}
@keyframes bcta-aurora-b{0%,100%{translate:0 0;scale:1}50%{translate:-38px 30px;scale:1.18}}
@keyframes bcta-breathe{0%,100%{scale:1;opacity:1}50%{scale:1.12;opacity:.7}}
@keyframes bcta-rise{0%{transform:translateY(0) rotate(-8deg);opacity:0}15%{opacity:.7}100%{transform:translateY(-230px) rotate(10deg);opacity:0}}
@keyframes bcta-burst{0%{transform:translate(-50%,-50%) scale(.3) rotate(0deg);opacity:0}12%{opacity:1}100%{transform:translate(calc(-50% + var(--tx)),calc(-50% + var(--ty))) scale(1) rotate(var(--tr));opacity:0}}
@keyframes bcta-beat{0%,100%{scale:1}14%{scale:1.28}28%{scale:1}42%{scale:1.2}70%{scale:1}}
@keyframes bcta-shine{from{transform:translateX(-160%) skewX(-18deg)}to{transform:translateX(430%) skewX(-18deg)}}
@keyframes bcta-badge-shine{0%,55%{translate:-140% 0}100%{translate:360% 0}}
@keyframes bcta-ring{0%{scale:1;opacity:.5}100%{scale:1.4;opacity:0}}
@keyframes bcta-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes bcta-twinkle{0%,100%{scale:.65;opacity:.45;rotate:0deg}50%{scale:1.1;opacity:1;rotate:20deg}}
@keyframes bcta-underline{from{scale:0 1}to{scale:1 1}}

/* Entrance: satu urutan terorkestrasi saat section masuk viewport */
.bcta[data-state="armed"] .bcta-reveal{opacity:0}
.bcta[data-state="shown"] .bcta-reveal{animation:bcta-pop-in .85s cubic-bezier(.2,.8,.2,1) var(--d,0ms) both}
.bcta-draw{stroke-dasharray:1;stroke-dashoffset:0}
.bcta[data-state="armed"] .bcta-draw{stroke-dashoffset:1}
.bcta[data-state="shown"] .bcta-draw{animation:bcta-draw .9s ease-out .75s both}
.bcta-underline{transform-origin:left center}
.bcta[data-state="armed"] .bcta-underline{scale:0 1}
.bcta[data-state="shown"] .bcta-underline{animation:bcta-underline .7s cubic-bezier(.2,.8,.2,1) .95s both}

/* Parallax mengikuti pointer (variabel --px / --py di-set pada section) */
.bcta-par{translate:calc(var(--px,0)*var(--ox,0)*1px) calc(var(--py,0)*var(--oy,0)*1px);transition:translate .6s cubic-bezier(.2,.8,.2,1);will-change:translate}

/* Magnetic CTA */
.bcta-magnet{transform:translate3d(var(--mx,0px),var(--my,0px),0);transition:transform .35s cubic-bezier(.2,.8,.2,1)}

/* Loop halus */
.bcta-float-a{animation:bcta-float-a 6s ease-in-out infinite}
.bcta-float-b{animation:bcta-float-b 7s ease-in-out infinite;animation-delay:-2s}
.bcta-ground-a{animation:bcta-ground 6s ease-in-out infinite}
.bcta-ground-b{animation:bcta-ground 7s ease-in-out infinite;animation-delay:-2s}
.bcta-aurora-a{animation:bcta-aurora-a 14s ease-in-out infinite}
.bcta-aurora-b{animation:bcta-aurora-b 17s ease-in-out infinite}
.bcta-breathe{animation:bcta-breathe 9s ease-in-out infinite}
.bcta-ambient{opacity:0;animation:bcta-rise linear infinite}
.bcta-beat{animation:bcta-beat 2.4s ease-in-out infinite}
.bcta-twinkle{animation:bcta-twinkle 3.2s ease-in-out infinite}
.bcta-badge-shine{animation:bcta-badge-shine 5.5s ease-in-out infinite}
.bcta-ring{animation:bcta-ring 2.6s ease-out infinite}

/* Respons terhadap aksi pengguna */
.bcta-particle{animation:bcta-burst 1.1s cubic-bezier(.15,.8,.3,1) forwards;will-change:transform,opacity}
.bcta-shine{position:absolute;top:0;bottom:0;left:0;width:34%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);transform:translateX(-160%) skewX(-18deg);pointer-events:none}
.bcta-btn:hover .bcta-shine{animation:bcta-shine .85s ease-out}
.bcta-btn-wrap:hover .bcta-ring{animation-play-state:paused;opacity:0}

/* Hemat tenaga: pause semua animasi saat section di luar layar */
.bcta[data-active="false"] *{animation-play-state:paused !important}

/* Hormati prefers-reduced-motion */
@media (prefers-reduced-motion:reduce){
  .bcta *,.bcta *::before,.bcta *::after{animation:none !important;transition:none !important}
  .bcta[data-state] .bcta-reveal{opacity:1 !important;transform:none !important;filter:none !important}
  .bcta[data-state] .bcta-draw{stroke-dashoffset:0 !important}
  .bcta[data-state] .bcta-underline{scale:1 1 !important}
  .bcta-ambient,.bcta-ring{display:none}
  .bcta-par,.bcta-magnet{translate:none;transform:none}
}
`;

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

export function BottomCTA({ onCtaClick }: BottomCTAProps) {
  const { dictionary } = useLocale();
  const t = dictionary.impactBottomCta;

  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef(0);
  const particleId = useRef(0);
  const reducedMotion = useRef(false);

  const [state, setState] = useState<RevealState>('idle');
  const [active, setActive] = useState(true);
  const [particles, setParticles] = useState<Particle[]>([]);

  /* ---- Reveal saat masuk viewport + deteksi reduced motion ---- */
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
    const setupFrame = requestAnimationFrame(() => {
      if (typeof IntersectionObserver === 'undefined') {
        setState('shown');
      } else {
        setState((s) => (s === 'idle' ? 'armed' : s));
      }
    });

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          setActive(entry.isIntersecting);
          if (entry.isIntersecting) setState('shown');
        },
        { threshold: 0.25 },
      );
      observer.observe(el);
    }

    return () => {
      mq.removeEventListener('change', onMotionChange);
      observer?.disconnect();
      cancelAnimationFrame(setupFrame);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  /* ---- Pointer tracking: parallax maskot + spotlight (tanpa re-render) ---- */
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion.current) return;
    const el = sectionRef.current;
    if (!el) return;
    const { clientX, clientY } = e;

    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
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
    cancelAnimationFrame(frameRef.current);
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  /* ---- Magnetic button ---- */
  const handleMagnetMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion.current) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.setProperty('--mx', `${(dx * 0.18).toFixed(1)}px`);
    el.style.setProperty('--my', `${(dy * 0.28).toFixed(1)}px`);
  };

  const handleMagnetLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--mx', '0px');
    e.currentTarget.style.setProperty('--my', '0px');
  };

  /* ---- Ledakan hati (CTA & klik maskot) ---- */
  const burst = useCallback((clientX: number, clientY: number, count = 12) => {
    const el = sectionRef.current;
    if (!el || reducedMotion.current) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const batch: Particle[] = Array.from({ length: count }, () => {
      const angle = -Math.PI * (0.08 + Math.random() * 0.84); // kipas ke atas
      const distance = 70 + Math.random() * 110;
      return {
        id: ++particleId.current,
        x,
        y,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance + 36, // sedikit "gravitasi"
        tr: (Math.random() - 0.5) * 80,
        size: 10 + Math.random() * 14,
        tone: Math.floor(Math.random() * PARTICLE_TONES.length),
      };
    });

    setParticles((prev) => [...prev, ...batch].slice(-48));
  }, []);

  const removeParticle = useCallback((id: number) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleCtaClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 16);
    onCtaClick?.();
  };

  const handleMascotClick = (e: React.MouseEvent<HTMLElement>) => {
    burst(e.clientX, e.clientY, 9);
  };

  return (
    <section
      ref={sectionRef}
      data-state={state}
      data-active={active}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="bcta group/cta relative isolate overflow-hidden bg-gradient-to-b from-[#eaf8f5] via-[#f0faf7] to-[#e4f6f1] px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* ===== LATAR: aurora, dot grid, spotlight, hati ambient ===== */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bcta-breathe absolute top-1/2 left-1/2 h-96 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-200/20 blur-3xl" />
        <div className="bcta-aurora-a absolute -top-16 -left-10 h-72 w-72 rounded-full bg-pink-200/25 blur-3xl" />
        <div className="bcta-aurora-b absolute -right-10 -bottom-20 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl" />

        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(6,78,59,0.14) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 75%)',
          }}
        />

        {/* Spotlight mengikuti kursor */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/cta:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--sx, 50%) var(--sy, 50%), rgba(167,243,208,0.45), transparent 65%)',
          }}
        />

        {AMBIENT_HEARTS.map((h, i) => (
          <span
            key={i}
            className="bcta-ambient absolute bottom-0 font-serif text-pink-300"
            style={{
              left: h.left,
              fontSize: h.size,
              animationDelay: h.delay,
              animationDuration: h.dur,
            }}
          >
            ♡
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl min-h-[260px] sm:min-h-[300px] flex items-center justify-between">
        {/* ===== 1. MASKOT KIRI + TEXT ANNOTATION ===== */}
        <div className="group/bird relative hidden md:flex items-end shrink-0 w-1/4 h-full">
          <div
            className="bcta-par relative"
            style={{ '--ox': -20, '--oy': -10 } as CSSVars}
          >
            <div className="bcta-ground-a absolute -bottom-1 left-1/2 h-2.5 w-3/5 -translate-x-1/2 rounded-full bg-emerald-900/10 blur-md" />
            <div className="bcta-float-a">
              <img
                src={BIRD_IMAGE}
                alt={t.birdAlt}
                draggable={false}
                loading="lazy"
                decoding="async"
                onClick={handleMascotClick}
                className="h-44 sm:h-52 lg:h-60 w-auto cursor-pointer object-contain drop-shadow-sm select-none transition-transform duration-500 ease-out [-webkit-tap-highlight-color:transparent] group-hover/bird:scale-105 group-hover/bird:-rotate-3 active:scale-95"
              />
            </div>
          </div>

          <div className="absolute left-[78%] top-2 lg:top-4 w-44 -rotate-6 select-none pointer-events-none transition-transform duration-500 ease-out group-hover/bird:-rotate-3 group-hover/bird:translate-x-1">
            <div className="bcta-par" style={{ '--ox': -34, '--oy': -16 } as CSSVars}>
              <p className="font-serif italic text-xs sm:text-[14px] font-medium leading-[1.35] text-emerald-900">
                <span className="bcta-reveal block" style={{ '--d': '500ms' } as CSSVars}>
                  {t.annotationLine1}
                </span>
                <span className="bcta-reveal block" style={{ '--d': '620ms' } as CSSVars}>
                  {t.annotationLine2}
                </span>
                <span
                  className="bcta-reveal block"
                  style={{ '--d': '740ms' } as CSSVars}
                >
                  <span className="relative inline-block mt-0.5 font-bold">
                    {t.annotationLine3}
                    <span className="bcta-underline absolute -bottom-0.5 left-0 h-1 w-full rounded-full bg-pink-300 opacity-80" />
                  </span>
                  <span className="bcta-beat ml-1 inline-block text-pink-400 not-italic font-normal">
                    ♡
                  </span>
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* ===== 2. TENGAH: CONTENT UTAMA ===== */}
        <div className="relative z-10 flex-1 max-w-xl mx-auto text-center px-2">
          {/* Glow lembut agar teks tetap terbaca di atas dot grid */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-60 w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-2xl"
          />

          <div className="bcta-reveal mb-3.5 flex justify-center" style={{ '--d': '0ms' } as CSSVars}>
            <div className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-emerald-100 bg-white/80 px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-900 backdrop-blur-xs shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-white hover:shadow-md hover:shadow-emerald-900/5">
              <span
                aria-hidden
                className="bcta-badge-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent"
              />
              <Heart className="bcta-beat relative h-3 w-3 fill-rose-500 text-rose-500" />
              <span className="relative">{t.badge}</span>
            </div>
          </div>

          <h2
            className="bcta-reveal text-3xl sm:text-4xl lg:text-[44px] font-black leading-[1.12] tracking-tight text-slate-900"
            style={{ '--d': '120ms' } as CSSVars}
          >
            {t.titlePrefix}{' '}
            <span className="relative inline-block font-serif italic font-normal text-emerald-900">
              {t.titleHighlight}
              <svg
                aria-hidden
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full text-pink-300"
              >
                <path
                  d="M2 7 Q 25 1, 50 5 T 98 4"
                  pathLength={1}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="bcta-draw"
                />
              </svg>
              <Sparkles
                aria-hidden
                className="bcta-twinkle pointer-events-none absolute -top-2 -right-5 h-4 w-4 text-pink-400"
              />
            </span>
          </h2>

          <p
            className="bcta-reveal mx-auto mt-3.5 max-w-md text-xs sm:text-sm leading-relaxed font-normal text-slate-600"
            style={{ '--d': '240ms' } as CSSVars}
          >
            {t.description}
          </p>

          <div className="bcta-reveal mt-6 flex justify-center" style={{ '--d': '360ms' } as CSSVars}>
            {/* Area magnet: sedikit lebih besar dari tombol */}
            <div
              className="-m-4 p-4"
              onPointerMove={handleMagnetMove}
              onPointerLeave={handleMagnetLeave}
            >
              <div className="bcta-magnet">
                <div className="bcta-btn-wrap relative">
                  <span
                    aria-hidden
                    className="bcta-ring pointer-events-none absolute inset-0 rounded-full bg-emerald-900/30"
                  />
                  <button
                    type="button"
                    onClick={handleCtaClick}
                    className="bcta-btn group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-emerald-900 px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-900/10 transition-all duration-300 hover:bg-emerald-800 hover:scale-105 hover:shadow-xl hover:shadow-emerald-900/25 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f0faf7]"
                  >
                    <span aria-hidden className="bcta-shine" />
                    <span className="relative">{t.button}</span>
                    <ArrowRight className="relative h-4 w-4 stroke-[2.5] transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== 3. MASKOT KANAN (RUBAH & KURA-KURA) ===== */}
        <div className="group/fox relative hidden md:flex items-end justify-end shrink-0 w-1/4 h-full">
          <div
            className="bcta-par absolute top-2 left-6"
            style={{ '--ox': 26, '--oy': -14 } as CSSVars}
          >
            <div className="bcta-beat rotate-12 select-none font-serif text-2xl text-pink-400 transition-transform duration-500 group-hover/fox:-rotate-6">
              ♡
            </div>
          </div>

          <div className="bcta-par relative" style={{ '--ox': 18, '--oy': -10 } as CSSVars}>
            <div className="bcta-ground-b absolute -bottom-1 left-1/2 h-2.5 w-3/5 -translate-x-1/2 rounded-full bg-emerald-900/10 blur-md" />
            <div className="bcta-float-b">
              <img
                src={FOX_TURTLE_IMAGE}
                alt={t.foxTurtleAlt}
                draggable={false}
                loading="lazy"
                decoding="async"
                onClick={handleMascotClick}
                className="h-44 sm:h-52 lg:h-60 w-auto cursor-pointer object-contain drop-shadow-sm select-none transition-transform duration-500 ease-out [-webkit-tap-highlight-color:transparent] group-hover/fox:scale-105 group-hover/fox:rotate-3 active:scale-95"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tampilan Maskot Seluler (Mobile Fallback) */}
      <div className="flex md:hidden justify-between items-end mt-6 -mb-4 opacity-90 px-4">
        <div className="bcta-float-a">
          <img
            src={BIRD_IMAGE}
            alt={t.birdAlt}
            draggable={false}
            loading="lazy"
            decoding="async"
            onClick={handleMascotClick}
            className="h-20 w-auto object-contain transition-transform duration-300 [-webkit-tap-highlight-color:transparent] active:scale-90"
          />
        </div>
        <div className="bcta-float-b">
          <img
            src={FOX_TURTLE_IMAGE}
            alt={t.foxTurtleAlt}
            draggable={false}
            loading="lazy"
            decoding="async"
            onClick={handleMascotClick}
            className="h-20 w-auto object-contain transition-transform duration-300 [-webkit-tap-highlight-color:transparent] active:scale-90"
          />
        </div>
      </div>

      {/* ===== LAYER PARTIKEL HATI (klik CTA / maskot) ===== */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-30">
        {particles.map((p) => (
          <span
            key={p.id}
            className="bcta-particle absolute"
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
            <Heart
              className={PARTICLE_TONES[p.tone]}
              style={{ width: p.size, height: p.size }}
            />
          </span>
        ))}
      </div>
    </section>
  );
}

export default BottomCTA;
