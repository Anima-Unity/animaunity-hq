'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play, Shield, Heart, Activity, Cpu } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

type FeaturesHeroProps = {
  /** Opsional: dipanggil saat tombol "Watch video" diklik (mis. buka modal video). */
  onWatchVideo?: () => void;
};

type HeartParticle = {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  size: number;
  tone: boolean;
};

const vars = (o: Record<string, string | number>) => o as React.CSSProperties;

const SPOT_MASK =
  'radial-gradient(220px circle at var(--mx) var(--my), #000 0%, transparent 100%)';

/* Warna halo di belakang Luna, mengikuti badge yang sedang di-hover (urutan = NAV) */
const TONES = [
  'rgba(45,212,191,.45)', // identity   → teal
  'rgba(251,191,36,.42)', // relationships → amber
  'rgba(251,113,133,.38)', // health     → rose
  'rgba(34,211,238,.42)', // integration → cyan
];

/* Badge navigasi (warna & ikon sama seperti aslinya) */
const NAV = [
  {
    key: 'identity',
    Icon: Shield,
    box: 'border-emerald-100 text-[#083827] hover:border-teal-300 hover:shadow-teal-900/10 focus-visible:ring-teal-400',
    tile: 'bg-teal-50 text-teal-600 group-hover:bg-teal-500 group-focus-visible:bg-teal-500',
    label: '',
  },
  {
    key: 'relationships',
    Icon: Heart,
    box: 'border-amber-100 text-amber-900 hover:border-amber-300 hover:shadow-amber-900/10 focus-visible:ring-amber-400',
    tile: 'bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-focus-visible:bg-amber-500',
    label: 'text-[11px]',
  },
  {
    key: 'health',
    Icon: Activity,
    box: 'border-rose-100 text-rose-900 hover:border-rose-300 hover:shadow-rose-900/10 focus-visible:ring-rose-400',
    tile: 'bg-rose-50 text-rose-600 group-hover:bg-rose-500 group-focus-visible:bg-rose-500',
    label: '',
  },
  {
    key: 'integration',
    Icon: Cpu,
    box: 'border-cyan-100 text-cyan-900 hover:border-cyan-300 hover:shadow-cyan-900/10 focus-visible:ring-cyan-400',
    tile: 'bg-cyan-50 text-cyan-600 group-hover:bg-cyan-500 group-focus-visible:bg-cyan-500',
    label: '',
  },
] as const;

/* Semua keyframe/transisi custom di sini → komponen self-contained
 * (tanpa ubah tailwind.config / globals.css). Entrance murni CSS,
 * jadi hero langsung tampil saat first paint tanpa menunggu hydration. */
const CSS = `
.fh-root{--mx:50%;--my:50%;--px:0;--py:0}

/* Entrance terorkestrasi (backwards = kembali ke style normal setelah selesai) */
@keyframes fh-in{from{opacity:0;transform:translate(var(--fx,0px),var(--fy,14px))}to{opacity:1;transform:none}}
.fh-rv{animation:fh-in .8s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:var(--d,0ms)}

/* Coretan tangan yang menggambar dirinya sendiri */
@keyframes fh-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.fh-draw{stroke-dasharray:1;animation:fh-draw 1s cubic-bezier(.65,0,.35,1) backwards;animation-delay:var(--d,0ms)}

/* Sapuan stabilo di belakang baris judul ke-2 */
@keyframes fh-swipe{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.fh-swipe{transform-origin:left center;animation:fh-swipe .9s cubic-bezier(.65,0,.35,1) backwards;animation-delay:var(--d,0ms)}

/* Spotlight yang mengikuti kursor */
.fh-spot{opacity:0;transition:opacity .5s ease}
.fh-root[data-active='true'] .fh-spot{opacity:1}

/* Parallax halus (properti "translate"/"rotate", tidak bentrok dengan transform) */
.fh-par{translate:calc(var(--px) * var(--kx,0px)) calc(var(--py) * var(--ky,0px));rotate:calc(var(--px) * var(--kr,0deg));transition:translate .4s ease-out,rotate .4s ease-out}

/* Luna: melayang + dicolek */
@keyframes fh-float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-9px) rotate(.6deg)}}
.fh-float{animation:fh-float 6s ease-in-out infinite}
@keyframes fh-poke{0%{transform:translateY(0) scale(1)}28%{transform:translateY(-16px) scale(.97,1.05)}58%{transform:translateY(0) scale(1.05,.94)}80%{transform:scale(.99,1.02)}100%{transform:scale(1)}}
.fh-poke{transform-origin:50% 100%;animation:fh-poke .65s ease-out}

/* Halo di belakang Luna: bereaksi pada badge yang di-hover */
.fh-halo{opacity:0;transition:opacity .6s ease,transform .6s ease}
.fh-halo-base{opacity:.9}
.fh-stage[data-petting='true'] .fh-halo-base{opacity:1;transform:scale(1.08)}
.fh-stage[data-tone='0'] .fh-halo-0,
.fh-stage[data-tone='1'] .fh-halo-1,
.fh-stage[data-tone='2'] .fh-halo-2,
.fh-stage[data-tone='3'] .fh-halo-3{opacity:1;transform:scale(1.06)}

/* Ledakan hati */
@keyframes fh-heart{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(var(--r)) scale(1)}}
.fh-heart{position:absolute;left:var(--x);top:var(--y);animation:fh-heart 1s cubic-bezier(.2,.8,.3,1) forwards;will-change:transform,opacity}
@keyframes fh-beat{0%,100%{transform:scale(1)}40%{transform:scale(1.4)}}
.fh-beat{animation:fh-beat .7s ease-in-out infinite}

/* Badge: kaki kucing bergoyang saat hover */
@keyframes fh-wiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-18deg)}75%{transform:rotate(14deg)}}
.fh-badge:hover .fh-paw{animation:fh-wiggle .6s ease}

/* Tombol video: ring denyut mengundang klik */
@keyframes fh-ring{0%{transform:scale(1);opacity:.7}70%,100%{transform:scale(2.1);opacity:0}}
.fh-ring{animation:fh-ring 2.4s ease-out infinite}
.fh-vid:hover .fh-ring,.fh-vid:focus-visible .fh-ring{animation:none;opacity:0}

@media (prefers-reduced-motion: reduce){
  .fh-rv,.fh-draw,.fh-swipe,.fh-float,.fh-poke,.fh-beat,.fh-ring,.fh-badge:hover .fh-paw{animation:none!important}
  .fh-par,.fh-spot,.fh-halo{transition:none!important}
  .fh-par{translate:none!important;rotate:none!important}
  .fh-heart{display:none}
  .fh-ring{opacity:0}
}
`;

/* Pecah teks jadi kata-kata yang muncul berurutan */
function Words({ text, start, step = 70 }: { text: React.ReactNode; start: number; step?: number }) {
  if (typeof text !== 'string') return <>{text}</>;
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="fh-rv inline-block" style={vars({ '--d': `${start + i * step}ms` })}>
            {w}
          </span>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </>
  );
}

export function FeaturesHero({ onWatchVideo }: FeaturesHeroProps) {
  const { dictionary } = useLocale();
  const t = dictionary.featuresHero;

  const lunaHeroImage =
    'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/1251e1b7-e981-47d7-a692-d3cb959b471c.png';

  const sectionRef = useRef<HTMLElement>(null);
  const lunaRef = useRef<HTMLDivElement>(null);
  const magnetZoneRef = useRef<HTMLDivElement>(null);
  const magnetRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const idRef = useRef(0);

  const [tone, setTone] = useState<number | null>(null);
  const [petting, setPetting] = useState(false);
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  useEffect(
    () => () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  /* Pointer tracking → CSS variables (tanpa re-render) */
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const { clientX, clientY } = e;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      el.style.setProperty('--px', ((x / r.width) * 2 - 1).toFixed(3));
      el.style.setProperty('--py', ((y / r.height) * 2 - 1).toFixed(3));
      el.dataset.active = 'true';
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.dataset.active = 'false';
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  }, []);

  /* Tombol utama magnetik */
  const handleMagnetMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const zone = magnetZoneRef.current;
    const el = magnetRef.current;
    if (!zone || !el) return;
    const r = zone.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    el.style.transform = `translate3d(${(dx * 7).toFixed(1)}px, ${(dy * 5).toFixed(1)}px, 0)`;
  };
  const handleMagnetLeave = () => {
    if (magnetRef.current) magnetRef.current.style.transform = 'translate3d(0,0,0)';
  };

  /* Hati beterbangan dari titik (x, y) relatif terhadap section */
  const burstHearts = (x: number, y: number) => {
    const batch: HeartParticle[] = Array.from({ length: 7 }, () => ({
      id: ++idRef.current,
      x,
      y,
      dx: (Math.random() - 0.5) * 120,
      dy: -(40 + Math.random() * 90),
      rot: (Math.random() - 0.5) * 50,
      size: 12 + Math.random() * 12,
      tone: Math.random() > 0.5,
    }));
    setHearts((prev) => [...prev.slice(-14), ...batch]);
    window.setTimeout(
      () => setHearts((prev) => prev.filter((h) => !batch.some((b) => b.id === h.id))),
      1100,
    );
  };

  const burstFromEvent = (e: React.MouseEvent) => {
    const section = sectionRef.current;
    if (!section) return;
    const r = section.getBoundingClientRect();
    burstHearts(e.clientX - r.left, e.clientY - r.top);
  };

  /* Colek Luna → melompat + hati */
  const petLuna = (e: React.MouseEvent<HTMLDivElement>) => {
    const luna = lunaRef.current;
    if (luna) {
      luna.classList.remove('fh-poke');
      void luna.offsetWidth; // restart animasi
      luna.classList.add('fh-poke');
    }
    burstFromEvent(e);
  };

  /* Scroll halus ke anchor, fallback ke perilaku bawaan jika target tidak ada */
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', hash);
  };

  return (
    <section
      ref={sectionRef}
      data-active="false"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className="fh-root relative w-full overflow-hidden bg-gradient-to-br from-[#dff2fb] via-[#e7f7ef] to-[#f4faf6] pt-28 pb-20 lg:pt-32 lg:pb-28 select-none"
    >
      <style>{CSS}</style>

      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/90 via-transparent to-transparent" />

      {/* Orb kedalaman (bergerak berlawanan arah kursor) */}
      <div
        aria-hidden
        className="fh-par pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-sky-200/50 blur-3xl"
        style={vars({ '--kx': '-18px', '--ky': '-12px' })}
      />
      <div
        aria-hidden
        className="fh-par pointer-events-none absolute -left-20 bottom-24 h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl"
        style={vars({ '--kx': '16px', '--ky': '10px' })}
      />

      {/* Spotlight: dot grid menyala + cahaya hijau di bawah kursor */}
      <div
        aria-hidden
        className="fh-spot pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(20,160,104,.45) 1.2px, transparent 1.2px)',
          backgroundSize: '16px 16px',
          WebkitMaskImage: SPOT_MASK,
          maskImage: SPOT_MASK,
        }}
      />
      <div
        aria-hidden
        className="fh-spot pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx) var(--my), rgba(16,185,129,.12), transparent 70%)',
        }}
      />

      {/* INNER CONTAINER (Membatasi lebar konten di tengah) */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* ================= 1. KIRI: TEKS & CTA (6 KOLOM) ================= */}
          <div className="space-y-5 lg:col-span-6">
            {/* Badge */}
            <div
              className="fh-rv fh-badge inline-flex cursor-default items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-[11px] font-bold text-emerald-900 shadow-2xs backdrop-blur transition-colors duration-300 hover:border-emerald-300 hover:bg-white"
              style={vars({ '--d': '0ms' })}
            >
              <span className="fh-paw inline-block text-emerald-700">🐾</span>
              <span className="uppercase tracking-wider">{t.badge}</span>
            </div>

            {/* Title Utama dengan Handwriting Style & Heart Doodle */}
            <div className="relative">
              <h1 className="font-handwriting text-5xl sm:text-6xl lg:text-[68px] font-black leading-[0.98] text-[#0d3827] tracking-tight">
                <Words text={t.titleLine1} start={120} /> <br />
                <span className="relative inline-block text-[#0a2e20]">
                  {/* Sapuan stabilo di belakang baris ke-2 */}
                  <span
                    aria-hidden
                    className="fh-swipe pointer-events-none absolute -inset-x-1.5 bottom-[8%] -z-10 h-[34%] rounded-full bg-emerald-300/40"
                    style={{ rotate: '-1deg', ...vars({ '--d': '900ms' }) }}
                  />
                  <Words text={t.titleLine2} start={300} />
                  {/* Heart Doodle Pink (klik untuk hujan hati) */}
                  <span
                    aria-hidden
                    onClick={burstFromEvent}
                    className="fh-rv absolute -right-9 top-1 rotate-12 cursor-pointer font-handwriting text-3xl font-normal text-rose-400 transition-transform duration-300 hover:rotate-[24deg] hover:scale-125 sm:text-4xl"
                    style={vars({ '--d': '1100ms' })}
                  >
                    ♡
                  </span>
                </span>
              </h1>
            </div>

            {/* Subtitle / Deskripsi */}
            <p
              className="fh-rv max-w-md text-xs sm:text-sm font-medium leading-relaxed text-neutral-600 text-pretty"
              style={vars({ '--d': '560ms' })}
            >
              {t.description}
            </p>

            {/* Buttons CTA */}
            <div
              className="fh-rv flex flex-wrap items-center gap-3 pt-2"
              style={vars({ '--d': '700ms' })}
            >
              {/* Tombol utama (magnetik) */}
              <div
                ref={magnetZoneRef}
                onPointerMove={handleMagnetMove}
                onPointerLeave={handleMagnetLeave}
                className="-m-2 p-2"
              >
                <div
                  ref={magnetRef}
                  className="transition-transform duration-200 ease-out will-change-transform"
                >
                  <Link
                    href="#identity"
                    onClick={(e) => goTo(e, '#identity')}
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-[#083827] px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-950/20 transition-all hover:bg-[#05291c] hover:shadow-xl hover:shadow-emerald-950/25 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e7f7ef]"
                  >
                    {/* Kilau yang menyapu saat hover */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
                    />
                    <span className="relative">{t.getStarted}</span>
                    <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <button
                type="button"
                onClick={onWatchVideo}
                className="fh-vid group inline-flex items-center gap-2 rounded-2xl border border-neutral-200/80 bg-white/90 px-5 py-3.5 text-xs sm:text-sm font-bold text-neutral-800 shadow-2xs backdrop-blur transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-white hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e7f7ef]"
              >
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 transition-colors duration-300 group-hover:bg-emerald-800">
                  <span
                    aria-hidden
                    className="fh-ring absolute inset-0 rounded-full bg-emerald-300/60"
                  />
                  <Play className="relative ml-0.5 h-2.5 w-2.5 fill-emerald-800 transition-colors duration-300 group-hover:fill-white group-hover:text-white" />
                </span>
                <span>{t.watchVideo}</span>
              </button>
            </div>
          </div>

          {/* ================= 2. TENGAH: MASKOT LUNA & DOODLE (4 KOLOM) ================= */}
          <div className="relative flex items-center justify-center lg:col-span-4 pt-4 lg:pt-0">
            {/* Doodle Text "Small steps create big changes ♡" */}
            <div
              className="fh-par pointer-events-none absolute left-0 top-0 z-20 sm:-top-2 sm:left-2 lg:-left-6 lg:-top-6"
              style={vars({ '--kx': '10px', '--ky': '6px' })}
            >
              <div className="fh-rv" style={vars({ '--d': '1000ms' })}>
                <div className="flex w-[8.5rem] -rotate-6 select-none flex-col items-center text-center font-handwriting font-bold leading-tight text-[#083827] sm:w-40 lg:w-44">
                  <span className="text-balance text-[13px] sm:text-sm lg:text-base">
                    {t.tagline}
                    <span
                      className={`ml-1 inline-block font-normal text-rose-400 ${
                        petting ? 'fh-beat' : ''
                      }`}
                    >
                      ♡
                    </span>
                  </span>
                  <svg
                    aria-hidden="true"
                    className="mt-1 h-auto w-7 self-end rotate-12 text-[#083827] sm:w-9 lg:w-11"
                    viewBox="0 0 50 45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      className="fh-draw"
                      style={vars({ '--d': '1500ms' })}
                      pathLength={1}
                      d="M5 5 Q 25 12 35 30"
                      strokeLinecap="round"
                    />
                    <path
                      className="fh-draw"
                      style={vars({ '--d': '2100ms' })}
                      pathLength={1}
                      d="M26 27 L36 33 L33 23"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Gambar Maskot 3D */}
            <div
              className="fh-par relative w-56 sm:w-64 lg:w-full max-w-[260px]"
              style={vars({ '--kx': '-12px', '--ky': '-8px', '--kr': '2.5deg' })}
            >
              <div
                data-tone={tone ?? 'none'}
                data-petting={petting}
                className="fh-stage relative"
              >
                {/* Halo: dasar + satu lapis per warna badge */}
                <div
                  aria-hidden
                  className="fh-halo fh-halo-base pointer-events-none absolute -inset-8 rounded-full sm:-inset-12"
                  style={{
                    background:
                      'radial-gradient(closest-side, rgba(255,255,255,.95), rgba(16,185,129,.16) 58%, transparent 74%)',
                  }}
                />
                {TONES.map((c, i) => (
                  <div
                    key={i}
                    aria-hidden
                    className={`fh-halo fh-halo-${i} pointer-events-none absolute -inset-8 rounded-full sm:-inset-12`}
                    style={{ background: `radial-gradient(closest-side, ${c}, transparent 72%)` }}
                  />
                ))}

                <div className="fh-rv" style={vars({ '--d': '250ms', '--fy': '30px' })}>
                  <div
                    ref={lunaRef}
                    onClick={petLuna}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setPetting(true)}
                    onPointerLeave={() => setPetting(false)}
                    className="relative cursor-pointer"
                  >
                    <div className="fh-float">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={lunaHeroImage}
                        alt={t.lunaAlt}
                        draggable={false}
                        decoding="async"
                        fetchPriority="high"
                        className="h-auto w-full object-contain drop-shadow-xl transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= 3. KANAN: FLOATING BADGE NAVIGASI (2 KOLOM) ================= */}
          {/* Desktop: kolom melayang di kanan. Mobile/tablet: baris chip yang bisa digeser. */}
          <ul
            className="-mx-4 flex list-none snap-x gap-2.5 overflow-x-auto px-4 pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:col-span-2 lg:mx-0 lg:flex-col lg:items-end lg:justify-center lg:gap-3 lg:overflow-visible lg:px-0 lg:py-0 lg:pr-2 select-none"
          >
            {NAV.map(({ key, Icon, box, tile, label }, i) => (
              <li
                key={key}
                className="fh-rv shrink-0 snap-start lg:w-full lg:max-w-[170px]"
                style={vars({ '--d': `${600 + i * 110}ms`, '--fx': '24px', '--fy': '0px' })}
              >
                <Link
                  href={`#${key}`}
                  onClick={(e) => goTo(e, `#${key}`)}
                  onPointerEnter={() => setTone(i)}
                  onPointerLeave={() => setTone(null)}
                  onFocus={() => setTone(i)}
                  onBlur={() => setTone(null)}
                  className={`group flex w-full items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border shadow-xs font-extrabold text-xs tracking-wider transition-all hover:translate-x-[-4px] hover:bg-white hover:shadow-md active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e7f7ef] ${box}`}
                >
                  <div
                    className={`p-1.5 rounded-xl transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:text-white group-focus-visible:text-white ${tile}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className={label}>{t[key]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Hati yang meledak saat Luna / heart doodle diklik */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {hearts.map((h) => (
          <span
            key={h.id}
            className={`fh-heart font-sans leading-none ${h.tone ? 'text-rose-500' : 'text-rose-400'}`}
            style={{
              fontSize: h.size,
              ...vars({
                '--x': `${h.x}px`,
                '--y': `${h.y}px`,
                '--dx': `${h.dx}px`,
                '--dy': `${h.dy}px`,
                '--r': `${h.rot}deg`,
              }),
            }}
          >
            ♥
          </span>
        ))}
      </div>

      {/* TRANSISI BOTTOM WAVE LENGKUNG KE BAGIAN KONTEN DI BAWAHNYA */}
      {/* Lapisan wave belakang (kedalaman) */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-none">
        <div className="fh-par -ml-[2%] w-[104%]" style={vars({ '--kx': '14px', '--ky': '0px' })}>
          <svg
            aria-hidden
            className="relative block h-10 w-full text-white/60 sm:h-14 lg:h-[4.75rem]"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,50 C200,0 400,100 620,40 C820,-10 1000,80 1200,20 L1200,120 L0,120 Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-none">
        <svg
          className="relative block h-8 w-full text-slate-50 sm:h-12 lg:h-16"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
