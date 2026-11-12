'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  PawPrint,
  UsersRound,
  HeartPulse,
  CalendarDays,
  ShieldPlus,
  Stethoscope,
  Activity,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

/**
 * ImpactDashboard — redesign interaktif.
 * - Konten, key i18n, design token (brand-dark, neutral-*, font-handwriting/serif, palet emerald) tidak berubah.
 * - Tanpa dependency baru: hanya React + lucide-react.
 * - Satu momen entrance berurutan saat section masuk viewport; selebihnya motion hanya
 *   sebagai respons aksi pengguna (scrub chart, hover/pin donut, hover kartu, klik maskot).
 * - Menghormati prefers-reduced-motion.
 */

// URL Aset Gambar Maskot Penyu Impact Dashboard
export const DASHBOARD_TURTLE_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/aa16463d-f628-45f7-8efe-f5e20a32e8cc.png';

type ImpactCopy = ReturnType<typeof useLocale>['dictionary']['impactDashboard'];

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const communityData = [
  { key: 'shelters', value: '45%', color: 'bg-emerald-400', hex: '#34d399' },
  { key: 'veterinarians', value: '20%', color: 'bg-sky-400', hex: '#38bdf8' },
  { key: 'communities', value: '18%', color: 'bg-indigo-300', hex: '#a5b4fc' },
  { key: 'donors', value: '10%', color: 'bg-amber-300', hex: '#fcd34d' },
  { key: 'others', value: '7%', color: 'bg-pink-300', hex: '#f472b6' },
] as const;

type CommunityKey = (typeof communityData)[number]['key'];

const healthRows = [
  { key: 'vaccinations', count: '8,920', growth: '44%', icon: ShieldPlus },
  { key: 'checkups', count: '3,210', growth: '28%', icon: Stethoscope },
  { key: 'treatments', count: '1,300', growth: '21%', icon: Activity },
] as const;

const campaignBoxes = [
  { key: 'adoptionDrives', value: '345' },
  { key: 'educationPrograms', value: '210' },
  { key: 'communityEvents', value: '295' },
] as const;

const PEAK_MONTH_INDEX = 9; // Oktober

/**
 * Deret adopsi bulanan (Jan–Des). Nilai diturunkan dari bentuk kurva desain awal
 * dan Okt = 428 sesuai callout asli. Ganti dengan data API saat tersedia.
 */
const ADOPTION_SERIES = [109, 164, 218, 196, 273, 314, 286, 245, 327, 428, 382, 477] as const;
const ADOPTION_AXIS = [600, 400, 200, 0] as const;
const AXIS_MAX = 600;
const LAST = ADOPTION_SERIES.length - 1;

/* ------------------------------------------------------------------ */
/* GEOMETRI CHART (dihitung sekali)                                    */
/* ------------------------------------------------------------------ */

const xPct = (i: number) => (i / LAST) * 100;
const yPct = (v: number) => (1 - v / AXIS_MAX) * 100;
const f2 = (n: number) => Number(n.toFixed(2));

const ADOPTION_POINTS = ADOPTION_SERIES.map((v, i) => ({ x: xPct(i), y: yPct(v) }));

// Kurva halus (bump-X): tidak pernah overshoot di antara dua titik data.
const ADOPTION_LINE = ADOPTION_POINTS.map((p, i, arr) => {
  if (i === 0) return `M${f2(p.x)} ${f2(p.y)}`;
  const prev = arr[i - 1];
  const mx = f2((prev.x + p.x) / 2);
  return `C${mx} ${f2(prev.y)} ${mx} ${f2(p.y)} ${f2(p.x)} ${f2(p.y)}`;
}).join(' ');

const ADOPTION_AREA = `${ADOPTION_LINE} L100 100 L0 100 Z`;

const DONUT_R = 60;
const DONUT_C = 2 * Math.PI * DONUT_R;
const DONUT_GAP = 3;

const DONUT_SEGMENTS = (() => {
  let offset = 0;
  return communityData.map((item) => {
    const pct = parseFloat(item.value);
    const len = (pct / 100) * DONUT_C;
    const seg = { ...item, pct, len, offset };
    offset += len;
    return seg;
  });
})();

const CAMPAIGN_TONES = ['bg-emerald-400', 'bg-sky-400', 'bg-amber-300'] as const;

/* ------------------------------------------------------------------ */
/* UTIL                                                                */
/* ------------------------------------------------------------------ */

const toNumber = (s: string) => Number(s.replace(/[^\d.]/g, ''));
const rise = (on: boolean) => (on ? 'impact-rise' : 'opacity-0');
const stagger = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

const PILL =
  'inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-600 ring-1 ring-inset ring-emerald-100';

function useInView<T extends Element>(threshold = 0.15) {
  const ref = React.useRef<T | null>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const frame = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

function CountUp({
  value,
  active,
  prefix = '',
  suffix = '',
  duration = 1500,
  wait = 0,
  className,
}: {
  value: number;
  active: boolean;
  prefix?: string;
  suffix?: string;
  duration?: number;
  wait?: number;
  className?: string;
}) {
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(frame);
    }
    let raf = 0;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        setDisplay(Math.round(value * (1 - Math.pow(1 - p, 4)))); // easeOutQuart
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, wait);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [active, value, duration, wait]);

  const final = `${prefix}${value.toLocaleString('en-US')}${suffix}`;

  return (
    <span className={className}>
      <span className="sr-only">{final}</span>
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        {display.toLocaleString('en-US')}
        {suffix}
      </span>
    </span>
  );
}

const IMPACT_CSS = `
@keyframes impact-rise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes impact-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes impact-shadow{0%,100%{transform:scaleX(1);opacity:.55}50%{transform:scaleX(.82);opacity:.3}}
@keyframes impact-pop{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}
@keyframes impact-heart{0%{opacity:0;transform:translate(0,0) scale(.4) rotate(0deg)}15%{opacity:1}100%{opacity:0;transform:translate(var(--hx,0px),-150px) scale(1.15) rotate(var(--hr,0deg))}}
.impact-rise{animation:impact-rise .8s cubic-bezier(.22,1,.36,1) var(--d,0ms) backwards}
.impact-float{animation:impact-float 5s ease-in-out infinite}
.impact-shadow{animation:impact-shadow 5s ease-in-out infinite}
.impact-pop{animation:impact-pop .22s ease-out both}
.impact-heart{animation:impact-heart 1.5s ease-out var(--d,0ms) forwards}
@media (prefers-reduced-motion:reduce){
  .impact-rise,.impact-float,.impact-shadow,.impact-pop,.impact-heart{animation:none!important}
  .impact-clip{transition:none!important}
}
`;

/* ------------------------------------------------------------------ */
/* KARTU DASAR                                                         */
/* ------------------------------------------------------------------ */

function DashCard({
  children,
  delay = 0,
  className = '',
}: {
  children: (inView: boolean) => React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={stagger(delay)}
      className={`group relative rounded-[28px] border border-slate-100 bg-white p-5 sm:p-6 shadow-[0_12px_40px_rgba(15,23,42,0.04)] transition-[box-shadow,border-color] hover:border-emerald-200/70 hover:shadow-md ${rise(inView)} ${className}`}
    >
      {children(inView)}
    </div>
  );
}

function IconTile({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-100/70 text-emerald-700 transition-colors duration-300 group-hover:bg-emerald-100">
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MASKOT (tilt mengikuti pointer, klik = hujan hati)                  */
/* ------------------------------------------------------------------ */

type Burst = { id: number; hx: number; hr: number; d: number; glyph: string; tone: string };

function Mascot({ alt }: { alt: string }) {
  const tiltRef = React.useRef<HTMLDivElement>(null);
  const idRef = React.useRef(0);
  const [hearts, setHearts] = React.useState<Burst[]>([]);

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse' || !tiltRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tiltRef.current.style.setProperty('--ry', `${(px * 14).toFixed(2)}deg`);
    tiltRef.current.style.setProperty('--rx', `${(-py * 14).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    tiltRef.current?.style.setProperty('--ry', '0deg');
    tiltRef.current?.style.setProperty('--rx', '0deg');
  };

  const burst = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const batch: Burst[] = Array.from({ length: 7 }, (_, i) => ({
      id: ++idRef.current,
      hx: Math.round((Math.random() - 0.5) * 140),
      hr: Math.round((Math.random() - 0.5) * 50),
      d: i * 70,
      glyph: i % 2 ? '♡' : '♥',
      tone: i % 3 === 0 ? 'text-emerald-400' : 'text-rose-400',
    }));
    setHearts((h) => [...h, ...batch]);
  };

  const removeHeart = (id: number) => setHearts((h) => h.filter((x) => x.id !== id));

  return (
    <div className="relative isolate mx-auto w-full max-w-[260px] lg:mx-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-1/4 -z-10 h-2/3 rounded-full bg-emerald-300/25 blur-3xl"
      />

      <div className="impact-float">
        <button
          type="button"
          onPointerMove={onMove}
          onPointerLeave={resetTilt}
          onClick={burst}
          className="relative block w-full cursor-pointer rounded-3xl outline-none transition-transform focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 active:scale-[0.97]"
          style={{ perspective: 700 }}
        >
          <div
            ref={tiltRef}
            className="transition-transform duration-200 ease-out"
            style={{ transform: 'rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))' }}
          >
            <img
              src={DASHBOARD_TURTLE_IMAGE}
              alt={alt}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
            />
          </div>
        </button>
      </div>

      <div
        aria-hidden="true"
        className="impact-shadow pointer-events-none absolute -bottom-1 left-[16%] h-3 w-2/3 rounded-full bg-emerald-950/15 blur-md"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
        {hearts.map((h) => (
          <span
            key={h.id}
            onAnimationEnd={() => removeHeart(h.id)}
            className={`impact-heart absolute left-1/2 top-1/3 select-none text-xl ${h.tone}`}
            style={
              {
                '--hx': `${h.hx}px`,
                '--hr': `${h.hr}deg`,
                '--d': `${h.d}ms`,
              } as React.CSSProperties
            }
          >
            {h.glyph}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CARD 1 — ADOPSI: chart yang bisa di-scrub (mouse, sentuh, keyboard) */
/* ------------------------------------------------------------------ */

function AdoptionChart({
  months,
  inView,
  label,
}: {
  months: readonly string[];
  inView: boolean;
  label: string;
}) {
  const gradId = `adoptionGradient-${React.useId().replace(/:/g, '')}`;
  const plotRef = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(PEAK_MONTH_INDEX);
  const [hovering, setHovering] = React.useState(false);

  const pick = (clientX: number) => {
    const el = plotRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ratio = (clientX - r.left) / r.width;
    setActive(Math.min(LAST, Math.max(0, Math.round(ratio * LAST))));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    let next = active;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = active - 1;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = active + 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = LAST;
    else return;
    e.preventDefault();
    setActive(Math.min(LAST, Math.max(0, next)));
  };

  const value = ADOPTION_SERIES[active];
  const settle = 'opacity 400ms ease 1100ms';

  return (
    <div className="relative mt-6 h-44 w-full select-none">
      <div ref={plotRef} className="absolute bottom-6 left-7 right-4 top-6">
        {/* grid + label sumbu Y */}
        {ADOPTION_AXIS.map((val) => (
          <div
            key={val}
            className="pointer-events-none absolute -left-7 -right-4 border-t border-dashed border-slate-100"
            style={{ top: `${yPct(val)}%` }}
          >
            <span className="absolute -top-2 left-0 w-5 text-[8px] font-semibold text-slate-300">{val}</span>
          </div>
        ))}

        {/* kolom sorot bulan aktif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 -top-3 w-8 -translate-x-1/2 rounded-full bg-gradient-to-b from-emerald-100/70 via-emerald-50/40 to-transparent transition-[left,opacity] duration-200 ease-out"
          style={{ left: `${xPct(active)}%`, opacity: inView ? (hovering ? 1 : 0.6) : 0 }}
        />

        {/* area + garis (terungkap dari kiri ke kanan) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="impact-clip pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          style={{
            clipPath: inView
              ? 'inset(-12px -12px -12px -12px)'
              : 'inset(-12px calc(100% + 12px) -12px -12px)',
            transition: 'clip-path 1.6s cubic-bezier(.22,1,.36,1) .15s',
          }}
        >
          <defs>
            <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={ADOPTION_AREA} fill={`url(#${gradId})`} />
          <path
            d={ADOPTION_LINE}
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* titik data muncul saat scrub */}
        {ADOPTION_SERIES.map((v, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`pointer-events-none absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500 transition-opacity duration-200 ${
              hovering ? 'opacity-60' : 'opacity-0'
            }`}
            style={{ left: `${xPct(i)}%`, top: `${yPct(v)}%` }}
          />
        ))}

        {/* marker puncak (pulse) & titik akhir — dipertahankan dari desain awal */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${xPct(PEAK_MONTH_INDEX)}%`,
            top: `${yPct(ADOPTION_SERIES[PEAK_MONTH_INDEX])}%`,
            opacity: inView ? 1 : 0,
            transition: settle,
          }}
        >
          <span className="absolute inset-0 -m-1.5 animate-ping rounded-full bg-emerald-400/30" />
          <span className="block h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500 ring-2 ring-white" />
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500 ring-2 ring-white"
          style={{
            left: `${xPct(LAST)}%`,
            top: `${yPct(ADOPTION_SERIES[LAST])}%`,
            opacity: inView ? 1 : 0,
            transition: settle,
          }}
        />

        {/* titik aktif */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-emerald-500 shadow-[0_2px_10px_rgba(16,185,129,0.55)] transition-[left,top,opacity] duration-200 ease-out"
          style={{
            left: `${xPct(active)}%`,
            top: `${yPct(value)}%`,
            opacity: inView ? 1 : 0,
          }}
        />

        {/* tooltip — format sama dengan desain awal: "{bulan} {nilai}" */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center transition-[left,top,opacity] duration-200 ease-out"
          style={{
            left: `${xPct(active)}%`,
            top: `calc(${yPct(value)}% - 12px)`,
            opacity: inView ? 1 : 0,
          }}
        >
          <div className="rounded-md bg-emerald-950 px-2 py-0.5 text-[9px] font-black tabular-nums text-white shadow-xs">
            {months[active]} {value}
          </div>
          <div className="-mt-1 h-1.5 w-1.5 rotate-45 bg-emerald-950" />
        </div>

        {/* label bulan */}
        {ADOPTION_SERIES.map((_, i) => (
          <span
            key={i}
            className={`absolute top-full mt-2 -translate-x-1/2 text-[9px] transition-colors duration-200 ${
              i === active ? 'font-bold text-emerald-700' : 'font-medium text-slate-400'
            }`}
            style={{ left: `${xPct(i)}%` }}
          >
            {months[i]}
          </span>
        ))}
      </div>

      {/* lapisan interaksi (pointer + keyboard) */}
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={LAST}
        aria-valuenow={active}
        aria-valuetext={`${months[active]} ${value}`}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setHovering(true);
        }}
        onPointerMove={(e) => {
          setHovering(true);
          pick(e.clientX);
        }}
        onPointerDown={(e) => {
          setHovering(true);
          pick(e.clientX);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') {
            setHovering(false);
            setActive(PEAK_MONTH_INDEX);
          }
        }}
        onFocus={() => setHovering(true)}
        onBlur={() => {
          setHovering(false);
          setActive(PEAK_MONTH_INDEX);
        }}
        onKeyDown={onKeyDown}
        className="absolute inset-0 z-20 cursor-crosshair touch-pan-y rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CARD 2 — KOMUNITAS: donut + legenda saling terhubung                */
/* ------------------------------------------------------------------ */

function CommunityBody({ t, inView }: { t: ImpactCopy; inView: boolean }) {
  const [hovered, setHovered] = React.useState<CommunityKey | null>(null);
  const [pinned, setPinned] = React.useState<CommunityKey | null>(null);
  const activeKey = hovered ?? pinned;
  const activeSeg = DONUT_SEGMENTS.find((s) => s.key === activeKey);
  const togglePin = (key: CommunityKey) => setPinned((p) => (p === key ? null : key));

  return (
    <>
      <div className="flex items-center gap-3">
        <IconTile>
          <UsersRound className="h-5 w-5 stroke-[2.2]" />
        </IconTile>
        <div>
          <h3 className="text-sm font-bold text-slate-900">{t.community.title}</h3>
          <p className="text-[11px] text-slate-400 font-medium">{t.community.subtitle}</p>
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <CountUp value={1200} suffix="+" active={inView} className="text-3xl font-black text-slate-900" />
        <CountUp value={52} prefix="↑ +" suffix="%" active={inView} wait={150} className={PILL} />
      </div>

      <div className="mt-4 flex flex-col sm:flex-row items-center justify-around gap-4">
        <div className="relative grid h-36 w-36 place-items-center rounded-full shadow-xs">
          <svg
            aria-hidden="true"
            viewBox="0 0 144 144"
            className="absolute inset-0 h-full w-full -rotate-90 overflow-visible"
          >
            <circle cx="72" cy="72" r={DONUT_R} fill="none" stroke="#f1f5f9" strokeWidth="24" />
            {DONUT_SEGMENTS.map((seg, i) => {
              const isActive = activeKey === seg.key;
              const dimmed = activeKey !== null && !isActive;
              const visible = Math.max(seg.len - DONUT_GAP, 0);
              return (
                <circle
                  key={seg.key}
                  cx="72"
                  cy="72"
                  r={DONUT_R}
                  fill="none"
                  stroke={seg.hex}
                  strokeWidth={isActive ? 28 : 24}
                  strokeDasharray={inView ? `${visible} ${DONUT_C - visible}` : `0 ${DONUT_C}`}
                  strokeDashoffset={-(seg.offset + DONUT_GAP / 2)}
                  className="cursor-pointer"
                  style={{
                    opacity: dimmed ? 0.3 : 1,
                    transition: `stroke-dasharray 900ms cubic-bezier(.22,1,.36,1) ${i * 120}ms, stroke-width 200ms ease 0ms, opacity 200ms ease 0ms`,
                  }}
                  onPointerEnter={() => setHovered(seg.key)}
                  onPointerLeave={() => setHovered(null)}
                  onClick={() => togglePin(seg.key)}
                />
              );
            })}
          </svg>

          <div className="relative grid h-24 w-24 place-items-center rounded-full bg-white text-center shadow-inner">
            {activeSeg ? (
              <div key={activeSeg.key} className="impact-pop px-1">
                <div className="text-base font-black text-slate-900 leading-tight">{activeSeg.value}</div>
                <div className="text-[9px] font-bold text-slate-400 uppercase leading-tight tracking-tighter">
                  {t.community[activeSeg.key]}
                </div>
              </div>
            ) : (
              <div key="total" className="impact-pop">
                <div className="text-base font-black text-slate-900 leading-tight">1,200+</div>
                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                  {t.community.totalPartners}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="w-full space-y-0.5 sm:w-auto">
          {communityData.map((item) => {
            const isActive = activeKey === item.key;
            const dimmed = activeKey !== null && !isActive;
            return (
              <button
                type="button"
                key={item.key}
                aria-pressed={pinned === item.key}
                onPointerEnter={() => setHovered(item.key)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(item.key)}
                onBlur={() => setHovered(null)}
                onClick={() => togglePin(item.key)}
                className={`flex w-full items-center justify-between gap-4 rounded-lg px-2 py-1 text-left text-xs font-medium outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-emerald-300 sm:justify-start ${
                  isActive ? 'bg-slate-50' : 'hover:bg-slate-50'
                } ${dimmed ? 'opacity-50' : ''}`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-transform duration-200 ${item.color} ${
                      isActive ? 'scale-125' : ''
                    }`}
                  />
                  <span className="text-slate-600 text-[11px]">{t.community[item.key]}</span>
                </div>
                <strong className="text-slate-900 text-[11px] font-bold">{item.value}</strong>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* CARD 3 — KESEHATAN: baris dengan bar proporsi                       */
/* ------------------------------------------------------------------ */

function HealthBody({ t, inView }: { t: ImpactCopy; inView: boolean }) {
  const maxCount = Math.max(...healthRows.map((r) => toNumber(r.count)));

  return (
    <>
      <div className="pointer-events-none absolute right-5 top-5 select-none text-sm text-rose-300">♡</div>

      <div className="flex items-center gap-3">
        <IconTile>
          <HeartPulse className="h-5 w-5 stroke-[2.2]" />
        </IconTile>
        <div>
          <h3 className="text-sm font-bold text-slate-900">{t.health.title}</h3>
          <p className="text-[11px] text-slate-400 font-medium">{t.health.subtitle}</p>
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <CountUp value={12430} active={inView} className="text-3xl font-black text-slate-900" />
        <CountUp value={36} prefix="↑ +" suffix="%" active={inView} wait={150} className={PILL} />
      </div>

      <div className="mt-4 divide-y divide-slate-100">
        {healthRows.map((row, i) => {
          const RowIcon = row.icon;
          const n = toNumber(row.count);
          const wait = 300 + i * 140;
          return (
            <div
              key={row.key}
              className="group/row -mx-2 rounded-xl px-2 py-2.5 transition-colors duration-200 hover:bg-emerald-50/50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-50 text-emerald-600 transition-all duration-300 group-hover/row:scale-110 group-hover/row:bg-emerald-500 group-hover/row:text-white">
                    <RowIcon className="h-3.5 w-3.5 stroke-[2.2]" />
                  </span>
                  <span>{t.health[row.key]}</span>
                </div>

                <div className="flex items-center gap-3">
                  <CountUp value={n} active={inView} wait={wait} className="text-xs font-bold text-slate-900" />
                  <CountUp
                    value={toNumber(row.growth)}
                    prefix="↑ "
                    suffix="%"
                    active={inView}
                    wait={wait}
                    className="text-[10px] font-bold text-emerald-600"
                  />
                </div>
              </div>

              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-emerald-500"
                  style={{
                    width: inView ? `${(n / maxCount) * 100}%` : '0%',
                    transition: `width 1000ms cubic-bezier(.22,1,.36,1) ${wait}ms`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* CARD 4 — KAMPANYE: kotak + bar proporsi yang saling menyorot        */
/* ------------------------------------------------------------------ */

function CampaignBody({ t, inView }: { t: ImpactCopy; inView: boolean }) {
  const [hover, setHover] = React.useState<number | null>(null);
  const total = campaignBoxes.reduce((sum, b) => sum + toNumber(b.value), 0);

  return (
    <>
      <div className="flex items-center gap-3">
        <IconTile>
          <CalendarDays className="h-5 w-5 stroke-[2.2]" />
        </IconTile>
        <div>
          <h3 className="text-sm font-bold text-slate-900">{t.campaign.title}</h3>
          <p className="text-[11px] text-slate-400 font-medium">{t.campaign.subtitle}</p>
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <CountUp value={850} suffix="+" active={inView} className="text-3xl font-black text-slate-900" />
        <CountUp value={63} prefix="↑ +" suffix="%" active={inView} wait={150} className={PILL} />
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2">
        {campaignBoxes.map((box, i) => {
          const n = toNumber(box.value);
          const isActive = hover === i;
          return (
            <div
              key={box.key}
              tabIndex={0}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              className="relative rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 text-center outline-none transition-colors hover:border-emerald-200 hover:bg-emerald-50/40 focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <span className={`absolute left-2.5 top-2.5 h-1.5 w-1.5 rounded-full ${CAMPAIGN_TONES[i]}`} />
              <span
                className={`absolute right-2 top-2 text-[8px] font-bold tabular-nums text-emerald-600 transition-opacity duration-200 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {((n / total) * 100).toFixed(1)}%
              </span>
              <div className="text-lg sm:text-xl font-black text-slate-900">
                <CountUp value={n} active={inView} wait={250 + i * 120} />
              </div>
              <div className="mt-0.5 text-[9px] font-medium leading-tight text-slate-500">
                {t.campaign[box.key]}
              </div>
            </div>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="impact-clip mt-4 flex h-3 items-center gap-1"
        style={{
          clipPath: inView ? 'inset(0 0 0 0 round 999px)' : 'inset(0 100% 0 0 round 999px)',
          transition: 'clip-path 1.2s cubic-bezier(.22,1,.36,1) .4s',
        }}
      >
        {campaignBoxes.map((box, i) => (
          <div
            key={box.key}
            className={`rounded-full transition-all duration-300 ${CAMPAIGN_TONES[i]} ${
              hover === i ? 'h-3' : 'h-2'
            } ${hover !== null && hover !== i ? 'opacity-30' : ''}`}
            style={{ flex: `${toNumber(box.value)} 1 0%` }}
          />
        ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* KOMPONEN UTAMA                                                      */
/* ------------------------------------------------------------------ */

export function ImpactDashboard() {
  const { dictionary } = useLocale();
  const t = dictionary.impactDashboard;
  const [leftRef, leftIn] = useInView<HTMLDivElement>();

  return (
    <section
      id="impact-dashboard"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/50 via-white to-emerald-50/20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <style>{IMPACT_CSS}</style>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-14 xl:grid-cols-[320px_1fr]">
          {/* ===== 1. KIRI: INTRO & MASCOT CHARACTER (TURTLE) ===== */}
          <div ref={leftRef} className="relative flex flex-col justify-between">
            <div>
              <div
                className={`group/badge mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-xs transition-colors hover:border-emerald-300 hover:bg-emerald-50 ${rise(leftIn)}`}
                style={{ ...stagger(0), color: 'var(--color-brand-dark, #064E3B)' }}
              >
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-700 group-hover/badge:rotate-[360deg]"
                >
                  ✿
                </span>
                <span>{t.badge}</span>
              </div>

              <h2
                className={`font-handwriting text-4xl sm:text-5xl font-black leading-[1.05] tracking-tight ${rise(leftIn)}`}
                style={{ ...stagger(90), color: 'var(--color-neutral-900, #0F172A)' }}
              >
                {t.titleLine1}
                <br />
                <span
                  className="font-serif italic font-normal text-3xl sm:text-4xl"
                  style={{ color: 'var(--color-brand-dark, #064E3B)' }}
                >
                  {t.titleLine2}
                </span>
              </h2>

              <div className="absolute right-4 top-12 hidden sm:flex flex-col gap-1 text-rose-400 text-lg select-none pointer-events-none">
                <span className="rotate-[-12deg]">♡</span>
                <span className="rotate-[15deg] ml-3 text-emerald-400">♡</span>
              </div>

              <p
                className={`mt-5 text-xs sm:text-sm leading-relaxed font-medium ${rise(leftIn)}`}
                style={{ ...stagger(180), color: 'var(--color-neutral-600, #64748B)' }}
              >
                {t.description}
              </p>

              <a
                href="#full-report"
                className={`group/cta mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-xs outline-none transition-all hover:scale-105 hover:shadow-lg hover:shadow-emerald-900/20 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 active:scale-95 ${rise(leftIn)}`}
                style={{ ...stagger(270), backgroundColor: 'var(--color-brand-dark, #064E3B)' }}
              >
                <span>{t.viewReport}</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
              </a>
            </div>

            <div className={`relative mt-8 lg:mt-12 pt-4 ${rise(leftIn)}`} style={stagger(360)}>
              <div
                className="absolute top-0 right-2 sm:right-6 rotate-[-8deg] text-right font-handwriting font-black text-xs sm:text-sm select-none pointer-events-none z-10"
                style={{ color: 'var(--color-brand-dark, #064E3B)' }}
              >
                <span>{t.doodleLine1}</span>
                <br />
                <span>{t.doodleLine2} ↗</span>
              </div>

              <div className="absolute top-6 left-2 text-emerald-600/30 rotate-[-20deg]">
                <PawPrint className="h-6 w-6" />
              </div>

              <Mascot alt={t.mascotAlt} />
            </div>
          </div>

          {/* ===== 2. KANAN: DASHBOARD METRICS CARDS GRID (2x2) ===== */}
          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            {/* CARD 1: Pets Adopted */}
            <DashCard delay={140}>
              {(inView) => (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <IconTile>
                        <PawPrint className="h-5 w-5 stroke-[2.2]" />
                      </IconTile>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">{t.adoption.title}</h3>
                        <p className="text-[11px] text-slate-400 font-medium">{t.adoption.subtitle}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="group/filter flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 text-[10px] font-bold text-slate-600 shadow-2xs outline-none transition-all hover:border-emerald-200 hover:bg-white hover:text-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-95"
                    >
                      <span>{t.adoption.filter}</span>
                      <ChevronDown className="h-3 w-3 text-slate-400 transition-transform duration-300 group-hover/filter:translate-y-0.5 group-hover/filter:text-emerald-600" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-baseline gap-2">
                    <CountUp value={2850} active={inView} className="text-3xl font-black text-slate-900" />
                    <CountUp value={48} prefix="↑ +" suffix="%" active={inView} wait={150} className={PILL} />
                  </div>

                  <AdoptionChart months={t.months} inView={inView} label={t.adoption.title} />
                </>
              )}
            </DashCard>

            {/* CARD 2: Community Impact */}
            <DashCard delay={250}>{(inView) => <CommunityBody t={t} inView={inView} />}</DashCard>

            {/* CARD 3: Health & Wellness */}
            <DashCard delay={360}>{(inView) => <HealthBody t={t} inView={inView} />}</DashCard>

            {/* CARD 4: Campaign & Events */}
            <DashCard delay={470}>{(inView) => <CampaignBody t={t} inView={inView} />}</DashCard>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ImpactDashboard;
