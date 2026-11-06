'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Play,
  Heart,
  Home,
  Users,
  Link as LinkIcon,
  Flower2,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

const MASCOT_GROUP_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ec99649f-6fc4-4fa3-831e-6a9a6bb495ef.png';

/**
 * Pills data-driven: satu sumber untuk layout mobile/tablet (grid 2 kolom di
 * bawah gambar) dan desktop (tumpukan berundak di tepi kanan gambar).
 * Class ditulis literal agar tetap terdeteksi oleh Tailwind.
 */
const PILLS = [
  {
    key: 'adoption',
    Icon: Heart,
    tone: 'bg-pink-100',
    iconClass: 'fill-pink-500 text-pink-500',
    offset: 'lg:mr-9',
  },
  {
    key: 'fosterCare',
    Icon: Home,
    tone: 'bg-emerald-100',
    iconClass: 'text-emerald-600',
    offset: 'lg:mr-6',
  },
  {
    key: 'community',
    Icon: Users,
    tone: 'bg-purple-100',
    iconClass: 'text-purple-600',
    offset: 'lg:mr-3',
  },
  {
    key: 'lifelongBond',
    Icon: LinkIcon,
    tone: 'bg-orange-100',
    iconClass: 'text-orange-500',
    offset: 'lg:mr-0',
  },
] as const;

/**
 * Keyframes & utilitas ber-prefix `rh-` (scoped ke komponen ini), sehingga tidak
 * perlu mengubah tailwind.config. Seluruh animasi/efek gerak dimatikan otomatis
 * saat pengguna mengaktifkan `prefers-reduced-motion`.
 */
const HERO_CSS = `
@keyframes rh-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes rh-pop { from { opacity: 0; transform: translateY(12px) scale(.94); } to { opacity: 1; transform: none; } }
@keyframes rh-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
@keyframes rh-beat { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.18); } }
@keyframes rh-draw {
  from { stroke-dashoffset: 1; opacity: 0; }
  4% { opacity: var(--rh-o, 1); }
  to { stroke-dashoffset: 0; opacity: var(--rh-o, 1); }
}

.rh-rise { animation: rh-rise .8s cubic-bezier(.22, 1, .36, 1) backwards; animation-delay: var(--rh-delay, 0s); }
.rh-pop { animation: rh-pop .9s cubic-bezier(.22, 1, .36, 1) backwards; animation-delay: var(--rh-delay, 0s); }
.rh-float { animation: rh-float 7s ease-in-out infinite; }
.rh-beat { animation: rh-beat 2.4s ease-in-out infinite; }
.rh-draw { stroke-dasharray: 1; stroke-dashoffset: 0; animation: rh-draw .9s cubic-bezier(.65, 0, .35, 1) backwards; animation-delay: var(--rh-delay, .5s); }

/* Parallax berbasis pointer: --rh-x / --rh-y (-1..1) di-set pada <section> */
.rh-parallax {
  translate: calc(var(--rh-x, 0) * var(--rh-depth, 0px)) calc(var(--rh-y, 0) * var(--rh-depth, 0px));
  transition: translate .45s cubic-bezier(.22, 1, .36, 1);
}

/* Spotlight mengikuti kursor */
.rh-spot {
  opacity: 0;
  transition: opacity .4s ease;
  background: radial-gradient(520px circle at var(--rh-mx, 20%) var(--rh-my, 10%), rgba(255, 255, 255, .75), transparent 65%);
}
.rh-root[data-active='true'] .rh-spot { opacity: 1; }

/* Tombol "magnetik": --rh-tx / --rh-ty di-set pada wrapper */
.rh-magnet {
  translate: var(--rh-tx, 0px) var(--rh-ty, 0px);
  transition: translate .3s cubic-bezier(.22, 1, .36, 1);
}

/* Fokus ke satu pill: pill lain meredup halus */
@media (hover: hover) {
  .rh-pills:hover .rh-pill:not(:hover) { opacity: .72; }
}

@media (prefers-reduced-motion: reduce) {
  .rh-rise, .rh-pop, .rh-float, .rh-beat, .rh-draw { animation: none !important; }
  .rh-parallax, .rh-magnet { translate: none; transition: none; }
  .rh-spot { display: none; }
}
`;

const cssVars = (vars: Record<string, string | number>) =>
  vars as unknown as React.CSSProperties;

/** Efek tarik halus pada tombol (hanya untuk mouse). */
function magnetMove(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const dx = (e.clientX - r.left - r.width / 2) * 0.16;
  const dy = (e.clientY - r.top - r.height / 2) * 0.28;
  el.style.setProperty('--rh-tx', `${dx.toFixed(1)}px`);
  el.style.setProperty('--rh-ty', `${dy.toFixed(1)}px`);
}

function magnetLeave(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--rh-tx', '0px');
  e.currentTarget.style.setProperty('--rh-ty', '0px');
}

type ImageStatus = 'loading' | 'loaded' | 'error';

export function RelationshipHero() {
  const { dictionary } = useLocale();
  const t = dictionary.relationshipHero;
  const titleId = React.useId();

  const sectionRef = React.useRef<HTMLElement>(null);
  const frameRef = React.useRef<number | null>(null);
  const imgRef = React.useRef<HTMLImageElement>(null);
  const [imgStatus, setImgStatus] = React.useState<ImageStatus>('loading');

  // Gambar bisa sudah selesai dimuat (cache) sebelum handler onLoad terpasang.
  React.useEffect(() => {
    const img = imgRef.current;
    if (img?.complete) {
      setImgStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, []);

  React.useEffect(() => {
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const handlePointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return;
      const el = sectionRef.current;
      if (!el) return;
      const { clientX, clientY } = e;

      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = clientX - r.left;
        const y = clientY - r.top;
        el.style.setProperty('--rh-mx', `${x}px`);
        el.style.setProperty('--rh-my', `${y}px`);
        el.style.setProperty('--rh-x', ((x / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty('--rh-y', ((y / r.height) * 2 - 1).toFixed(3));
        el.dataset.active = 'true';
      });
    },
    [],
  );

  const handlePointerLeave = React.useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    el.style.setProperty('--rh-x', '0');
    el.style.setProperty('--rh-y', '0');
    el.dataset.active = 'false';
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={titleId}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="rh-root relative overflow-hidden bg-gradient-to-b from-[#e1f3fe] via-[#e8f6ef] to-[#ffffff] pb-20 pt-24 lg:pb-32 lg:pt-32"
    >
      <style>{HERO_CSS}</style>

      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/80 via-transparent to-transparent" />
      {/* Spotlight interaktif: mengikuti kursor pada perangkat dengan mouse */}
      <div aria-hidden="true" className="rh-spot pointer-events-none absolute inset-0" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ============ LEFT: HEADLINE (col-span-5) ============ */}
          <div className="relative z-20 flex flex-col items-start gap-6 text-left lg:col-span-5">
            {/* Badge */}
            <div className="rh-rise group inline-flex cursor-default items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-3.5 py-1.5 text-xs font-bold text-pink-700 shadow-sm backdrop-blur transition-[box-shadow,border-color,background-color] duration-300 hover:border-pink-300 hover:bg-white hover:shadow-md motion-reduce:transition-none">
              <Flower2
                aria-hidden="true"
                className="h-4 w-4 text-pink-500 transition-transform duration-500 group-hover:rotate-90 motion-reduce:transition-none"
              />
              <span>{t.badge}</span>
            </div>

            {/* Headline */}
            <h1
              id={titleId}
              className="font-handwriting text-5xl font-black leading-[1.05] tracking-tight text-[#0f2e21] [text-wrap:balance] sm:text-6xl lg:text-[68px]"
            >
              <span
                className="rh-rise block"
                style={cssVars({ '--rh-delay': '0.08s' })}
              >
                {t.titleLine1}
              </span>
              <span
                className="rh-rise group relative mt-1 inline-block text-[#c026d3]"
                style={cssVars({ '--rh-delay': '0.16s' })}
              >
                {t.titleLine2}
                <span
                  aria-hidden="true"
                  className="absolute -right-6 -top-2 rotate-12 text-3xl font-normal text-pink-400 transition-transform duration-300 group-hover:rotate-[24deg] group-hover:scale-125 sm:-right-10 sm:text-4xl motion-reduce:transition-none"
                >
                  <span className="rh-beat inline-block">♡</span>
                </span>
                {/* SVG Hand-drawn Underline (menggambar dirinya saat muncul) */}
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 h-2.5 w-[95%] text-pink-500"
                  viewBox="0 0 160 15"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    className="rh-draw"
                    style={cssVars({ '--rh-delay': '0.7s' })}
                    d="M2 5 C40 2, 120 8, 158 4"
                    pathLength={1}
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    className="rh-draw"
                    style={cssVars({ '--rh-delay': '0.9s', '--rh-o': 0.8 })}
                    d="M10 11 C50 8, 110 13, 150 10"
                    pathLength={1}
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.8"
                  />
                </svg>
              </span>
            </h1>

            {/* Description */}
            <p
              className="rh-rise max-w-[44ch] text-base font-medium leading-relaxed text-neutral-700"
              style={cssVars({ '--rh-delay': '0.26s' })}
            >
              {t.description}
            </p>

            {/* Actions */}
            <div
              className="rh-rise flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
              style={cssVars({ '--rh-delay': '0.36s' })}
            >
              <span
                className="flex w-full sm:w-auto"
                onPointerMove={magnetMove}
                onPointerLeave={magnetLeave}
              >
                <span className="rh-magnet flex w-full sm:w-auto">
                  <Link
                    href="#explore"
                    className="group relative inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-[#093828] px-6 text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#06291d] hover:shadow-xl hover:shadow-emerald-950/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#093828] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e1f3fe] active:scale-[0.98] sm:w-auto motion-reduce:transition-none motion-reduce:active:scale-100"
                  >
                    {/* Sheen yang menyapu tombol saat hover/fokus */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full group-focus-visible:translate-x-full motion-reduce:hidden"
                    />
                    <span className="relative">{t.ctaPrimary}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="relative h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    />
                  </Link>
                </span>
              </span>

              <span
                className="flex w-full sm:w-auto"
                onPointerMove={magnetMove}
                onPointerLeave={magnetLeave}
              >
                <span className="rh-magnet flex w-full sm:w-auto">
                  <button
                    type="button"
                    className="group inline-flex h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white/90 pl-3 pr-5 text-sm font-bold text-neutral-800 shadow-sm backdrop-blur transition-[background-color,border-color,box-shadow,transform] duration-200 hover:border-neutral-300 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e1f3fe] active:scale-[0.98] sm:w-auto motion-reduce:transition-none motion-reduce:active:scale-100"
                  >
                    <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 transition-[background-color,transform] duration-200 group-hover:scale-110 group-hover:bg-emerald-200 motion-reduce:transition-none">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-emerald-300/60 opacity-0 group-hover:animate-ping group-hover:opacity-100 motion-reduce:hidden"
                      />
                      <Play
                        aria-hidden="true"
                        className="relative ml-0.5 h-3 w-3 fill-current"
                      />
                    </span>
                    <span>{t.ctaSecondary}</span>
                  </button>
                </span>
              </span>
            </div>
          </div>

          {/* ============ RIGHT: MASCOTS & PILLS (col-span-7) ============ */}
          <div className="relative md:pt-20 lg:col-span-7 lg:pt-0">
            <div className="relative mx-auto w-full max-w-[600px]">
              {/* Floating Text Doodle */}
              <div className="relative z-30 mb-12 md:absolute md:-top-20 md:left-4 md:mb-0 lg:-left-2 lg:-top-16">
                <div
                  className="rh-rise rh-parallax"
                  style={cssVars({ '--rh-delay': '0.5s', '--rh-depth': '10px' })}
                >
                  <div className="relative -rotate-2 select-none font-handwriting leading-tight text-[#0b3c29] md:-rotate-6">
                    <span className="block whitespace-pre-line text-center text-xl font-bold sm:text-2xl">
                      {t.floatingText}
                    </span>
                    <div
                      aria-hidden="true"
                      className="mt-0.5 flex justify-center gap-2 text-lg text-pink-500"
                    >
                      <span className="rh-beat inline-block">♡</span>
                      <span
                        className="rh-beat inline-block"
                        style={{ animationDelay: '0.4s' }}
                      >
                        ♡
                      </span>
                    </div>

                    {/* SVG Doodle Arrow */}
                    <svg
                      aria-hidden="true"
                      className="absolute -bottom-10 right-2 h-7 w-7 rotate-[25deg] text-emerald-800 sm:h-9 sm:w-9"
                      viewBox="0 0 50 50"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path
                        className="rh-draw"
                        style={cssVars({ '--rh-delay': '1s' })}
                        d="M10 10 Q 25 35 40 45"
                        pathLength={1}
                        strokeLinecap="round"
                      />
                      <path
                        className="rh-draw"
                        style={cssVars({ '--rh-delay': '1.5s' })}
                        d="M30 45 L40 45 L38 35"
                        pathLength={1}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* MASCOT GROUP */}
              <div
                className="rh-pop relative z-20"
                style={cssVars({ '--rh-delay': '0.12s' })}
              >
                <div
                  className="rh-parallax"
                  style={cssVars({ '--rh-depth': '-12px' })}
                >
                  <div
                    className={`relative ${
                      imgStatus === 'loading'
                        ? 'min-h-[260px] sm:min-h-[340px]'
                        : ''
                    }`}
                  >
                    {imgStatus === 'error' ? (
                      <div
                        role="img"
                        aria-label={t.mascotAlt}
                        className="flex aspect-[4/3] w-full items-center justify-center rounded-3xl bg-white/60 ring-1 ring-emerald-950/5 backdrop-blur"
                      >
                        <Heart
                          aria-hidden="true"
                          className="h-16 w-16 fill-pink-200 text-pink-300"
                        />
                      </div>
                    ) : (
                      <>
                        {imgStatus === 'loading' && (
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 animate-pulse rounded-3xl bg-white/50 motion-reduce:animate-none"
                          />
                        )}
                        <div className="rh-float">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            ref={imgRef}
                            src={MASCOT_GROUP_IMAGE}
                            alt={t.mascotAlt}
                            draggable={false}
                            decoding="async"
                            onLoad={() => setImgStatus('loaded')}
                            onError={() => setImgStatus('error')}
                            className={`relative h-auto w-full select-none object-contain drop-shadow-2xl transition-[opacity,transform] duration-500 hover:scale-[1.02] motion-reduce:transition-none ${
                              imgStatus === 'loaded'
                                ? 'opacity-100'
                                : 'opacity-0'
                            }`}
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/*
                Pills: grid 2 kolom di bawah gambar (< lg) agar informasi tetap
                tampil di mobile/tablet; tumpukan berundak di tepi kanan gambar
                pada lg+. Stagger memakai margin-right (bukan translate) sehingga
                hover tidak memicu lompatan posisi.
              */}
              <ul
                role="list"
                className="rh-pills relative z-30 mt-6 grid grid-cols-2 gap-3 lg:absolute lg:-right-4 lg:top-1/2 lg:mt-0 lg:flex lg:-translate-y-1/2 lg:flex-col lg:items-end"
              >
                {PILLS.map(({ key, Icon, tone, iconClass, offset }, i) => (
                  <li
                    key={key}
                    className={`rh-rise rh-parallax ${offset}`}
                    style={cssVars({
                      '--rh-delay': `${0.55 + i * 0.08}s`,
                      '--rh-depth': '16px',
                    })}
                  >
                    <div className="group rh-pill flex cursor-default items-center gap-3 rounded-2xl bg-white/90 p-2 pr-4 shadow-lg shadow-emerald-950/10 ring-1 ring-emerald-950/5 backdrop-blur-md transition-[transform,box-shadow,opacity] duration-300 hover:shadow-xl hover:shadow-emerald-950/15 active:scale-[0.98] lg:min-w-[180px] lg:hover:-translate-x-2 motion-reduce:transition-none">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none ${tone}`}
                      >
                        <Icon
                          aria-hidden="true"
                          className={`h-5 w-5 ${iconClass}`}
                        />
                      </span>
                      <span className="text-sm font-bold leading-tight text-[#093828]">
                        {t.pills[key]}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
