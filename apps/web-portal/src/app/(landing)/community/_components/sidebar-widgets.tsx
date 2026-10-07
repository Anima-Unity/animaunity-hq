'use client';

import React from 'react';
import Link from 'next/link';
import { 
  PawPrint, 
  ArrowRight, 
  CheckCircle2
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import type { SidebarWidgetsDictionary } from './sidebar-widgets.dictionary';

type EventId = keyof SidebarWidgetsDictionary['events'];

const UPCOMING_EVENTS: { id: EventId; date: string; time: string }[] = [
  { id: 'webinar', date: '12', time: '10:00 - 12:00 WIB' },
  { id: 'shelterVisit', date: '18', time: '08:00 - 11:00 WIB' },
  { id: 'donationDrive', date: '26', time: '09:00 - 15:00 WIB' },
];

export function SidebarWidgets() {
  const { dictionary } = useLocale();
  const t = dictionary.communitySidebarWidgets;

  const impactMascotUrl = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/d8364629-7e2f-4ecc-94ad-054294342fca.png";
  const dummyCoverUrl = "https://images.unsplash.com/photo-1541364983171-a8ba01e95cb2?q=80&w=500&auto=format&fit=crop";

  return (
    <aside className="hidden lg:col-span-3 lg:block space-y-6">
      <div className="sticky top-6 space-y-6">
        
        {/* ================= FEATURED COMMUNITY WIDGET ================= */}
        <div className="group rounded-[2rem] border border-neutral-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-emerald-100 hover:shadow-md">
          {/* Header */}
          <div className="mb-4 flex items-center gap-2">
            <PawPrint className="h-5 w-5 text-emerald-700 transition-transform group-hover:scale-110" />
            <h3 className="font-bold text-[#093828]">{t.featuredHeading}</h3>
          </div>
          
          {/* Cover Image */}
          <div className="relative mb-4 h-32 w-full overflow-hidden rounded-2xl bg-neutral-100">
            <img 
              src={dummyCoverUrl}
              alt={t.coverAlt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
            <div className="flex shrink-0 items-center gap-2.5">
              <div className="flex shrink-0 -space-x-2">
                <img className="h-7 w-7 shrink-0 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt={`${t.memberAlt} 1`} />
                <img className="h-7 w-7 shrink-0 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" alt={`${t.memberAlt} 2`} />
                <img className="h-7 w-7 shrink-0 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" alt={`${t.memberAlt} 3`} />
              </div>
              <div className="shrink-0 text-[10px] leading-tight">
                <span className="block text-[11px] font-bold text-neutral-900">1.2K</span>
                <span className="block font-medium text-neutral-500">{t.members}</span>
              </div>
            </div>
            <button className="flex w-full sm:w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#093828] px-4 py-2 text-[11px] font-bold text-white shadow-md shadow-emerald-900/20 transition-all hover:-translate-y-0.5 hover:bg-[#06291d] active:scale-95">
              {t.joinGroup} <ArrowRight className="h-3 w-3 shrink-0" />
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
            <Link href="#events" className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 transition-transform hover:translate-x-0.5 hover:underline">
              {t.viewAll} <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {/* Events List */}
          <div className="space-y-1">
            {UPCOMING_EVENTS.map((event, idx) => (
              <div 
                key={event.id} 
                className={`group/event flex items-center gap-3 rounded-xl p-2 -mx-2 transition-colors hover:bg-neutral-50 ${
                  idx !== UPCOMING_EVENTS.length - 1 ? 'border-b border-neutral-50 hover:border-transparent' : ''
                }`}
              >
                {/* Date Box */}
                <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100/50 bg-[#f0f7ff] text-[#2563eb] transition-transform group-hover/event:scale-105">
                  <span className="text-[9px] font-bold uppercase tracking-wider">{t.events[event.id].month}</span>
                  <span className="text-lg font-black leading-none">{event.date}</span>
                </div>
                
                {/* Details */}
                <div className="min-w-0 flex-1 py-0.5">
                  <h4 className="mb-0.5 truncate text-xs font-bold text-[#093828] transition-colors group-hover/event:text-emerald-700">{t.events[event.id].title}</h4>
                  <p className="truncate text-[11px] font-semibold text-neutral-600">{t.events[event.id].subtitle}</p>
                  <p className="mt-0.5 text-[10px] font-medium text-neutral-400">{event.time}</p>
                </div>
                
                {/* Action */}
                <button className="shrink-0 whitespace-nowrap rounded-full bg-[#093828] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#06291d] active:scale-95">
                  {t.join}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ================= IMPACT QUOTE BANNER ================= */}
        <div className="group relative overflow-hidden rounded-[2rem] border border-pink-100 bg-gradient-to-br from-[#fdf2f8] to-[#fff7ed] p-6 shadow-sm transition-all hover:shadow-md">
          
          <div className="relative z-10 w-2/3 pt-2">
            <span className="absolute -left-1 -top-3 font-serif text-4xl font-black text-emerald-800/20 transition-transform group-hover:-rotate-12">"</span>
            <h4 className="-rotate-3 pl-2 font-handwriting text-[22px] font-black leading-[1.1] text-[#0f2e21] transition-transform group-hover:scale-105">
              {t.impactLine1}<br/>{t.impactLine2}
            </h4>
            <div className="mt-3 flex gap-2 pl-3">
              <span className="rotate-12 text-sm text-pink-400 transition-transform group-hover:scale-125">♡</span>
              <span className="-rotate-12 text-lg text-pink-400 delay-75 transition-transform group-hover:scale-125">♡</span>
            </div>
          </div>

          <img 
            src={impactMascotUrl}
            alt={t.impactMascotAlt}
            className="absolute -bottom-2 -right-2 z-10 w-28 object-contain drop-shadow-xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" 
          />
          
        </div>

      </div>
    </aside>
  );
}
