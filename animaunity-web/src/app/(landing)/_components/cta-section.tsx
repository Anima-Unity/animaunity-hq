'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

/* ──────────────────────────────────────────────────────────────
 * Tweakable: posisi "Zzz" relatif terhadap gambar kucing.
 * Geser sesuai posisi kepala kucing pada aset kamu.
 * ────────────────────────────────────────────────────────────── */
const ZZZ_POSITION = 'left-[16%] top-[4%]';

const SPOT_MASK =
  'radial-gradient(200px circle at var(--mx) var(--my), #000 0%, transparent 100%)';

type Heart = {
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

/* Semua keyframe/transisi custom ditaruh di sini supaya komponen
 * self-contained (tanpa ubah tailwind.config / globals.css). */
const CSS = `
.cta-banner{--mx:50%;--my:50%;--px:0;--py:0}

/* Spotlight yang mengikuti kursor */
.cta-spot{opacity:0;transition:opacity .5s ease}
.cta-banner[data-active='true'] .cta-spot{opacity:1}

/* Parallax halus (pakai properti "translate" agar tidak bentrok dengan transform) */
.cta-par{translate:calc(var(--px) * var(--kx,0px)) calc(var(--py) * var(--ky,0px));transition:translate .35s ease-out}

/* Reveal terorkestrasi saat section masuk viewport */
.cta-rv{opacity:0;transform:translateY(14px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0ms)}
.cta-root[data-inview='true'] .cta-rv{opacity:1;transform:none}
.cta-rise{transform:translateY(32px)}

/* Coretan tangan yang tergambar sendiri */
.cta-draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1s cubic-bezier(.65,0,.35,1) var(--d,0ms)}
.cta-root[data-inview='true'] .cta-draw{stroke-dashoffset:0}

/* Jejak kaki */
.cta-paw{opacity:0;transition:opacity .5s ease var(--d,0ms)}
.cta-root[data-inview='true'] .cta-paw{opacity:1}

/* Kucing: napas + dicolek */
@keyframes cta-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.018)}}
.cta-breathe{transform-origin:50% 100%;animation:cta-breathe 5s ease-in-out infinite}
@keyframes cta-poke{0%{transform:scale(1) rotate(0)}30%{transform:scale(1.05,.96) rotate(-1.5deg)}60%{transform:scale(.98,1.03) rotate(1deg)}100%{transform:scale(1) rotate(0)}}
.cta-poke{transform-origin:50% 100%;animation:cta-poke .5s ease-out}

/* Zzz */
@keyframes cta-zzz{0%{opacity:0;transform:translate(0,0) scale(.7) rotate(-6deg)}20%{opacity:.9}100%{opacity:0;transform:translate(14px,-34px) scale(1.15) rotate(8deg)}}
.cta-zzz{opacity:0;animation:cta-zzz 3.6s ease-out infinite}

/* Ledakan hati */
@keyframes cta-heart{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(var(--r)) scale(1)}}
.cta-heart{position:absolute;left:var(--x);top:var(--y);animation:cta-heart 1s cubic-bezier(.2,.8,.3,1) forwards;will-change:transform,opacity}

/* Detak hati di doodle */
@keyframes cta-beat{0%,100%{transform:scale(1)}40%{transform:scale(1.4)}}
.cta-beat{animation:cta-beat .7s ease-in-out infinite}

@media (prefers-reduced-motion: reduce){
  .cta-rv,.cta-paw,.cta-draw,.cta-par,.cta-spot{transition:none!important}
  .cta-rv{opacity:1;transform:none}
  .cta-draw{stroke-dashoffset:0}
  .cta-paw{opacity:1}
  .cta-par{translate:none!important}
  .cta-breathe,.cta-poke,.cta-zzz,.cta-beat{animation:none!important}
  .cta-zzz{opacity:.6}
  .cta-heart{display:none}
}
`;

const PAWS = [
  { left: '53%', bottom: '14%', rot: 78, d: 900 },
  { left: '58%', bottom: '27%', rot: 102, d: 1100 },
  { left: '63%', bottom: '15%', rot: 78, d: 1300 },
  { left: '68%', bottom: '28%', rot: 102, d: 1500 },
];

function Paw({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" fill="currentColor" className={className} style={style}>
      <ellipse cx="16" cy="21" rx="7.5" ry="6" />
      <circle cx="6.5" cy="13" r="3" />
      <circle cx="12.5" cy="7.5" r="3.2" />
      <circle cx="19.5" cy="7.5" r="3.2" />
      <circle cx="25.5" cy="13" r="3" />
    </svg>
  );
}

export function CtaSection() {
  const { dictionary } = useLocale();
  const t = dictionary.cta;
  const headingId = useId();

  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const magnetZoneRef = useRef<HTMLDivElement>(null);
  const magnetRef = useRef<HTMLDivElement>(null);
  const catRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const idRef = useRef(0);

  const [inView, setInView] = useState(false);
  const [petting, setPetting] = useState(false);
  const [hearts, setHearts] = useState<Heart[]>([]);

  /* Reveal sekali saat section terlihat */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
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
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(
    () => () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  /* Pointer tracking → CSS variables (tanpa re-render) */
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = bannerRef.current;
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
    const el = bannerRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.dataset.active = 'false';
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  }, []);

  /* Tombol magnetik */
  const handleMagnetMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const zone = magnetZoneRef.current;
    const el = magnetRef.current;
    if (!zone || !el) return;
    const r = zone.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    el.style.transform = `translate3d(${(dx * 8).toFixed(1)}px, ${(dy * 6).toFixed(1)}px, 0)`;
  };
  const handleMagnetLeave = () => {
    if (magnetRef.current) magnetRef.current.style.transform = 'translate3d(0,0,0)';
  };

  /* Colek kucing → hati beterbangan */
  const petCat = (e: React.MouseEvent<HTMLDivElement>) => {
    const banner = bannerRef.current;
    if (!banner) return;

    const cat = catRef.current;
    if (cat) {
      cat.classList.remove('cta-poke');
      void cat.offsetWidth; // restart animasi
      cat.classList.add('cta-poke');
    }

    const r = banner.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const batch: Heart[] = Array.from({ length: 7 }, () => ({
      id: ++idRef.current,
      x,
      y,
      dx: (Math.random() - 0.5) * 110,
      dy: -(40 + Math.random() * 80),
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

  const titleWords = typeof t.title === 'string' ? t.title.split(' ') : [t.title];

  return (
    <section
      ref={sectionRef}
      data-inview={inView}
      aria-labelledby={headingId}
      className="cta-root relative w-full bg-white py-8 sm:py-12 select-none overflow-hidden"
    >
      <style>{CSS}</style>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Outer Banner Box */}
        <div
          ref={bannerRef}
          data-active="false"
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onPointerCancel={handlePointerLeave}
          className="cta-banner relative isolate w-full min-h-[220px] sm:min-h-[260px] lg:min-h-[280px] rounded-[28px] sm:rounded-[36px] overflow-hidden border border-emerald-100/80 bg-gradient-to-r from-[#EAF7F2] via-[#F4FAF7] to-[#E3F5EC] p-6 sm:p-10 flex items-center shadow-xs transition-[box-shadow,border-color] duration-500 hover:border-emerald-200 hover:shadow-lg hover:shadow-[#14A068]/10"
        >
          {/* Dot pattern dasar (token asli) */}
          <div className="absolute inset-0 bg-[radial-gradient(#14A068_0.75px,transparent_0.75px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

          {/* Orb lembut untuk kedalaman, bergerak berlawanan arah kursor */}
          <div
            aria-hidden
            className="cta-par pointer-events-none absolute -left-10 -bottom-16 h-56 w-56 rounded-full bg-emerald-200/40 blur-3xl"
            style={vars({ '--kx': '-14px', '--ky': '-10px' })}
          />
          <div
            aria-hidden
            className="cta-par pointer-events-none absolute right-1/3 -top-20 h-48 w-48 rounded-full bg-white/70 blur-3xl"
            style={vars({ '--kx': '16px', '--ky': '12px' })}
          />

          {/* Spotlight: dot grid menyala + cahaya hijau di bawah kursor */}
          <div
            aria-hidden
            className="cta-spot pointer-events-none absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(rgba(20,160,104,.6) 1.2px, transparent 1.2px)',
              backgroundSize: '16px 16px',
              WebkitMaskImage: SPOT_MASK,
              maskImage: SPOT_MASK,
            }}
          />
          <div
            aria-hidden
            className="cta-spot pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(360px circle at var(--mx) var(--my), rgba(20,160,104,.12), transparent 70%)',
            }}
          />

          {/* Jejak kaki menuju kucing (layar lebar) */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
            {PAWS.map((p, i) => (
              <Paw
                key={i}
                className="cta-paw absolute h-6 w-6 text-[#14A068]/20"
                style={{
                  left: p.left,
                  bottom: p.bottom,
                  transform: `rotate(${p.rot}deg)`,
                  ...vars({ '--d': `${p.d}ms` }),
                }}
              />
            ))}
          </div>

          {/* KONTEN TEKS & TOMBOL (Kiri / Tengah) */}
          <div className="relative z-10 flex flex-col items-start text-left max-w-md lg:max-w-xl pointer-events-none">
            {/* Title */}
            <h2
              id={headingId}
              className="font-handwriting text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2E21] tracking-tight leading-tight text-balance"
            >
              {titleWords.map((w, i) => (
                <React.Fragment key={i}>
                  <span className="cta-rv inline-block" style={vars({ '--d': `${120 + i * 70}ms` })}>
                    {w}
                  </span>
                  {i < titleWords.length - 1 ? ' ' : null}
                </React.Fragment>
              ))}
            </h2>

            {/* Garis bawah tangan yang menggambar dirinya sendiri */}
            <svg
              aria-hidden
              viewBox="0 0 220 14"
              fill="none"
              className="mt-1 h-auto w-32 sm:w-48 lg:w-56 overflow-visible text-[#14A068]"
            >
              <path
                className="cta-draw"
                style={vars({ '--d': '700ms' })}
                pathLength={1}
                d="M3 9.5C38 3 72 12 112 6.5S185 4 217 8"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            {/* Subtitle */}
            <p
              className="cta-rv mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base font-semibold text-[#375245] leading-relaxed text-pretty"
              style={vars({ '--d': '420ms' })}
            >
              {t.description}
            </p>

            {/* CTA Button (magnetik) */}
            <div
              ref={magnetZoneRef}
              onPointerMove={handleMagnetMove}
              onPointerLeave={handleMagnetLeave}
              className="cta-rv pointer-events-auto -m-3 mt-1 p-3 sm:mt-2"
              style={vars({ '--d': '560ms' })}
            >
              <div
                ref={magnetRef}
                className="transition-transform duration-200 ease-out will-change-transform"
              >
                <Link
                  href="/register"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#0F2E21] py-2 pl-6 pr-2 sm:pl-7 sm:pr-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#0F2E21]/20 transition-all duration-300 hover:bg-[#14A068] hover:shadow-lg hover:shadow-[#14A068]/30 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAF7F2]"
                >
                  {/* Kilau yang menyapu saat hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
                  />
                  <span className="relative">{t.button}</span>
                  <span className="relative grid h-7 w-7 place-items-center rounded-full bg-white/15 transition-colors duration-300 group-hover:bg-white">
                    <ArrowRight className="h-4 w-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#14A068]" />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* KUCING TIDUR DI POJOK KANAN (ukuran dikunci agar tidak menutupi teks) */}
          <div
            className="cta-par pointer-events-none absolute right-[-20px] sm:right-0 -bottom-6 sm:-bottom-8 w-[180px] sm:w-[280px] lg:w-[360px] z-0 opacity-90 sm:opacity-100"
            style={vars({ '--kx': '-10px', '--ky': '-6px' })}
          >
            <div className="cta-rv cta-rise" style={vars({ '--d': '300ms' })}>
              <div
                ref={catRef}
                onClick={petCat}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setPetting(true)}
                onPointerLeave={() => setPetting(false)}
                className="pointer-events-auto relative cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/3ae3aa4f-7df8-4e45-a250-a6d2d9446891.png"
                  alt="Sleeping Cat Mascot"
                  draggable={false}
                  decoding="async"
                  className="cta-breathe w-full h-auto object-contain object-bottom"
                />

                {/* Zzz */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute ${ZZZ_POSITION} font-handwriting font-extrabold text-[#14A068]`}
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="cta-zzz absolute"
                      style={{
                        left: i * 12,
                        top: -i * 6,
                        fontSize: 14 + i * 5,
                        animationDelay: `${i * 1.1}s`,
                      }}
                    >
                      z
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* DOODLE TEXT "Every animal counts!" + panah menuju kucing */}
          <div className="absolute right-4 sm:right-12 top-4 sm:top-8 hidden md:flex flex-col items-start pointer-events-none z-10 -rotate-6">
            <div className="cta-rv" style={vars({ '--d': '900ms' })}>
              <span className="font-handwriting text-sm sm:text-base font-extrabold text-[#0F2E21] leading-tight block max-w-[6.5rem] text-balance">
                {t.doodle}{' '}
                <span
                  className={`inline-block origin-center font-sans text-rose-500 ${
                    petting ? 'cta-beat' : ''
                  }`}
                >
                  ♡
                </span>
              </span>
            </div>
            <svg
              aria-hidden
              viewBox="0 0 48 56"
              fill="none"
              className="ml-3 mt-0.5 h-10 w-9 overflow-visible text-[#375245]"
            >
              <path
                className="cta-draw"
                style={vars({ '--d': '1300ms' })}
                pathLength={1}
                d="M10 4C4 22 14 40 36 50"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                className="cta-draw"
                style={vars({ '--d': '1900ms' })}
                pathLength={1}
                d="M28 51.5L37 50.5L33 42"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Hati yang meledak saat kucing dicolek */}
          <div aria-hidden className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            {hearts.map((h) => (
              <span
                key={h.id}
                className={`cta-heart font-sans leading-none ${
                  h.tone ? 'text-rose-500' : 'text-rose-400'
                }`}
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
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
