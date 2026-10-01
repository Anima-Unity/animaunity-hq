'use client';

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

// URL Aset Gambar Maskot Penyu Impact Dashboard
export const DASHBOARD_TURTLE_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/aa16463d-f628-45f7-8efe-f5e20a32e8cc.png';

const communityData = [
  { key: 'shelters', value: '45%', color: 'bg-emerald-400' },
  { key: 'veterinarians', value: '20%', color: 'bg-sky-400' },
  { key: 'communities', value: '18%', color: 'bg-indigo-300' },
  { key: 'donors', value: '10%', color: 'bg-amber-300' },
  { key: 'others', value: '7%', color: 'bg-pink-300' },
] as const;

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

export function ImpactDashboard() {
  const { dictionary } = useLocale();
  const t = dictionary.impactDashboard;

  return (
    <section
      id="impact-dashboard"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/50 via-white to-emerald-50/20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-14 xl:grid-cols-[320px_1fr]">
          {/* ===== 1. KIRI: INTRO & MASCOT CHARACTER (TURTLE) ===== */}
          <div className="relative flex flex-col justify-between">
            <div>
              <div
                className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-xs"
                style={{ color: 'var(--color-brand-dark, #064E3B)' }}
              >
                <span>✿ {t.badge}</span>
              </div>

              <h2
                className="font-handwriting text-4xl sm:text-5xl font-black leading-[1.05] tracking-tight"
                style={{ color: 'var(--color-neutral-900, #0F172A)' }}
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
                className="mt-5 text-xs sm:text-sm leading-relaxed font-medium"
                style={{ color: 'var(--color-neutral-600, #64748B)' }}
              >
                {t.description}
              </p>

              <a
                href="#full-report"
                className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:shadow-md hover:scale-105 active:scale-95"
                style={{ backgroundColor: 'var(--color-brand-dark, #064E3B)' }}
              >
                <span>{t.viewReport}</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
              </a>
            </div>

            <div className="relative mt-8 lg:mt-12 pt-4">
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

              <div className="relative w-full max-w-[260px] mx-auto lg:mx-0">
                <img
                  src={DASHBOARD_TURTLE_IMAGE}
                  alt={t.mascotAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          {/* ===== 2. KANAN: DASHBOARD METRICS CARDS GRID (2x2) ===== */}
          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            {/* CARD 1: Pets Adopted */}
            <div className="rounded-[28px] border border-slate-100 bg-white p-5 sm:p-6 shadow-[0_12px_40px_rgba(15,23,42,0.04)] hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-100/70 text-emerald-700">
                    <PawPrint className="h-5 w-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{t.adoption.title}</h3>
                    <p className="text-[11px] text-slate-400 font-medium">{t.adoption.subtitle}</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 text-[10px] font-bold text-slate-600 shadow-2xs hover:bg-white transition-colors"
                >
                  <span>{t.adoption.filter}</span>
                  <ChevronDown className="h-3 w-3 text-slate-400" />
                </button>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">2,850</span>
                <span className="text-xs font-bold text-emerald-600">↑ +48%</span>
              </div>

              <div className="relative mt-6 h-44 w-full">
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                  {[600, 400, 200, 0].map((val) => (
                    <div key={val} className="flex items-center gap-2 border-t border-dashed border-slate-100">
                      <span className="w-5 -translate-y-2 text-[8px] font-semibold text-slate-300">{val}</span>
                    </div>
                  ))}
                </div>

                <svg
                  viewBox="0 0 600 160"
                  className="absolute inset-x-6 bottom-4 h-32 w-[calc(100%-24px)] overflow-visible"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="adoptionGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M0 140 L50 120 L100 100 L150 108 L200 80 L250 65 L300 75 L350 90 L400 60 L450 25 L500 40 L550 5 L550 160 L0 160 Z"
                    fill="url(#adoptionGradient)"
                  />
                  <path
                    d="M0 140 L50 120 L100 100 L150 108 L200 80 L250 65 L300 75 L350 90 L400 60 L450 25 L500 40 L550 5"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="450" cy="25" r="4.5" fill="#10b981" className="animate-pulse" />
                  <circle cx="550" cy="5" r="4.5" fill="#10b981" />
                </svg>

                <div className="absolute top-1 right-[18%] -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none">
                  <div className="rounded-md bg-emerald-950 px-2 py-0.5 text-[9px] font-black text-white shadow-xs">
                    {t.months[PEAK_MONTH_INDEX]} 428
                  </div>
                  <div className="h-1.5 w-1.5 rotate-45 bg-emerald-950 -mt-1" />
                </div>

                <div className="absolute bottom-0 left-6 right-0 flex justify-between text-[9px] font-medium text-slate-400">
                  {t.months.map((m, i) => (
                    <span key={i}>{m}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* CARD 2: Community Impact */}
            <div className="rounded-[28px] border border-slate-100 bg-white p-5 sm:p-6 shadow-[0_12px_40px_rgba(15,23,42,0.04)] hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-100/70 text-emerald-700">
                  <UsersRound className="h-5 w-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{t.community.title}</h3>
                  <p className="text-[11px] text-slate-400 font-medium">{t.community.subtitle}</p>
                </div>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">1,200+</span>
                <span className="text-xs font-bold text-emerald-600">↑ +52%</span>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row items-center justify-around gap-4">
                <div
                  className="relative grid h-36 w-36 place-items-center rounded-full p-2.5 shadow-xs"
                  style={{
                    background:
                      'conic-gradient(#34d399 0% 45%, #38bdf8 45% 65%, #a5b4fc 65% 83%, #fcd34d 83% 93%, #f472b6 93% 100%)',
                  }}
                >
                  <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-center shadow-inner">
                    <div>
                      <div className="text-base font-black text-slate-900 leading-tight">1,200+</div>
                      <div className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                        {t.community.totalPartners}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 w-full sm:w-auto">
                  {communityData.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between sm:justify-start gap-4 text-xs font-medium"
                    >
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                        <span className="text-slate-600 text-[11px]">{t.community[item.key]}</span>
                      </div>
                      <strong className="text-slate-900 text-[11px] font-bold">{item.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CARD 3: Health & Wellness */}
            <div className="relative rounded-[28px] border border-slate-100 bg-white p-5 sm:p-6 shadow-[0_12px_40px_rgba(15,23,42,0.04)] hover:shadow-md transition-shadow">
              <div className="absolute top-5 right-5 text-rose-300 text-sm pointer-events-none select-none">♡</div>

              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-100/70 text-emerald-700">
                  <HeartPulse className="h-5 w-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{t.health.title}</h3>
                  <p className="text-[11px] text-slate-400 font-medium">{t.health.subtitle}</p>
                </div>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">12,430</span>
                <span className="text-xs font-bold text-emerald-600">↑ +36%</span>
              </div>

              <div className="mt-4 divide-y divide-slate-100">
                {healthRows.map((row) => {
                  const RowIcon = row.icon;
                  return (
                    <div key={row.key} className="flex items-center justify-between py-2.5">
                      <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                        <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
                          <RowIcon className="h-3.5 w-3.5 stroke-[2.2]" />
                        </span>
                        <span>{t.health[row.key]}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-900">{row.count}</span>
                        <span className="text-[10px] font-bold text-emerald-600">↑ {row.growth}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CARD 4: Campaign & Events */}
            <div className="rounded-[28px] border border-slate-100 bg-white p-5 sm:p-6 shadow-[0_12px_40px_rgba(15,23,42,0.04)] hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-100/70 text-emerald-700">
                  <CalendarDays className="h-5 w-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{t.campaign.title}</h3>
                  <p className="text-[11px] text-slate-400 font-medium">{t.campaign.subtitle}</p>
                </div>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">850+</span>
                <span className="text-xs font-bold text-emerald-600">↑ +63%</span>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2">
                {campaignBoxes.map((box) => (
                  <div
                    key={box.key}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 text-center transition-colors hover:bg-emerald-50/40"
                  >
                    <div className="text-lg sm:text-xl font-black text-slate-900">{box.value}</div>
                    <div className="mt-0.5 text-[9px] font-medium leading-tight text-slate-500">
                      {t.campaign[box.key]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ImpactDashboard;
