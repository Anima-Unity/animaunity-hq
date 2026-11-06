'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react';
import Link from 'next/link';
import { ClipboardList, ShieldCheck, Stethoscope } from 'lucide-react';

const LUNA_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/1251e1b7-e981-47d7-a692-d3cb959b471c.png';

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

const vars = (o: Record<string, string | number>) => o as CSSProperties;

const SPOT_MASK =
  'radial-gradient(260px circle at var(--mx) var(--my), #000 0%, transparent 100%)';

const NODES = [
  { key: 'klinik', label: 'Klinik', Icon: Stethoscope, angle: 0 },
  { key: 'rekam', label: 'Rekam Medis', Icon: ClipboardList, angle: 120 },
  { key: 'shelter', label: 'Verifikasi Shelter', Icon: ShieldCheck, angle: 240 },
] as const;

const TONES = ['rgba(45,212,191,.40)', 'rgba(34,211,238,.38)', 'rgba(251,191,36,.38)'];

const CSS = `
.lgl-panel{--mx:50%;--my:40%;--px:0;--py:0}
.lgl-spot{opacity:0;transition:opacity .5s ease}
.lgl-panel[data-active='true'] .lgl-spot{opacity:1}
.lgl-par{translate:calc(var(--px) * var(--kx,0px)) calc(var(--py) * var(--ky,0px));transition:translate .5s ease-out}
@keyframes lgl-in{from{opacity:0;transform:translateY(var(--fy,14px))}to{opacity:1;transform:none}}
.lgl-rv{animation:lgl-in .8s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:var(--d,0ms)}
@keyframes lgl-spin{to{transform:rotate(360deg)}}
.lgl-orbit{animation:lgl-spin 48s linear infinite}
.lgl-counter{animation:lgl-spin 48s linear infinite reverse}
.lgl-spin-rev{animation:lgl-spin 70s linear infinite reverse}
.lgl-stage:hover .lgl-orbit,
.lgl-stage:hover .lgl-counter,
.lgl-stage:hover .lgl-spin-rev{animation-play-state:paused}
@keyframes lgl-float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8px) rotate(.6deg)}}
.lgl-float{animation:lgl-float 6s ease-in-out infinite}
@keyframes lgl-poke{0%{transform:translateY(0) scale(1)}28%{transform:translateY(-14px) scale(.97,1.05)}58%{transform:translateY(0) scale(1.05,.94)}80%{transform:scale(.99,1.02)}100%{transform:scale(1)}}
.lgl-poke{transform-origin:50% 100%;animation:lgl-poke .65s ease-out}
.lgl-halo{opacity:0;transition:opacity .6s ease,transform .6s ease}
.lgl-halo-base{opacity:.9}
.lgl-stage[data-petting='true'] .lgl-halo-base{opacity:1;transform:scale(1.08)}
.lgl-stage[data-tone='0'] .lgl-halo-0,
.lgl-stage[data-tone='1'] .lgl-halo-1,
.lgl-stage[data-tone='2'] .lgl-halo-2{opacity:1;transform:scale(1.08)}
@keyframes lgl-heart{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(var(--r)) scale(1)}}
.lgl-heart{position:absolute;left:var(--x);top:var(--y);animation:lgl-heart 1s cubic-bezier(.2,.8,.3,1) forwards;will-change:transform,opacity}
@media (prefers-reduced-motion: reduce){
  .lgl-rv,.lgl-orbit,.lgl-counter,.lgl-spin-rev,.lgl-float,.lgl-poke{animation:none!important}
  .lgl-par,.lgl-spot,.lgl-halo{transition:none!important}
  .lgl-par{translate:none!important}
  .lgl-heart{display:none}
}
`;

// Komponen Internal (Tidak di-export)
function AuthBrandPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const lunaRef = useRef<HTMLDivElement>(null);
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

  const handlePointerMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const el = panelRef.current;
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
    const el = panelRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.dataset.active = 'false';
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  }, []);

  const petLuna = (e: ReactMouseEvent<HTMLDivElement>) => {
    const luna = lunaRef.current;
    if (luna) {
      luna.classList.remove('lgl-poke');
      void luna.offsetWidth; 
      luna.classList.add('lgl-poke');
    }
    const panel = panelRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const batch: HeartParticle[] = Array.from({ length: 7 }, () => ({
      id: ++idRef.current,
      x,
      y,
      dx: (Math.random() - 0.5) * 130,
      dy: -(40 + Math.random() * 100),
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

  return (
    <div
      ref={panelRef}
      data-active="false"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="lgl-panel relative isolate hidden select-none flex-col justify-between overflow-hidden border-r border-emerald-900/60 bg-gradient-to-br from-[#0a3a28] via-[#083827] to-[#05291c] p-12 text-emerald-50 lg:flex"
    >
      <style>{CSS}</style>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#14A068_0.75px,transparent_0.75px)] [background-size:16px_16px] opacity-25"
      />
      <div
        aria-hidden
        className="lgl-par pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl"
        style={vars({ '--kx': '-20px', '--ky': '-14px' })}
      />
      <div
        aria-hidden
        className="lgl-par pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-teal-400/15 blur-3xl"
        style={vars({ '--kx': '18px', '--ky': '12px' })}
      />
      <div
        aria-hidden
        className="lgl-spot pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(52,211,153,.75) 1.2px, transparent 1.2px)',
          backgroundSize: '16px 16px',
          WebkitMaskImage: SPOT_MASK,
          maskImage: SPOT_MASK,
        }}
      />
      <div
        aria-hidden
        className="lgl-spot pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx) var(--my), rgba(20,160,104,.22), transparent 70%)',
        }}
      />
      <div className="lgl-rv relative z-10" style={vars({ '--d': '0ms' })}>
        <Link
          href="/"
          className="group inline-flex items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#083827]"
        >
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/10 text-lg shadow-lg shadow-black/10 backdrop-blur transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
            🐾
          </span>
          <span>
            <span className="block text-xl font-bold tracking-tight text-white">AnimaUnity</span>
            <span className="mt-0.5 block text-xs text-emerald-100/60">
              Management Portal Ecosystem
            </span>
          </span>
        </Link>
      </div>
      <div className="relative z-10 grid min-h-0 flex-1 place-items-center py-6">
        <div
          data-tone={tone ?? 'none'}
          data-petting={petting}
          className="lgl-stage lgl-rv relative aspect-square w-[min(100%,19rem,36vh)] xl:w-[min(100%,22rem,40vh)]"
          style={vars({ '--d': '250ms', '--fy': '24px' })}
        >
          <div
            aria-hidden
            className="lgl-halo lgl-halo-base pointer-events-none absolute -inset-6 rounded-full"
            style={{
              background:
                'radial-gradient(closest-side, rgba(255,255,255,.22), rgba(16,185,129,.20) 55%, transparent 75%)',
            }}
          />
          {TONES.map((c, i) => (
            <div
              key={i}
              aria-hidden
              className={`lgl-halo lgl-halo-${i} pointer-events-none absolute -inset-6 rounded-full`}
              style={{ background: `radial-gradient(closest-side, ${c}, transparent 75%)` }}
            />
          ))}
          <div
            aria-hidden
            className="lgl-spin-rev pointer-events-none absolute inset-[9%] rounded-full border border-dashed border-emerald-300/20"
          />
          <div className="lgl-orbit absolute inset-0 rounded-full border border-emerald-300/25">
            {NODES.map(({ key, label, Icon, angle }, i) => (
              <div key={key} className="absolute inset-0" style={{ rotate: `${angle}deg` }}>
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                  <div className="lgl-counter" style={{ rotate: `${-angle}deg` }}>
                    <div
                      role="img"
                      aria-label={label}
                      onPointerEnter={() => setTone(i)}
                      onPointerLeave={() => setTone(null)}
                      className="group relative grid h-11 w-11 cursor-default place-items-center rounded-2xl border border-emerald-300/30 bg-white/10 text-emerald-200 shadow-lg shadow-black/10 backdrop-blur transition-all duration-300 hover:scale-110 hover:border-emerald-200/60 hover:bg-[#14A068] hover:text-white"
                    >
                      <Icon className="h-5 w-5" />
                      <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#05291c]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-50 opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
                        {label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <div
              ref={lunaRef}
              onClick={petLuna}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setPetting(true)}
              onPointerLeave={() => setPetting(false)}
              className="lgl-par w-[58%] cursor-pointer"
              style={vars({ '--kx': '-12px', '--ky': '-8px' })}
            >
              <div className="lgl-float">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={LUNA_IMAGE}
                  alt="Luna, maskot AnimaUnity"
                  draggable={false}
                  decoding="async"
                  className="h-auto w-full object-contain drop-shadow-2xl transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="lgl-rv relative z-10 max-w-md space-y-4"
        style={vars({ '--d': '450ms' })}
      >
        <blockquote className="border-l-2 border-[#14A068] pl-4 text-lg font-medium leading-relaxed text-white xl:text-xl">
          &ldquo;Sistem terintegrasi untuk manajemen klinik, antrean rekam medis dokter hewan, dan verifikasi shelter terpusat.&rdquo;
        </blockquote>
        <p className="pl-4 text-sm text-emerald-100/70">Enterprise Backoffice & Vet Operations</p>
      </div>
      <div
        className="lgl-rv relative z-10 mt-8 text-xs text-emerald-100/40"
        style={vars({ '--d': '600ms' })}
      >
        &copy; 2026 AnimaUnity Platform. All rights reserved.
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {hearts.map((h) => (
          <span
            key={h.id}
            className={`lgl-heart font-sans leading-none ${h.tone ? 'text-rose-400' : 'text-rose-300'}`}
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
  );
}

// Layout Utama yang Di-export (Memanggil AuthBrandPanel)
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background">
      {/* Panel Kiri (Visual Brand) */}
      <AuthBrandPanel />

      {/* Area Form Login / Register */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-6">{children}</div>
      </div>
    </main>
  );
}
