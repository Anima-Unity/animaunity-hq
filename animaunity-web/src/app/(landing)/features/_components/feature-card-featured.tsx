'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Shield,
  QrCode,
  ChevronLeft,
  Scan,
  Wifi,
  Signal,
  Battery,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

type Phase = 'scanning' | 'success';

const SCAN_MS = 2600; // durasi fase scanning
const SUCCESS_MS = 3600; // durasi fase terverifikasi sebelum loop ulang
const MICROCHIP = 'AL-9832-8812';
const PAWS = [
  { dx: -48, pd: 0, rot: -18 },
  { dx: -20, pd: 0.15, rot: 10 },
  { dx: 12, pd: 0.3, rot: -8 },
  { dx: 44, pd: 0.1, rot: 20 },
  { dx: -32, pd: 0.45, rot: 14 },
  { dx: 30, pd: 0.55, rot: -14 },
];

const cssVars = (v: Record<string, string | number>) =>
  v as unknown as React.CSSProperties;

const STYLES = `
/* ---------- Parallax: kartu & phone mengikuti pointer ---------- */
.fcf-stage{--px:0;--py:0}
.fcf-card{--r:-3deg;
  transform:perspective(900px) rotate(var(--r)) translate3d(calc(var(--px)*-10px),calc(var(--py)*-8px),0) rotateY(calc(var(--px)*8deg)) rotateX(calc(var(--py)*-6deg));
  transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .5s,border-color .5s;will-change:transform}
.fcf-card:hover{--r:0deg}
.fcf-phone{--r:6deg;cursor:pointer;
  transform:perspective(900px) rotate(var(--r)) translate3d(calc(var(--px)*12px),calc(var(--py)*10px),0) rotateY(calc(var(--px)*-9deg)) rotateX(calc(var(--py)*7deg));
  transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .5s;will-change:transform}
.fcf-phone:hover{--r:2deg}
.fcf-glare{pointer-events:none;opacity:0;transition:opacity .4s;
  background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);
  background-size:260% 100%;background-position:calc(50% + var(--px)*45%) 0}
.fcf-card:hover .fcf-glare,.fcf-phone:hover .fcf-glare{opacity:1}

/* ---------- Satu momen utama: kartu & phone "berkumpul" saat terlihat ---------- */
.fcf-root:not(.fcf-in) .fcf-card,
.fcf-root:not(.fcf-in) .fcf-phone,
.fcf-root:not(.fcf-in) .fcf-doodle{opacity:0}
@keyframes fcf-enter-l{from{opacity:0;translate:-44px 10px}}
@keyframes fcf-enter-r{from{opacity:0;translate:44px 10px}}
@keyframes fcf-fade{from{opacity:0}}
.fcf-in .fcf-card{animation:fcf-enter-l .9s cubic-bezier(.2,.8,.2,1) backwards}
.fcf-in .fcf-phone{animation:fcf-enter-r .9s .15s cubic-bezier(.2,.8,.2,1) backwards}
.fcf-in .fcf-doodle{animation:fcf-fade .6s .9s ease-out backwards}
.fcf-draw{stroke-dasharray:1;stroke-dashoffset:0}
.fcf-in .fcf-draw{animation:fcf-draw .8s 1.1s cubic-bezier(.6,0,.2,1) backwards}
@keyframes fcf-draw{from{stroke-dashoffset:1}}

/* ---------- Fase scanning ---------- */
@keyframes fcf-sweep{0%,100%{top:6%}50%{top:94%}}
@keyframes fcf-glow{0%,100%{opacity:.7}50%{opacity:1}}
.fcf-laser{animation:fcf-sweep 1.9s ease-in-out infinite,fcf-glow .9s ease-in-out infinite}
@keyframes fcf-progress{from{width:0}to{width:100%}}
.fcf-progress{animation:fcf-progress ${SCAN_MS}ms linear forwards}
@keyframes fcf-focus{from{transform:scale(.94);filter:blur(1.4px)}to{transform:scale(1.04);filter:blur(0)}}
.fcf-focus{animation:fcf-focus ${SCAN_MS}ms ease-out forwards}
@keyframes fcf-breathe{0%,100%{transform:scale(1)}50%{transform:scale(.93)}}
.fcf-breathe{animation:fcf-breathe 1.4s ease-in-out infinite}
@keyframes fcf-ring{0%{transform:scale(.4);opacity:0}25%{opacity:.6}100%{transform:scale(1.25);opacity:0}}
.fcf-ring{animation:fcf-ring 3.2s ease-out infinite;animation-delay:var(--fd,0s)}

/* ---------- Fase terverifikasi ---------- */
@keyframes fcf-lock{0%{transform:scale(1.14)}60%{transform:scale(.94)}100%{transform:scale(1)}}
.fcf-lock{animation:fcf-lock .55s cubic-bezier(.2,.9,.3,1.2) both}
@keyframes fcf-flash{0%{opacity:.85}100%{opacity:0}}
.fcf-flash{animation:fcf-flash .8s ease-out forwards}
@keyframes fcf-pop{0%{transform:scale(0);opacity:0}60%{transform:scale(1.2);opacity:1}100%{transform:scale(1);opacity:1}}
.fcf-pop{animation:fcf-pop .5s cubic-bezier(.2,.9,.3,1.2) both}
@keyframes fcf-paw{0%{transform:translate3d(0,0,0) scale(.4) rotate(0);opacity:0}15%{opacity:1}100%{transform:translate3d(var(--dx,0px),-120px,0) scale(1) rotate(var(--rot,12deg));opacity:0}}
.fcf-paw{animation:fcf-paw 1.8s ease-out both;animation-delay:var(--pd,0s)}

@media (prefers-reduced-motion:reduce){
  .fcf-root *,.fcf-root *::before,.fcf-root *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;animation-delay:0s!important;transition-duration:.001ms!important}
  .fcf-root:not(.fcf-in) .fcf-card,.fcf-root:not(.fcf-in) .fcf-phone,.fcf-root:not(.fcf-in) .fcf-doodle{opacity:1}
  .fcf-ring,.fcf-paw{display:none}
}
`;

export function FeatureCardFeatured() {
  const { dictionary } = useLocale();
  const t = dictionary.featureCardFeatured;

  const lunaDogImage =
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=300&auto=format&fit=crop';

  // URL Gambar QR Tag fisik
  const qrTagCollarImage =
    'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/4987030b-9dd0-4bdc-be10-b4050c7ef88c.png';

  // ---------------- State & refs ----------------
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [revealed, setRevealed] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [phase, setPhase] = useState<Phase>('scanning');
  const [runKey, setRunKey] = useState(0);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [copied, setCopied] = useState(false);

  const featureCount = t.features.length;
  const success = phase === 'success';

  // Terlihat di viewport → entrance + autoplay demo hanya saat terlihat
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setRevealed(true);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Timeline demo: scanning → terverifikasi → ulang
  useEffect(() => {
    if (!inView) return;
    if (phase === 'scanning') {
      const id = setTimeout(() => setPhase('success'), SCAN_MS);
      return () => clearTimeout(id);
    }
    if (reduced) return;
    const id = setTimeout(() => {
      setPhase('scanning');
      setRunKey((k) => k + 1);
    }, SUCCESS_MS);
    return () => clearTimeout(id);
  }, [phase, runKey, inView, reduced]);

  // Checklist menyala berurutan selama scanning
  useEffect(() => {
    if (phase !== 'scanning' || !inView || reduced || featureCount === 0) {
      const frame = requestAnimationFrame(() => setActiveIdx(-1));
      return () => cancelAnimationFrame(frame);
    }
    const frame = requestAnimationFrame(() => setActiveIdx(0));
    const id = setInterval(
      () => setActiveIdx((i) => Math.min(i + 1, featureCount - 1)),
      SCAN_MS / featureCount,
    );
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(id);
    };
  }, [phase, runKey, inView, reduced, featureCount]);

  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(copyTimer.current);
    },
    [],
  );

  // ---------------- Handlers ----------------
  // Tap / klik: lompat ke terverifikasi, atau scan ulang
  const handleScan = useCallback(() => {
    setRunKey((k) => k + 1);
    setPhase((p) => (p === 'scanning' ? 'success' : 'scanning'));
  }, []);

  const handlePhoneKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleScan();
    }
  };

  // Pointer → CSS variables (tanpa re-render)
  const handleMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const root = rootRef.current;
      const stage = stageRef.current;
      if (!root) return;
      const r = root.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      root.style.setProperty('--mx', `${x}px`);
      root.style.setProperty('--my', `${y}px`);
      const clamp = (n: number) => Math.max(-1, Math.min(1, n));
      stage?.style.setProperty('--px', clamp((x / r.width - 0.5) * 2).toFixed(3));
      stage?.style.setProperty('--py', clamp((y / r.height - 0.5) * 2).toFixed(3));
    });
  }, []);

  const handleLeave = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    stageRef.current?.style.setProperty('--px', '0');
    stageRef.current?.style.setProperty('--py', '0');
  }, []);

  const copyMicrochip = async () => {
    try {
      await navigator.clipboard.writeText(MICROCHIP);
    } catch {
      /* clipboard tidak tersedia */
    }
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1600);
  };

  const cornerBase = success
    ? 'w-3.5 h-3.5 border-emerald-400'
    : 'w-3 h-3 border-emerald-500';

  return (
    <div
      ref={rootRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`fcf-root group/fcf relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#eaf7f1] via-[#f3faf6] to-white p-6 sm:p-8 lg:p-10 border border-emerald-900/10 shadow-xs select-none ${
        revealed ? 'fcf-in' : ''
      }`}
    >
      <style>{STYLES}</style>

      {/* GLOW DEKORATIF BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/40 via-transparent to-transparent" />

      {/* Spotlight mengikuti kursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/fcf:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx,70%) var(--my,20%), rgba(16,185,129,0.12), transparent 60%)',
        }}
      />

      {/* Status untuk screen reader */}
      <span className="sr-only" aria-live="polite">
        {success ? t.verified : t.scanning}
      </span>

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* ================= 1. KIRI: TEKS & CHECKLIST (6 KOLOM) ================= */}
        <div className="space-y-5 lg:col-span-6">
          {/* Badge Identity */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100/70 px-3 py-1 text-[11px] font-extrabold text-emerald-900">
            <Shield className="h-3.5 w-3.5 text-emerald-700" />
            <span className="uppercase tracking-wider">{t.badge}</span>
          </div>

          {/* Title */}
          <h2 className="font-handwriting text-3xl sm:text-4xl lg:text-[40px] font-black leading-tight text-[#0d3827] tracking-tight">
            {t.title}
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm font-medium leading-relaxed text-neutral-600 max-w-md">
            {t.description}
          </p>

          {/* Checklist Points — menyala berurutan mengikuti proses scan */}
          <ul className="space-y-1 pt-1 text-xs sm:text-sm font-semibold text-neutral-700">
            {t.features.map((item, index) => {
              const lit = activeIdx === index;
              return (
                <li key={index}>
                  <div
                    className={`group/item -mx-2.5 flex items-center gap-2.5 rounded-xl border px-2.5 py-1.5 transition-all duration-300 hover:translate-x-1 hover:border-emerald-100 hover:bg-white/70 ${
                      lit
                        ? 'translate-x-1 border-emerald-200 bg-white/80 shadow-sm shadow-emerald-900/5'
                        : 'border-transparent'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 transition-all duration-300 group-hover/item:scale-110 ${
                        lit ? 'scale-125 text-emerald-500' : 'text-emerald-600'
                      }`}
                    />
                    <span>{item}</span>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Button CTA */}
          <div className="pt-2">
            <Link
              href="/features/identity"
              className="group/cta inline-flex items-center gap-2 rounded-2xl bg-[#083827] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-950/20 transition-all hover:bg-[#05291c] hover:shadow-lg hover:shadow-emerald-950/30 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <span>{t.cta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* ================= 2. KANAN: MOCKUP KARTU & PHONE SCANNER (6 KOLOM) ================= */}
        <div className="relative flex items-center justify-center lg:col-span-6 pt-12 lg:pt-10">
          <div
            ref={stageRef}
            className="fcf-stage relative w-full max-w-[360px] sm:max-w-[420px] flex items-center justify-between"
          >
            {/* Gelombang radar — hanya aktif saat scanning */}
            {!success && (
              <div
                key={`rings-${runKey}`}
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-0"
              >
                {[0, 1.05, 2.1].map((d) => (
                  <span
                    key={d}
                    className="fcf-ring absolute inset-0 m-auto h-[300px] w-[300px] rounded-full border border-emerald-300/50 sm:h-[360px] sm:w-[360px]"
                    style={cssVars({ '--fd': `${d}s` })}
                  />
                ))}
              </div>
            )}

            {/* Jejak 🐾 saat berhasil terverifikasi */}
            {success && (
              <div
                key={`paws-${runKey}`}
                aria-hidden
                className="pointer-events-none absolute bottom-10 left-1/2 z-30 h-0 w-0"
              >
                {PAWS.map((p, i) => (
                  <span
                    key={i}
                    className="fcf-paw absolute text-sm"
                    style={cssVars({
                      '--dx': `${p.dx}px`,
                      '--pd': `${p.pd}s`,
                      '--rot': `${p.rot}deg`,
                    })}
                  >
                    🐾
                  </span>
                ))}
              </div>
            )}

            {/* --- KARTU DIGITAL PET ID --- */}
            <div
              className={`fcf-card relative w-[180px] sm:w-[220px] rounded-3xl bg-white p-3.5 sm:p-4 shadow-xl border z-10 shrink-0 ${
                success
                  ? 'border-emerald-300 ring-2 ring-emerald-300/50 shadow-emerald-500/20'
                  : 'border-emerald-100'
              }`}
            >
              <div className="fcf-glare absolute inset-0 rounded-3xl" />

              {/* Header Card */}
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-2.5">
                <div className="flex items-center gap-1 text-[10px] font-bold text-neutral-800">
                  <span className="text-rose-500">🐾</span>
                  <span>{t.cardTitle}</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold border border-emerald-200 ${
                    success ? 'fcf-pop' : ''
                  }`}
                >
                  <span className="relative flex h-1.5 w-1.5">
                    {success && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400" />
                    )}
                    <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                  </span>
                  {t.verified}
                </span>
              </div>

              {/* Profile Section */}
              <div className="flex items-center gap-2.5 mb-2.5">
                <img
                  src={lunaDogImage}
                  alt={t.dogAlt}
                  className="h-11 w-11 rounded-2xl object-cover border-2 border-emerald-100 transition-transform duration-500 hover:scale-110 hover:-rotate-3"
                />
                <div>
                  <h4 className="font-extrabold text-neutral-900 text-xs sm:text-sm flex items-center gap-1">
                    Luna <span className="text-emerald-700 text-xs">🐾</span>
                  </h4>
                  <p className="text-[9px] text-neutral-400 font-medium">Domestic Short Hair</p>
                </div>
              </div>

              {/* Info Detail Grid */}
              <div className="grid grid-cols-2 gap-1.5 bg-neutral-50 p-2 rounded-2xl mb-2.5 text-[9px]">
                <div>
                  <span className="text-neutral-400 block text-[8px]">{t.gender}</span>
                  <span className="font-bold text-rose-500">{t.genderValue}</span>
                </div>
                <div>
                  <span className="text-neutral-400 block text-[8px]">{t.status}</span>
                  <span className="font-bold text-rose-500">{t.statusValue}</span>
                </div>
                <div className="col-span-2 pt-1 border-t border-neutral-200/60 flex justify-between items-center">
                  <span className="text-neutral-400 text-[8px]">{t.microchip}</span>
                  {/* Nomor microchip — tap untuk menyalin */}
                  <button
                    type="button"
                    onClick={copyMicrochip}
                    aria-label={`${t.microchip} ${MICROCHIP}`}
                    className="group/chip -mr-1 inline-flex items-center gap-1 rounded-md px-1 py-0.5 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-emerald-500"
                  >
                    <span className="font-mono font-bold text-neutral-800 text-[9px]">{MICROCHIP}</span>
                    {copied ? (
                      <Check className="fcf-pop h-2.5 w-2.5 text-emerald-600" strokeWidth={3} />
                    ) : (
                      <Copy className="h-2.5 w-2.5 text-neutral-400 transition-colors group-hover/chip:text-emerald-600" />
                    )}
                  </button>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex items-center justify-between bg-rose-50/60 p-2 rounded-xl border border-rose-100 transition-colors hover:bg-rose-50">
                <div className="text-[8px]">
                  <span className="block font-bold text-rose-900 uppercase tracking-wider text-[7px]">{t.ecosystem}</span>
                  <span className="text-neutral-500 font-medium">{t.scanToView}</span>
                </div>
                <button
                  type="button"
                  onClick={handleScan}
                  aria-label={t.scanToView}
                  className="relative p-1 bg-white rounded-md border border-rose-200 transition-transform hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-rose-400"
                >
                  {success && (
                    <span className="absolute inset-0 animate-ping rounded-md bg-rose-400/40" />
                  )}
                  <QrCode className="relative h-4 w-4 text-rose-600" />
                </button>
              </div>
            </div>

            {/* --- MOCKUP IPHONE SCANNER + DOODLE --- */}
            <div className="relative -ml-6 sm:-ml-8 shrink-0 z-20">
              {/* Doodle "Scan to connect a life ♡" */}
              <div className="fcf-doodle absolute -top-12 -left-6 sm:-left-8 z-30 font-handwriting text-xs sm:text-sm font-extrabold text-[#083827] leading-tight flex items-center gap-1 pointer-events-none">
                <div className="text-right whitespace-nowrap">
                  <span>{t.doodleLine1}</span> <br />
                  <span>{t.doodleLine2} <span className="text-rose-500 font-normal">♡</span></span>
                </div>

                <svg
                  className="h-8 w-10 text-[#083827] shrink-0"
                  viewBox="0 0 50 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path className="fcf-draw" pathLength={1} d="M 4 8 Q 38 6 34 32" />
                  <path className="fcf-draw" pathLength={1} d="M 26 25 L 34 32 L 38 22" />
                </svg>
              </div>

              {/* iPhone Modern Frame (Titanium Style Frame + Ultra-Thin Bezel) — tap untuk scan */}
              <div
                role="button"
                tabIndex={0}
                aria-label={t.scanQrTitle}
                onClick={handleScan}
                onKeyDown={handlePhoneKey}
                className={`fcf-phone relative w-[152px] sm:w-[178px] rounded-[36px] bg-[#0d2a1f] p-[5px] shadow-2xl ring-1 border border-emerald-700/40 outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  success ? 'ring-emerald-400/60 shadow-emerald-500/30' : 'ring-emerald-500/20'
                }`}
              >
                {/* Metallic Frame Highlight */}
                <div className="absolute inset-0 rounded-[36px] border border-white/10 pointer-events-none"></div>

                {/* iPhone Screen Container */}
                <div className="relative rounded-[31px] bg-white overflow-hidden text-neutral-900 p-2 flex flex-col justify-between aspect-[9/19.5]">
                  <div className="fcf-glare absolute inset-0 z-50" />

                  {/* DYNAMIC ISLAND (Official iPhone Pill Cutout) */}
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-40 h-[11px] w-[42px] bg-black rounded-full flex items-center justify-between px-1.5 shadow-xs">
                    {/* Camera Lens — menyala saat scanning */}
                    <div
                      className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                        success ? 'bg-[#111122]' : 'bg-emerald-400 shadow-[0_0_6px_#34d399]'
                      }`}
                    ></div>
                    {/* Sensor / Lens Indicator */}
                    <div className="h-1 w-1 rounded-full bg-blue-900/60"></div>
                  </div>

                  {/* 1. Status Bar Atas (Layout Mengapit Dynamic Island) */}
                  <div className="flex items-center justify-between text-[8px] font-bold text-neutral-800 px-2 pt-1 z-30">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <Signal className="h-2 w-2" />
                      <Wifi className="h-2 w-2" />
                      <Battery className="h-2.5 w-2.5" />
                    </div>
                  </div>

                  {/* 2. Top Navigation Bar */}
                  <div className="text-center space-y-0.5 mt-3 mb-1">
                    <div className="relative flex items-center justify-center">
                      <div className="absolute left-0 p-0.5 rounded-full bg-neutral-100 text-neutral-700">
                        <ChevronLeft className="h-2.5 w-2.5" />
                      </div>
                      <span className="font-extrabold text-[10px] text-neutral-900">{t.scanQrTitle}</span>
                    </div>
                    <p className="text-[7px] text-neutral-400 font-medium leading-tight">
                      {t.scanQrHintLine1} <br /> {t.scanQrHintLine2}
                    </p>
                  </div>

                  {/* 3. Viewfinder Area (Kamera Viewfinder) */}
                  <div
                    className={`relative rounded-2xl overflow-hidden my-1 border bg-[#f0f9f5] flex items-center justify-center aspect-square p-2 transition-colors duration-500 ${
                      success ? 'border-emerald-300' : 'border-emerald-100'
                    }`}
                  >
                    {/* Real Image Feed — fokus menajam saat scanning */}
                    <img
                      src={qrTagCollarImage}
                      alt={t.qrAlt}
                      className={`h-full w-full object-contain ${
                        success ? 'scale-[1.04]' : 'fcf-focus'
                      }`}
                    />

                    {/* Reticle Pemindai Hijau */}
                    <div
                      key={`${phase}-${runKey}`}
                      className={`absolute inset-1.5 pointer-events-none ${
                        success ? 'fcf-lock' : 'fcf-breathe'
                      }`}
                    >
                      <div className={`absolute top-0 left-0 border-t-2 border-l-2 rounded-tl-xs ${cornerBase}`}></div>
                      <div className={`absolute top-0 right-0 border-t-2 border-r-2 rounded-tr-xs ${cornerBase}`}></div>
                      <div className={`absolute bottom-0 left-0 border-b-2 border-l-2 rounded-bl-xs ${cornerBase}`}></div>
                      <div className={`absolute bottom-0 right-0 border-b-2 border-r-2 rounded-br-xs ${cornerBase}`}></div>

                      {/* Laser Scan Line */}
                      {!success && (
                        <div className="fcf-laser absolute inset-x-0 h-0.5 bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
                      )}
                    </div>

                    {/* Flash + lencana berhasil */}
                    {success && (
                      <>
                        <div
                          key={`flash-${runKey}`}
                          className="fcf-flash pointer-events-none absolute inset-0 bg-emerald-300/50"
                        />
                        <div
                          key={`badge-${runKey}`}
                          className="fcf-pop absolute bottom-1.5 right-1.5 grid h-5 w-5 place-items-center rounded-full bg-emerald-500 text-white shadow-md shadow-emerald-700/40"
                        >
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </div>
                      </>
                    )}
                  </div>

                  {/* 4. Bottom Card Status */}
                  <div
                    className={`relative overflow-hidden rounded-xl p-1.5 border flex items-center gap-1.5 mt-auto transition-colors duration-500 ${
                      success
                        ? 'bg-emerald-50 border-emerald-200'
                        : 'bg-neutral-50 border-neutral-100'
                    }`}
                  >
                    <div
                      className={`p-1 rounded-lg shrink-0 transition-colors duration-500 ${
                        success ? 'bg-emerald-500 text-white' : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {success ? (
                        <Check className="h-3 w-3" strokeWidth={3} />
                      ) : (
                        <Scan className="h-3 w-3" />
                      )}
                    </div>
                    <div className="text-left leading-none">
                      <span className="block font-bold text-[9px] text-neutral-900">
                        {success ? t.verified : t.scanning}
                      </span>
                      <span className="text-[7px] text-neutral-400">
                        {success ? `Luna · ${MICROCHIP}` : t.scanningHint}
                      </span>
                    </div>
                    <span
                      key={`bar-${runKey}-${phase}`}
                      className={`absolute bottom-0 left-0 h-0.5 bg-emerald-500 ${
                        success ? 'w-full' : 'fcf-progress'
                      }`}
                    />
                  </div>

                  {/* iOS Home Indicator Bar */}
                  <div className="mx-auto mt-1 h-0.5 w-10 bg-neutral-300 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
