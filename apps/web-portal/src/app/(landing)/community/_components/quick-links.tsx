'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  MessageSquare,
  BookOpen,
  Heart,
  CalendarDays,
  ArrowRight,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import type { QuickLinksDictionary } from './quick-links.dictionary';

/* ═══════════════════════════════════════════════════════════════
   REDESIGN NOTES
   • Teks tetap dari dictionary.communityQuickLinks; tanpa dependency baru.
   • Momen utama: glow tepi kartu yang mengikuti kursor di seluruh panel,
     berwarna sesuai aksen tiap kartu (emerald / pink / blue / orange / purple).
   • Kartu muncul bertahap sekali saat section terlihat (bukan saat load).
   • Mobile: kartu jadi baris ringkas (ikon · teks · panah) agar tidak panjang.
   • Menghormati prefers-reduced-motion & keyboard focus.
═══════════════════════════════════════════════════════════════ */

type QuickLinkId = keyof QuickLinksDictionary['items'];

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;
const vars = (v: CSSVars): React.CSSProperties => v;

const motionOK = () =>
  typeof window !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* useLayoutEffect aman untuk SSR: state "pending" harus terpasang sebelum paint pertama. */
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const clamp = (n: number) => Math.max(-1, Math.min(1, n));

const QUICK_LINKS: {
  id: QuickLinkId;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  href: string;
  /** RGB aksen untuk glow (selaras dengan iconColor) */
  accent: string;
}[] = [
  { id: 'groups', icon: Users, iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', href: '#groups', accent: '16,185,129' },
  { id: 'stories', icon: MessageSquare, iconBg: 'bg-pink-100', iconColor: 'text-pink-500', href: '#stories', accent: '236,72,153' },
  { id: 'advice', icon: BookOpen, iconBg: 'bg-blue-100', iconColor: 'text-blue-500', href: '#advice', accent: '59,130,246' },
  { id: 'support', icon: Heart, iconBg: 'bg-orange-100', iconColor: 'text-orange-500', href: '#support', accent: '249,115,22' },
  { id: 'events', icon: CalendarDays, iconBg: 'bg-purple-100', iconColor: 'text-purple-600', href: '#events', accent: '147,51,234' },
];

const QL_CSS = `
.lq-root{--lq-ease:cubic-bezier(.22,1,.36,1)}

/* ── Reveal bertahap (sekali, saat section masuk viewport) ── */
@keyframes lq-rise{from{opacity:0;transform:translate3d(0,16px,0)}to{opacity:1;transform:translate3d(0,0,0)}}
.lq-hidden .lq-card{opacity:0}
.lq-in .lq-card{animation:lq-rise .7s var(--lq-ease) backwards;animation-delay:calc(var(--i,0) * 70ms)}

/* ── Kartu: glow tepi (::before) + isi (::after) mengikuti kursor ── */
.lq-card{position:relative;isolation:isolate;-webkit-tap-highlight-color:transparent}
.lq-card::before{content:"";position:absolute;inset:-1px;padding:1px;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .35s ease;
  background:radial-gradient(260px circle at var(--x,50%) var(--y,0%),rgba(var(--accent),.65),transparent 65%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
.lq-card::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .35s ease;
  background:radial-gradient(320px circle at var(--x,50%) var(--y,0%),rgba(var(--accent),.12),transparent 65%)}
[data-lq-on] .lq-card::before,.lq-card:focus-visible::before{opacity:1}
.lq-card:active::after,.lq-card:focus-visible::after{opacity:1}
@media (hover:hover){
  .lq-card:hover::after{opacity:1}
  .lq-card:hover .lq-icon{translate:calc(var(--nx,0) * 4px) calc(var(--ny,0) * 4px);rotate:-6deg}
}

@media print{.lq-hidden .lq-card{opacity:1}}
@media (prefers-reduced-motion:reduce){
  .lq-root *{animation-duration:.001ms !important;animation-delay:0ms !important;transition-duration:.001ms !important}
  .lq-card:hover .lq-icon{translate:none;rotate:none}
}
`;

export function QuickLinks() {
  const { dictionary } = useLocale();
  const t = dictionary.communityQuickLinks;

  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [pending, setPending] = useState(false);
  const [revealed, setRevealed] = useState(false);

  /* ── Reveal: sembunyikan kartu sebelum paint, lalu munculkan saat terlihat ── */
  useIsoLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el || !motionOK() || typeof IntersectionObserver === 'undefined') return;
    setPending(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* ── Glow mengikuti kursor: variabel CSS per kartu, tanpa re-render React ── */
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    let raf = 0;
    const pt = { x: 0, y: 0 };

    const paint = () => {
      raf = 0;
      const calm = !motionOK();
      panel.querySelectorAll<HTMLElement>('[data-lq-card]').forEach((card) => {
        const r = card.getBoundingClientRect();
        const x = pt.x - r.left;
        const y = pt.y - r.top;
        card.style.setProperty('--x', `${x.toFixed(0)}px`);
        card.style.setProperty('--y', `${y.toFixed(0)}px`);
        card.style.setProperty('--nx', calm ? '0' : clamp((x / r.width - 0.5) * 2).toFixed(2));
        card.style.setProperty('--ny', calm ? '0' : clamp((y / r.height - 0.5) * 2).toFixed(2));
      });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pt.x = e.clientX;
      pt.y = e.clientY;
      panel.setAttribute('data-lq-on', '');
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => panel.removeAttribute('data-lq-on');

    /* Touch/pen: titik sentuh menjadi pusat glow saat kartu ditekan */
    const onDown = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('[data-lq-card]');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', `${(e.clientX - r.left).toFixed(0)}px`);
      card.style.setProperty('--y', `${(e.clientY - r.top).toFixed(0)}px`);
    };

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (fine) {
      panel.addEventListener('pointermove', onMove, { passive: true });
      panel.addEventListener('pointerleave', onLeave);
    }
    panel.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      panel.removeEventListener('pointermove', onMove);
      panel.removeEventListener('pointerleave', onLeave);
      panel.removeEventListener('pointerdown', onDown);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`lq-root relative z-20 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 -mt-16 lg:-mt-24 mb-12 ${
        revealed ? 'lq-in' : pending ? 'lq-hidden' : ''
      }`}
    >
      <style dangerouslySetInnerHTML={{ __html: QL_CSS }} />

      {/* Container utama dengan background putih dan border melengkung halus */}
      <div ref={panelRef} className="rounded-[2rem] bg-white p-4 shadow-xl shadow-emerald-900/5 lg:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {QUICK_LINKS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                data-lq-card
                style={vars({ '--accent': item.accent, '--i': index })}
                className="lq-card group flex flex-row items-center gap-4 rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-md active:scale-[0.97] active:bg-neutral-50 active:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:flex-col sm:items-stretch sm:gap-0 sm:p-6"
              >
                {/* Icon Container */}
                <div
                  className={`lq-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-active:scale-95 sm:mb-5 ${item.iconBg}`}
                >
                  <Icon className={`h-6 w-6 ${item.iconColor}`} />
                </div>

                {/* Title & Description */}
                <div className="min-w-0 flex-1 sm:flex sm:flex-col">
                  <h3 className="mb-1 text-base font-bold text-[#0b3c29] sm:mb-2">
                    {t.items[item.id].title}
                  </h3>
                  <p className="flex-grow text-[13px] font-medium leading-relaxed text-neutral-500 sm:mb-6">
                    {t.items[item.id].description}
                  </p>
                </div>

                {/* Arrow Action */}
                <div className="shrink-0 sm:mt-auto">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50/60 transition-colors duration-300 group-hover:border-emerald-600 group-hover:bg-emerald-600">
                    <ArrowRight className="h-4 w-4 text-emerald-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-white group-active:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
