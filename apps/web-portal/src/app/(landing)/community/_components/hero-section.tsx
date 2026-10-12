'use client';

/* eslint-disable @next/next/no-img-element */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

/* ═══════════════════════════════════════════════════════════════
   REDESIGN NOTES
   • Semua teks tetap dari dictionary.communityHero (tanpa key baru, tanpa dependency baru).
   • Momen utama: grup maskot yang "hidup" (tilt halus + klik = hujan 🐾♡) dan
     papan petunjuk kayu yang mengayun saat load / hover / tap.
   • Tidak ada gerak ambient: motion hanya 1 sekuens entrance + respon aksi user.
   • Signboard yang sebelumnya hilang di mobile kini tampil sebagai blok di bawah gambar.
   • Menghormati prefers-reduced-motion & keyboard focus.
═══════════════════════════════════════════════════════════════ */

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;
const vars = (v: CSSVars): React.CSSProperties => v;

type Burst = {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  s: number;
  glyph: string;
  color: string;
};

const motionOK = () =>
  typeof window !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const AVATAR_SRCS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&auto=format&fit=crop',
];

const HERO_CSS = `
.lh-root{--lh-ease:cubic-bezier(.22,1,.36,1)}
.lh-root button,.lh-root a{-webkit-tap-highlight-color:transparent}

/* ── Entrance (satu sekuens saat load) ── */
@keyframes lh-rise{from{opacity:0;transform:translate3d(0,16px,0)}to{opacity:1;transform:translate3d(0,0,0)}}
.lh-rise{animation:lh-rise .8s var(--lh-ease) backwards;animation-delay:var(--d,0ms)}
@keyframes lh-pop{0%{opacity:0;transform:scale(.4) rotate(-20deg)}60%{opacity:1;transform:scale(1.25) rotate(8deg)}100%{opacity:1;transform:none}}
.lh-pop{animation:lh-pop .7s var(--lh-ease) backwards;animation-delay:var(--d,0ms)}
@keyframes lh-draw{to{stroke-dashoffset:0}}
.lh-draw{stroke-dasharray:1 2;stroke-dashoffset:1;animation:lh-draw 1s var(--lh-ease) forwards;animation-delay:var(--d,0ms)}
@keyframes lh-ping{75%,100%{transform:scale(2);opacity:0}}
.lh-ping{animation:lh-ping 1.2s cubic-bezier(0,0,.2,1) var(--n,3);animation-delay:var(--d,0ms)}

/* ── Respon terhadap aksi ── */
@keyframes lh-beat{0%,70%,100%{transform:scale(1)}14%{transform:scale(1.3)}28%{transform:scale(1)}42%{transform:scale(1.2)}}
.lh-beat-host:hover .lh-beat{animation:lh-beat 1.1s ease-in-out}
@keyframes lh-heart{0%{opacity:0;transform:translate3d(-50%,-50%,0) scale(.4) rotate(0deg)}15%{opacity:1}100%{opacity:0;transform:translate3d(calc(-50% + var(--dx,0px)),calc(-50% + var(--dy,-120px)),0) scale(var(--s,1)) rotate(var(--rot,0deg))}}
.lh-heart{animation:lh-heart 1.5s cubic-bezier(.2,.7,.3,1) forwards}

/* ── Parallax & spotlight (diatur via CSS variable dari JS) ── */
.lh-par{transform:translate3d(calc(var(--mx,0) * var(--k,0) * 1px),calc(var(--my,0) * var(--k,0) * 1px),0);will-change:transform}
.lh-spot{opacity:var(--spot,0);transition:opacity .6s ease;background:radial-gradient(520px circle at var(--px,50%) var(--py,30%),rgba(255,255,255,.6),rgba(255,255,255,.18) 40%,transparent 65%)}
.lh-glow{background:radial-gradient(circle,rgba(255,255,255,.9) 0%,rgba(167,243,208,.38) 45%,transparent 70%)}

/* ── CTA shine ── */
.lh-shine{position:relative;overflow:hidden}
.lh-shine::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.28) 50%,transparent 65%);transform:translateX(-120%);transition:transform .9s var(--lh-ease)}
.lh-shine:hover::after{transform:translateX(120%)}

/* ── Tilt grup maskot ── */
.lh-persp{perspective:1200px}
.lh-tilt{transform:rotateX(calc(var(--rx,0) * 1deg)) rotateY(calc(var(--ry,0) * 1deg));transition:transform .18s ease-out;will-change:transform}
.lh-tilt[data-rest]{transition:transform .8s var(--lh-ease)}

/* ── Papan kayu (warna tetap #8B5A2B / #5C3A21, ditambah serat) ── */
.lh-wood{background-image:repeating-linear-gradient(92deg,rgba(0,0,0,.05) 0 2px,transparent 2px 9px),linear-gradient(180deg,rgba(255,255,255,.1),transparent 45%)}

@media (prefers-reduced-motion:reduce){
  .lh-root *,.lh-root *::before,.lh-root *::after{animation-duration:.001ms !important;animation-iteration-count:1 !important;animation-delay:0ms !important;transition-duration:.001ms !important}
  .lh-draw{stroke-dashoffset:0}
  .lh-par{transform:none}
}
`;

export function HeroSection({ onPlayClick }: { onPlayClick?: () => void }) {
  const { dictionary } = useLocale();
  const t = dictionary.communityHero;

  const mascotGroupImage =
    'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ec99649f-6fc4-4fa3-831e-6a9a6bb495ef.png';

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bounceRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const signRef = useRef<HTMLDivElement>(null);
  const signAnim = useRef<Animation | null>(null);
  const burstId = useRef(0);

  const [bursts, setBursts] = useState<Burst[]>([]);

  /* ── Parallax + spotlight: hanya untuk mouse, tanpa re-render React ── */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let raf = 0;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      el.style.setProperty('--mx', cur.x.toFixed(3));
      el.style.setProperty('--my', cur.y.toFixed(3));
      raf =
        Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.002
          ? requestAnimationFrame(tick)
          : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !motionOK()) return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      target.x = (nx - 0.5) * 2;
      target.y = (ny - 0.5) * 2;
      el.style.setProperty('--px', `${(nx * 100).toFixed(1)}%`);
      el.style.setProperty('--py', `${(ny * 100).toFixed(1)}%`);
      el.style.setProperty('--spot', '1');
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      el.style.setProperty('--spot', '0');
      kick();
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* ── Papan kayu: mengayun sekali setelah entrance, lalu saat hover/tap ── */
  const swingSign = useCallback(() => {
    const el = signRef.current;
    if (!el || !motionOK()) return;
    if (signAnim.current?.playState === 'running') return;
    signAnim.current = el.animate(
      [
        { transform: 'rotate(-8deg)' },
        { transform: 'rotate(5deg)', offset: 0.25 },
        { transform: 'rotate(-3deg)', offset: 0.5 },
        { transform: 'rotate(1.5deg)', offset: 0.75 },
        { transform: 'rotate(0deg)' },
      ],
      { duration: 1500, easing: 'ease-out' },
    );
  }, []);

  useEffect(() => {
    const id = window.setTimeout(swingSign, 1100);
    return () => window.clearTimeout(id);
  }, [swingSign]);

  /* ── Grup maskot: tilt halus mengikuti kursor ── */
  const onTiltMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || e.pointerType !== 'mouse' || !motionOK()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.removeAttribute('data-rest');
    el.style.setProperty('--ry', ((px - 0.5) * 10).toFixed(2));
    el.style.setProperty('--rx', ((0.5 - py) * 8).toFixed(2));
  };
  const onTiltLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.setAttribute('data-rest', '');
    el.style.setProperty('--rx', '0');
    el.style.setProperty('--ry', '0');
  };

  /* ── Klik grup maskot: hujan 🐾 ♡ + bounce ── */
  const burst = (e: React.MouseEvent<HTMLButtonElement>) => {
    const box = stageRef.current?.getBoundingClientRect();
    if (!box) return;
    const byKeyboard = e.detail === 0;
    const x = byKeyboard ? box.width / 2 : e.clientX - box.left;
    const y = byKeyboard ? box.height * 0.4 : e.clientY - box.top;
    const glyphs = ['🐾', '♡', '♥', '🐾', '♡'];
    const colors = ['text-pink-500', 'text-pink-400', 'text-emerald-600', 'text-rose-400'];
    const batch: Burst[] = Array.from({ length: 7 }, () => ({
      id: ++burstId.current,
      x,
      y,
      dx: (Math.random() - 0.5) * 220,
      dy: -(90 + Math.random() * 110),
      rot: (Math.random() - 0.5) * 80,
      s: 0.8 + Math.random() * 0.9,
      glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setBursts((b) => [...b, ...batch].slice(-28));

    if (motionOK()) {
      bounceRef.current?.animate(
        [
          { transform: 'scale(1,1)' },
          { transform: 'scale(1.025,.975) translateY(3px)' },
          { transform: 'scale(.99,1.02) translateY(-6px)' },
          { transform: 'scale(1,1)' },
        ],
        { duration: 560, easing: 'cubic-bezier(.3,1.3,.5,1)' },
      );
    }
  };

  const signRows = [t.signboard[0], t.signboard[1], t.signboard[2]];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="community-hero-heading"
      className="lh-root relative overflow-hidden bg-gradient-to-b from-[#e1f3fe] via-[#e8f6ef] to-[#ffffff] pt-24 pb-20 select-none lg:pt-32 lg:pb-32"
    >
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />

      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/80 via-transparent to-transparent" />

      {/* DEPTH BLOBS: bergeser halus mengikuti kursor */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="lh-par absolute -left-24 top-24" style={vars({ '--k': 28 })}>
          <div className="h-72 w-72 rounded-full bg-emerald-300/25 blur-3xl" />
        </div>
        <div className="lh-par absolute -right-20 top-1/4" style={vars({ '--k': -34 })}>
          <div className="h-80 w-80 rounded-full bg-sky-300/25 blur-3xl" />
        </div>
      </div>

      {/* CURSOR SPOTLIGHT */}
      <div aria-hidden className="lh-spot pointer-events-none absolute inset-0" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">

          {/* ============ LEFT: HEADLINE (col-span-5) ============ */}
          <div className="space-y-6 text-left lg:col-span-5 relative z-20">

            {/* Badge */}
            <div
              className="lh-rise inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1 text-[11px] font-extrabold text-emerald-800 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              style={vars({ '--d': '0ms' })}
            >
              <span aria-hidden className="text-emerald-600">🐾</span>
              <span className="uppercase tracking-wider">{t.badge}</span>
            </div>

            {/* Headline */}
            <div className="lh-beat-host relative pt-2">
              <h1
                id="community-hero-heading"
                className="font-handwriting text-5xl sm:text-6xl lg:text-[68px] font-black leading-[1.05] tracking-tight text-[#0f2e21]"
              >
                <span className="lh-rise block" style={vars({ '--d': '80ms' })}>{t.titleLead}</span>
                <span className="lh-rise block" style={vars({ '--d': '180ms' })}>
                  <span className="relative inline-block text-[#0b3c29]">
                    {t.titleHighlight}
                    <span aria-hidden className="absolute -right-10 top-2 rotate-12 text-3xl sm:text-4xl font-normal text-pink-500">
                      <span className="lh-pop inline-block" style={vars({ '--d': '1000ms' })}>
                        <span className="lh-beat inline-block">♡</span>
                      </span>
                    </span>
                    {/* SVG Hand-drawn Underline - Solid Theme Color */}
                    <svg
                      aria-hidden
                      className="absolute -bottom-2 left-0 h-2.5 w-[95%] text-emerald-500"
                      viewBox="0 0 160 15"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <path
                        className="lh-draw"
                        pathLength={1}
                        style={vars({ '--d': '700ms' })}
                        d="M2 5 C40 2, 120 8, 158 4"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path
                        className="lh-draw"
                        pathLength={1}
                        style={vars({ '--d': '900ms' })}
                        d="M10 11 C50 8, 110 13, 150 10"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        opacity="0.8"
                      />
                    </svg>
                  </span>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p
              className="lh-rise max-w-md pt-2 text-sm sm:text-[15px] font-medium leading-relaxed text-neutral-600"
              style={vars({ '--d': '280ms' })}
            >
              {t.description}
            </p>

            {/* Buttons */}
            <div
              className="lh-rise flex flex-wrap items-center gap-4 pt-2"
              style={vars({ '--d': '360ms' })}
            >
              <Magnetic className="max-sm:flex-1">
                <Link
                  href="#join"
                  className="lh-shine group inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#093828] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition-all hover:bg-[#06291d] hover:shadow-xl hover:shadow-emerald-950/30 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                  <span>{t.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>

              <Magnetic className="max-sm:flex-1">
                <button
                  type="button"
                  onClick={onPlayClick}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-neutral-200 bg-white/90 px-4 py-3 text-sm font-bold text-neutral-800 shadow-sm backdrop-blur transition-all hover:border-emerald-300 hover:bg-white hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 transition-colors duration-300 group-hover:bg-emerald-800 group-hover:text-white">
                    <span
                      aria-hidden
                      className="lh-ping absolute inset-0 rounded-full bg-emerald-300/60"
                      style={vars({ '--n': 2, '--d': '1400ms' })}
                    />
                    <Play className="relative ml-0.5 h-3 w-3 fill-current" />
                  </span>
                  <span>{t.ctaSecondary}</span>
                </button>
              </Magnetic>
            </div>

            {/* Avatars & Stats */}
            <div
              className="lh-rise group flex items-center gap-3 pt-6 border-t border-emerald-900/10 w-fit pr-8"
              style={vars({ '--d': '440ms' })}
            >
              <div className="flex items-center">
                {AVATAR_SRCS.map((src, i) => (
                  <img
                    key={src}
                    className="relative -ml-2 inline-block h-8 w-8 rounded-full object-cover ring-2 ring-white transition-all duration-300 first:ml-0 hover:z-10 hover:-translate-y-1 hover:scale-110 group-hover:ml-0.5 group-hover:first:ml-0"
                    src={src}
                    alt={`${t.avatarAlt} ${i + 1}`}
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                ))}
              </div>
              <div className="text-[11px] leading-snug">
                <span className="block font-bold text-neutral-900">
                  {t.statsMembers}
                </span>
                <span className="block text-neutral-500 font-medium">{t.statsDesc}</span>
              </div>
            </div>

          </div>

          {/* ============ RIGHT: MASCOTS (col-span-7) ============ */}
          <div className="relative flex items-center justify-center lg:col-span-7 pt-24 pb-4 sm:pt-20 lg:py-0">

            <div className="relative w-full max-w-[600px] flex flex-col md:flex-row items-center justify-center">

              {/* Floating Text Doodle */}
              <div
                className="lh-par absolute -top-24 left-2 sm:-top-16 sm:left-8 lg:-top-8 lg:-left-4 z-30"
                style={vars({ '--k': 16 })}
              >
                <div className="-rotate-6 transition-transform duration-300 hover:rotate-0">
                  <div
                    className="lh-rise font-handwriting leading-tight text-[#0b3c29] select-none"
                    style={vars({ '--d': '600ms' })}
                  >
                    <span className="block text-sm sm:text-base font-bold whitespace-pre-line text-center">
                      {t.floatingText}
                    </span>
                    <svg
                      aria-hidden
                      className="mx-auto mt-1 h-6 w-6 sm:h-8 sm:w-8 text-emerald-700"
                      viewBox="0 0 50 50"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path className="lh-draw" pathLength={1} style={vars({ '--d': '1000ms' })} d="M10 10 Q 25 35 40 45" strokeLinecap="round" />
                      <path className="lh-draw" pathLength={1} style={vars({ '--d': '1500ms' })} d="M30 45 L40 45 L38 35" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* GAMBAR MASCOT GROUP */}
              <div
                ref={stageRef}
                className="lh-rise lh-par relative z-20 w-full"
                style={vars({ '--k': -10, '--d': '150ms' })}
              >
                <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 w-[90%] -translate-x-1/2 -translate-y-1/2">
                  <div className="lh-glow aspect-square w-full rounded-full" />
                </div>

                <div className="lh-persp relative" onPointerMove={onTiltMove} onPointerLeave={onTiltLeave}>
                  <div ref={tiltRef} className="lh-tilt">
                    <div ref={bounceRef}>
                      <button
                        type="button"
                        onClick={burst}
                        aria-label={t.mascotAlt}
                        className="block w-full cursor-pointer touch-manipulation rounded-[2rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4"
                      >
                        <img
                          src={mascotGroupImage}
                          alt={t.mascotAlt}
                          decoding="async"
                          draggable={false}
                          className="relative z-20 w-full h-auto object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </button>
                    </div>
                  </div>
                </div>

                {bursts.map((b) => (
                  <span
                    key={b.id}
                    aria-hidden
                    className={`lh-heart pointer-events-none absolute z-40 text-2xl ${b.color}`}
                    style={vars({
                      left: b.x,
                      top: b.y,
                      '--dx': `${b.dx}px`,
                      '--dy': `${b.dy}px`,
                      '--rot': `${b.rot}deg`,
                      '--s': b.s,
                    })}
                    onAnimationEnd={() => setBursts((cur) => cur.filter((x) => x.id !== b.id))}
                  >
                    {b.glyph}
                  </span>
                ))}
              </div>

              {/* Teks Signboard (mobile: di bawah gambar, md+: menempel di kanan-bawah) */}
              <div
                className="lh-par relative z-30 mt-6 w-full max-w-xs md:absolute md:bottom-10 md:-right-6 md:mt-0 md:w-auto md:max-w-none lg:-right-10"
                style={vars({ '--k': -18 })}
              >
                <div className="rotate-3">
                  <div className="lh-rise" style={vars({ '--d': '500ms' })}>
                    <div
                      ref={signRef}
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse') swingSign();
                      }}
                      onClick={swingSign}
                      style={{ transformOrigin: '90% 0' }}
                      className="lh-wood relative cursor-pointer font-handwriting leading-tight text-white select-none drop-shadow-md bg-[#8B5A2B] p-4 rounded-lg border-2 border-[#5C3A21] shadow-xl"
                    >
                      <span aria-hidden className="absolute left-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#5C3A21] shadow-inner" />
                      <span aria-hidden className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#5C3A21] shadow-inner" />
                      <ul className="m-0 list-none p-0">
                        {signRows.map((row, i) => (
                          <li
                            key={i}
                            className="block text-sm font-bold border-b border-white/20 pb-1 mb-1 transition-all duration-300 hover:translate-x-1 hover:border-white/50"
                          >
                            {row}
                          </li>
                        ))}
                        <li className="block text-sm font-bold transition-all duration-300 hover:translate-x-1">
                          {t.signboardLast}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}

/* Tombol "magnetik": sedikit tertarik ke arah kursor (mouse saja). */
function Magnetic({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse' || !motionOK()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.2;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
