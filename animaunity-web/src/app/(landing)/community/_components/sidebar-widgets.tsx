'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { 
  PawPrint, 
  ArrowRight, 
  CheckCircle2,
  Check,
  Clock
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import type { SidebarWidgetsDictionary } from './sidebar-widgets.dictionary';

type EventId = keyof SidebarWidgetsDictionary['events'];

const UPCOMING_EVENTS: { id: EventId; date: string; time: string }[] = [
  { id: 'webinar', date: '12', time: '10:00 - 12:00 WIB' },
  { id: 'shelterVisit', date: '18', time: '08:00 - 11:00 WIB' },
  { id: 'donationDrive', date: '26', time: '09:00 - 15:00 WIB' },
];

/**
 * Motion hanya sebagai respons atas aksi: status join (ikon centang), ketuk mascot
 * (hati melayang), dan parallax saat pointer bergerak di banner.
 * Semua dimatikan untuk prefers-reduced-motion. Prefix `sw-` agar tidak bentrok.
 */
const WIDGET_STYLES = `
@keyframes sw-check {
  from { opacity: 0; transform: scale(.3) rotate(-30deg); }
  to { opacity: 1; transform: none; }
}
@keyframes sw-rise {
  0% { opacity: 0; transform: translate(0, 0) scale(.5); }
  15% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--dx), -64px) scale(1.25); }
}
.sw-check { animation: sw-check .3s cubic-bezier(.34, 1.56, .64, 1) both; }
.sw-rise { animation: sw-rise 1.1s ease-out both; }
.sw-parallax {
  transform: translate3d(calc(var(--px, 0) * 8px), calc(var(--py, 0) * 5px), 0);
  transition: transform .3s ease-out;
  will-change: transform;
}
.sw-parallax-rev {
  transform: translate3d(calc(var(--px, 0) * -6px), calc(var(--py, 0) * -4px), 0);
  transition: transform .3s ease-out;
}
.sw-scroll { scrollbar-width: thin; scrollbar-color: #e5e5e5 transparent; }
@media (prefers-reduced-motion: reduce) {
  .sw-check, .sw-rise { animation: none; }
  .sw-parallax, .sw-parallax-rev { transform: none; transition: none; }
}
`;

/** Gambar dengan skeleton + fade-in. Parent harus `relative`. */
function FadeImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && (
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-neutral-200/60"
        />
      )}
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}

export function SidebarWidgets() {
  const { dictionary } = useLocale();
  const t = dictionary.communitySidebarWidgets;

  // Key opsional: tambahkan `joined` ke dictionary agar label status ini ikut ter-lokalisasi.
  const joinedLabel = (t as unknown as { joined?: string }).joined ?? 'Joined';

  const impactMascotUrl = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/d8364629-7e2f-4ecc-94ad-054294342fca.png";
  const dummyCoverUrl = "https://images.unsplash.com/photo-1541364983171-a8ba01e95cb2?q=80&w=500&auto=format&fit=crop";

  const [joinedGroup, setJoinedGroup] = useState(false);
  const [joinedEvents, setJoinedEvents] = useState<Set<EventId>>(() => new Set());
  const [floaters, setFloaters] = useState<{ id: number; dx: number; size: number }[]>([]);

  const impactRef = useRef<HTMLDivElement>(null);
  const floaterId = useRef(0);
  const floaterTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timers = floaterTimers.current;
    return () => timers.forEach(clearTimeout);
  }, []);

  const toggleEvent = (id: EventId) => {
    setJoinedEvents((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Ketuk mascot → hati kecil melayang naik.
  const handleMascotClick = () => {
    const id = ++floaterId.current;
    setFloaters((prev) => [
      ...prev.slice(-5),
      {
        id,
        dx: Math.round(Math.random() * 50 - 25),
        size: 14 + Math.round(Math.random() * 10),
      },
    ]);
    floaterTimers.current.push(
      setTimeout(() => setFloaters((prev) => prev.filter((f) => f.id !== id)), 1100),
    );
  };

  const handleImpactMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = impactRef.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--px', ((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    el.style.setProperty('--py', ((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };

  const handleImpactLeave = () => {
    const el = impactRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  return (
    <aside className="hidden lg:col-span-3 lg:block space-y-6">
      <style>{WIDGET_STYLES}</style>

      {/* Scroll container: tetap bisa dijangkau di layar pendek. Padding/margin negatif menjaga bayangan kartu tidak terpotong. */}
      <div className="sw-scroll sticky top-4 -mx-2 -mb-3 -mt-2 max-h-[calc(100vh-1rem)] space-y-6 overflow-y-auto overscroll-contain px-2 pb-3 pt-2">
        
        {/* ================= FEATURED COMMUNITY WIDGET ================= */}
        <div className="group rounded-[2rem] border border-neutral-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-emerald-100 hover:shadow-md">
          {/* Header */}
          <div className="mb-4 flex items-center gap-2">
            <PawPrint className="h-5 w-5 text-emerald-700 transition-transform group-hover:scale-110" />
            <h3 className="font-bold text-[#093828]">{t.featuredHeading}</h3>
          </div>
          
          {/* Cover Image */}
          <div className="relative mb-4 h-32 w-full overflow-hidden rounded-2xl bg-neutral-100">
            <FadeImage
              src={dummyCoverUrl}
              alt={t.coverAlt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
            />
            {/* Active Badge */}
            <div className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-emerald-700 shadow-sm backdrop-blur">
              <CheckCircle2 className="h-3 w-3 fill-emerald-100 text-emerald-600" /> 
              {t.activeBadge}
            </div>
          </div>
          
          {/* Details */}
          <h4 className="mb-1.5 text-[15px] font-bold leading-snug text-[#093828] transition-colors group-hover:text-emerald-700">
            {t.featuredName}
          </h4>
          <p className="mb-5 text-[12px] font-medium leading-relaxed text-neutral-500">
            {t.featuredDescription}
          </p>
          
          {/* Footer: Members & CTA */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="group/members flex shrink-0 items-center gap-2.5">
              {/* Avatar stack: merenggang saat di-hover */}
              <div className="flex shrink-0 -space-x-2 transition-all duration-300 group-hover/members:-space-x-0.5">
                <img className="relative h-7 w-7 shrink-0 rounded-full bg-neutral-200 object-cover ring-2 ring-white transition-transform duration-200 hover:z-10 hover:-translate-y-0.5 motion-reduce:transform-none" loading="lazy" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt={`${t.memberAlt} 1`} />
                <img className="relative h-7 w-7 shrink-0 rounded-full bg-neutral-200 object-cover ring-2 ring-white transition-transform duration-200 hover:z-10 hover:-translate-y-0.5 motion-reduce:transform-none" loading="lazy" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" alt={`${t.memberAlt} 2`} />
                <img className="relative h-7 w-7 shrink-0 rounded-full bg-neutral-200 object-cover ring-2 ring-white transition-transform duration-200 hover:z-10 hover:-translate-y-0.5 motion-reduce:transform-none" loading="lazy" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" alt={`${t.memberAlt} 3`} />
              </div>
              <div className="shrink-0 text-[10px] leading-tight">
                <span className="block text-[11px] font-bold text-neutral-900">1.2K</span>
                <span className="block font-medium text-neutral-500">{t.members}</span>
              </div>
            </div>
            <button
              type="button"
              aria-pressed={joinedGroup}
              onClick={() => setJoinedGroup((v) => !v)}
              className={`group/join flex w-full sm:w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-95 ${
                joinedGroup
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100'
                  : 'bg-[#093828] text-white shadow-md shadow-emerald-900/20 hover:-translate-y-0.5 hover:bg-[#06291d]'
              }`}
            >
              {joinedGroup ? joinedLabel : t.joinGroup}
              {joinedGroup ? (
                <Check key="joined" className="sw-check h-3 w-3 shrink-0" strokeWidth={3} />
              ) : (
                <ArrowRight className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover/join:translate-x-0.5 motion-reduce:transform-none" />
              )}
            </button>
          </div>

        </div>

        {/* ================= UPCOMING EVENTS WIDGET ================= */}
        <div className="rounded-[2rem] border border-neutral-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-emerald-100 hover:shadow-md">
          {/* Header */}
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PawPrint className="h-5 w-5 text-emerald-700" />
              <h3 className="font-bold text-[#093828]">{t.eventsHeading}</h3>
            </div>
            <Link href="#events" className="group/all flex items-center gap-1 rounded-md text-[11px] font-bold text-emerald-700 transition-transform hover:translate-x-0.5 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60">
              {t.viewAll} <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover/all:translate-x-0.5 motion-reduce:transform-none" />
            </Link>
          </div>

          {/* Events List */}
          <div className="space-y-1">
            {UPCOMING_EVENTS.map((event, idx) => {
              const isJoined = joinedEvents.has(event.id);
              const copy = t.events[event.id];
              return (
                <div 
                  key={event.id} 
                  className={`group/event flex items-center gap-3 rounded-xl p-2 -mx-2 transition-colors ${
                    isJoined ? 'bg-emerald-50/50 hover:bg-emerald-50' : 'hover:bg-neutral-50'
                  } ${
                    idx !== UPCOMING_EVENTS.length - 1 ? 'border-b border-neutral-50 hover:border-transparent' : ''
                  }`}
                >
                  {/* Date Box */}
                  <div className="relative shrink-0">
                    <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100/50 bg-[#f0f7ff] text-[#2563eb] transition-transform group-hover/event:scale-105 motion-reduce:transform-none">
                      <span className="text-[9px] font-bold uppercase tracking-wider">{copy.month}</span>
                      <span className="text-lg font-black leading-none">{event.date}</span>
                    </div>
                    {isJoined && (
                      <span
                        key="badge"
                        aria-hidden="true"
                        className="sw-check absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white ring-2 ring-white"
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                      </span>
                    )}
                  </div>
                  
                  {/* Details */}
                  <div className="min-w-0 flex-1 py-0.5">
                    <h4 title={copy.title} className="mb-0.5 truncate text-xs font-bold text-[#093828] transition-colors group-hover/event:text-emerald-700">{copy.title}</h4>
                    <p title={copy.subtitle} className="truncate text-[11px] font-semibold text-neutral-600">{copy.subtitle}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[10px] font-medium text-neutral-400">
                      <Clock className="h-2.5 w-2.5 shrink-0" />
                      {event.time}
                    </p>
                  </div>
                  
                  {/* Action */}
                  <button
                    type="button"
                    aria-pressed={isJoined}
                    onClick={() => toggleEvent(event.id)}
                    className={`flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-95 ${
                      isJoined
                        ? 'bg-white text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-50'
                        : 'bg-[#093828] text-white shadow-sm hover:-translate-y-0.5 hover:bg-[#06291d]'
                    }`}
                  >
                    {isJoined ? joinedLabel : t.join}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= IMPACT QUOTE BANNER ================= */}
        <div
          ref={impactRef}
          onPointerMove={handleImpactMove}
          onPointerLeave={handleImpactLeave}
          className="group relative overflow-hidden rounded-[2rem] border border-pink-100 bg-gradient-to-br from-[#fdf2f8] to-[#fff7ed] p-6 shadow-sm transition-all hover:shadow-md"
        >
          
          <div className="relative z-10 w-2/3 pt-2">
            <span className="absolute -left-1 -top-3 font-serif text-4xl font-black text-emerald-800/20 transition-transform group-hover:-rotate-12 motion-reduce:transform-none">&quot;</span>
            <h4 className="-rotate-3 pl-2 font-handwriting text-[22px] font-black leading-[1.1] text-[#0f2e21] transition-transform group-hover:scale-105 motion-reduce:transform-none">
              {t.impactLine1}<br/>{t.impactLine2}
            </h4>
            <div className="sw-parallax-rev mt-3 flex gap-2 pl-3">
              <span className="rotate-12 text-sm text-pink-400 transition-transform group-hover:scale-125 motion-reduce:transform-none">♡</span>
              <span className="-rotate-12 text-lg text-pink-400 delay-75 transition-transform group-hover:scale-125 motion-reduce:transform-none">♡</span>
            </div>
          </div>

          {/* Mascot: ikut bergeser mengikuti pointer; ketuk untuk memunculkan hati melayang */}
          <button
            type="button"
            onClick={handleMascotClick}
            className="absolute -bottom-2 -right-2 z-10 block cursor-pointer rounded-2xl outline-none transition-transform focus-visible:ring-2 focus-visible:ring-pink-300 active:scale-95 motion-reduce:transform-none"
          >
            <span className="sw-parallax block">
              <img 
                src={impactMascotUrl}
                alt={t.impactMascotAlt}
                draggable={false}
                loading="lazy"
                decoding="async"
                className="w-28 select-none object-contain drop-shadow-xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 motion-reduce:transform-none" 
              />
            </span>
          </button>

          {/* Hati melayang (dekoratif) */}
          <span aria-hidden="true" className="pointer-events-none absolute bottom-20 right-12 z-20">
            {floaters.map((f) => (
              <span
                key={f.id}
                className="sw-rise absolute bottom-0 left-0 text-pink-400"
                style={{ ['--dx' as string]: `${f.dx}px`, fontSize: f.size }}
              >
                ♡
              </span>
            ))}
          </span>
          
        </div>

      </div>
    </aside>
  );
}
