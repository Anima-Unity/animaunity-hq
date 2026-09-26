'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import {
  ArrowUpRight,
  Sparkles,
  User,
  Building,
  Stethoscope,
  ShieldCheck,
  QrCode,
} from 'lucide-react';
import { Reveal, THEME } from './landing-ui';

type RoleKey = 'adopters' | 'shelters' | 'vets';

const ROLES: {
  key: RoleKey;
  icon: LucideIcon;
  num: string;
  theme: (typeof THEME)[keyof typeof THEME];
  path: string;
}[] = [
  {
    key: 'adopters',
    icon: User,
    num: '01',
    theme: THEME.relationships,
    path: 'M 300 76 C 400 76, 400 190, 470 214',
  },
  {
    key: 'shelters',
    icon: Building,
    num: '02',
    theme: THEME.identity,
    path: 'M 300 220 L 470 220',
  },
  {
    key: 'vets',
    icon: Stethoscope,
    num: '03',
    theme: THEME.integration,
    path: 'M 300 364 C 400 364, 400 250, 470 226',
  },
];

const PASSPORT_PATH = 'M 470 220 C 540 220, 560 220, 610 220';

// Passport payload per role — mirrors the Hero's "Digital Pet ID" card so the
// section reads as the same identity system, now issued to the visitor.
const PASSPORT_DATA: Record<
  RoleKey,
  { subtitle: string; idCode: string; statusLabel: string; scanLabel: string }
> = {
  adopters: {
    subtitle: 'Calon Orang Tua Hewan',
    idCode: 'AU-ADP-4471',
    statusLabel: 'Siap Mengadopsi',
    scanLabel: 'Scan untuk Lihat Preferensi Adopsi',
  },
  shelters: {
    subtitle: 'Mitra Shelter Terdaftar',
    idCode: 'AU-SHL-1182',
    statusLabel: 'Partner Terverifikasi',
    scanLabel: 'Scan untuk Lihat Profil Shelter',
  },
  vets: {
    subtitle: 'Praktisi Medis Hewan',
    idCode: 'AU-VET-2093',
    statusLabel: 'Lisensi Aktif',
    scanLabel: 'Scan untuk Lihat Jadwal Praktik',
  },
};

export function CtaSection() {
  const { dictionary } = useLocale();
  const { cta } = dictionary;
  const [activeRoleKey, setActiveRoleKey] = useState<RoleKey>('adopters');

  const activeRole = ROLES.find((r) => r.key === activeRoleKey) ?? ROLES[0];
  const activeRoleData = cta.roles[activeRoleKey];
  const activePassport = PASSPORT_DATA[activeRoleKey];
  const ActiveIcon = activeRole.icon;

  return (
    <section className="relative overflow-hidden border-t border-neutral-300/80 bg-white py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-neutral-300/80 bg-white p-6 sm:p-10 lg:p-14 shadow-xs">
            <style jsx>{`
              @keyframes passportSwap {
                from {
                  opacity: 0;
                  transform: translateY(4px) scale(0.98);
                }
                to {
                  opacity: 1;
                  transform: translateY(0) scale(1);
                }
              }
            `}</style>
            <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />

            <div className="space-y-10 lg:space-y-12">
              {/* Narrative header */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                <div className="space-y-4 lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{cta.pill}</span>
                  </div>
                  <h2 className="font-heading text-3xl font-extrabold leading-[1.08] text-neutral-900 sm:text-4xl lg:text-5xl">
                    {cta.title}
                  </h2>
                  <p className="font-sans max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                    {cta.description}
                  </p>
                </div>

                <div className="flex lg:col-span-4 lg:justify-end">
                  <div className="inline-flex items-center gap-2.5 rounded-2xl border border-neutral-300/80 bg-white px-4 py-2.5 shadow-xs">
                    <div className="relative flex h-2.5 w-2.5">
                      <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                    </div>
                    <span className="font-mono text-xs font-bold text-neutral-900">
                      Gateway Terbuka
                    </span>
                  </div>
                </div>
              </div>

              {/* DESKTOP: role tabs -> live ecosystem passport */}
              <div className="relative hidden min-h-[440px] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100/50 p-8 lg:block">
                <svg
                  aria-hidden
                  viewBox="0 0 880 440"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {ROLES.map((r) => {
                    const isActive = r.key === activeRoleKey;
                    const pathId = `cta-role-path-${r.key}`;
                    return (
                      <g
                        key={r.key}
                        className={`text-primary transition-opacity duration-300 ${
                          isActive ? 'opacity-100' : 'opacity-25'
                        }`}
                      >
                        <path
                          id={pathId}
                          d={r.path}
                          fill="none"
                          stroke="currentColor"
                          strokeDasharray={isActive ? undefined : '4 6'}
                          style={{ strokeWidth: isActive ? 2.5 : 1.5 }}
                        />
                        {isActive && (
                          <circle r="3.5" fill="currentColor">
                            <animateMotion dur="2.2s" repeatCount="indefinite">
                              <mpath href={`#${pathId}`} />
                            </animateMotion>
                          </circle>
                        )}
                      </g>
                    );
                  })}

                  <g className="text-primary">
                    <path
                      id="cta-passport-path"
                      d={PASSPORT_PATH}
                      fill="none"
                      stroke="currentColor"
                      style={{ strokeWidth: 2.5 }}
                    />
                    <circle r="3.5" fill="currentColor">
                      <animateMotion dur="1.4s" repeatCount="indefinite">
                        <mpath href="#cta-passport-path" />
                      </animateMotion>
                    </circle>
                  </g>
                </svg>

                <div className="relative z-10 grid h-full min-h-[370px] w-full grid-cols-12 items-center gap-6">
                  {/* Role tabs */}
                  <div
                    className="col-span-5 space-y-3.5"
                    role="tablist"
                    aria-label="Peran dalam ekosistem Anima Unity"
                  >
                    {ROLES.map((role) => {
                      const Icon = role.icon;
                      const roleData = cta.roles[role.key];
                      const isActive = activeRoleKey === role.key;
                      return (
                        <button
                          key={role.key}
                          type="button"
                          role="tab"
                          id={`cta-role-tab-${role.key}`}
                          aria-selected={isActive}
                          aria-controls={`cta-role-panel-${role.key}`}
                          onClick={() => setActiveRoleKey(role.key)}
                          onMouseEnter={() => setActiveRoleKey(role.key)}
                          onFocus={() => setActiveRoleKey(role.key)}
                          className={`group/node relative w-full text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            isActive ? 'scale-[1.02]' : 'opacity-70 hover:opacity-100'
                          }`}
                        >
                          <div
                            className={`relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 ${
                              isActive
                                ? 'border-primary bg-white shadow-md'
                                : 'border-neutral-200 bg-white/80'
                            }`}
                          >
                            <span
                              aria-hidden
                              className={`absolute inset-x-0 top-0 h-1 transition-colors duration-300 ${
                                isActive ? 'bg-primary' : 'bg-transparent'
                              }`}
                            />
                            <div className="flex items-start gap-3.5">
                              <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                                  isActive ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-600'
                                }`}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10px] font-bold text-neutral-500">
                                    {role.num}
                                  </span>
                                  <h3 className="font-heading text-base font-bold text-neutral-900">
                                    {roleData.title}
                                  </h3>
                                </div>
                                <p
                                  id={`cta-role-panel-${role.key}`}
                                  className="font-sans text-xs leading-relaxed text-neutral-600"
                                >
                                  {roleData.desc}
                                </p>
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Convergence icon */}
                  <div className="col-span-2 flex items-center justify-center">
                    <div className="relative flex h-16 w-16 items-center justify-center">
                      <div className="motion-safe:animate-spin absolute inset-0 rounded-full border border-dashed border-primary/30 [animation-duration:14s]" />
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white shadow-xs">
                        <ActiveIcon
                          key={activeRoleKey}
                          className="h-5 w-5 text-primary motion-safe:animate-[passportSwap_0.3s_ease-out]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Live Ecosystem Passport card */}
                  <div className="col-span-5">
                    <div className="relative">
                      <div className="motion-safe:animate-spin pointer-events-none absolute -inset-4 rounded-full border border-dashed border-primary/20 [animation-duration:60s]" />
                      <div className="relative overflow-hidden rounded-3xl border border-white/90 bg-white/95 p-4 shadow-xl backdrop-blur-md">
                        <div className="mb-2.5 flex items-center justify-between border-b border-neutral-100 pb-2.5">
                          <div className="flex items-center gap-1.5">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                              <Sparkles className="h-3.5 w-3.5" />
                            </div>
                            <span className="font-heading text-xs font-black uppercase tracking-wider text-neutral-800">
                              Ecosystem Passport
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/60 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
                            <ShieldCheck className="h-3 w-3" />
                            Verified
                          </span>
                        </div>

                        <div className="grid grid-cols-12 items-center gap-3">
                          <div
                            key={`${activeRoleKey}-icon`}
                            className="relative col-span-4 flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-neutral-100 bg-gradient-to-br from-primary/10 to-primary/5 motion-safe:animate-[passportSwap_0.35s_ease-out]"
                          >
                            <span aria-hidden className="absolute left-2 top-2 h-2.5 w-3.5 rounded-[3px] bg-primary/25" />
                            <ActiveIcon className="h-9 w-9 text-primary" />
                          </div>
                          <div
                            key={`${activeRoleKey}-info`}
                            className="col-span-8 space-y-1.5 text-left motion-safe:animate-[passportSwap_0.35s_ease-out]"
                          >
                            <div>
                              <h3 className="font-heading text-lg font-black leading-tight text-neutral-900">
                                {activeRoleData.title}
                              </h3>
                              <p className="text-[11px] font-medium text-neutral-500">
                                {activePassport.subtitle}
                              </p>
                            </div>
                            <div className="rounded-xl border border-neutral-100 bg-neutral-50/80 p-2 text-[10px]">
                              <span className="block font-medium text-neutral-400">Status</span>
                              <span className="font-bold text-primary">{activePassport.statusLabel}</span>
                            </div>
                            <div className="text-[10px]">
                              <span className="font-medium text-neutral-400">ID Passport:</span>
                              <span className="block font-mono font-bold tracking-tight text-neutral-800">
                                {activePassport.idCode}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="-mx-4 -mb-4 mt-3 flex items-center justify-between border-t border-neutral-100 bg-primary/5 p-3 px-4">
                          <span className="text-[10px] font-medium text-neutral-500">
                            {activePassport.scanLabel}
                          </span>
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-white text-primary shadow-xs">
                            <QrCode className="h-5 w-5" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <Link
                      href="/register"
                      className="group/btn font-heading mt-4 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-3.5 text-base font-bold text-white shadow-xs transition-all duration-300 hover:bg-primary-dark active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span>{cta.button}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* MOBILE / TABLET: journey spine + compact passport */}
              <div className="block space-y-6 lg:hidden">
                <div
                  role="tablist"
                  aria-label="Peran dalam ekosistem"
                  className="relative space-y-4 border-l-2 border-primary/30 pl-5"
                >
                  {ROLES.map((role) => {
                    const Icon = role.icon;
                    const roleData = cta.roles[role.key];
                    const isActive = activeRoleKey === role.key;
                    return (
                      <div key={role.key} className="relative">
                        <div
                          className={`absolute -left-[27px] top-4 h-3.5 w-3.5 rounded-full border-2 bg-white transition-colors ${
                            isActive ? 'border-primary bg-primary' : 'border-neutral-300'
                          }`}
                        />
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveRoleKey(role.key)}
                          className={`w-full rounded-2xl border p-4 text-left transition-all ${
                            isActive ? 'border-primary bg-white shadow-md' : 'border-neutral-200 bg-white/60'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                                isActive ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-600'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[10px] font-bold text-neutral-500">
                                  {role.num}
                                </span>
                                <h3 className="font-heading text-base font-bold text-neutral-900">
                                  {roleData.title}
                                </h3>
                              </div>
                              <p className="font-sans text-xs leading-relaxed text-neutral-600">
                                {roleData.desc}
                              </p>
                            </div>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Compact live passport, echoing the Hero's mobile Pet ID card */}
                <div className="relative overflow-hidden rounded-3xl border border-white/90 bg-white/95 p-3.5 shadow-xl">
                  <div className="mb-2 flex items-center justify-between border-b border-neutral-100 pb-2">
                    <div className="flex items-center gap-1.5">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Sparkles className="h-3 w-3" />
                      </div>
                      <span className="font-heading text-[11px] font-black uppercase tracking-wider text-neutral-800">
                        Ecosystem Passport
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/60 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
                      <ShieldCheck className="h-3 w-3" />
                      Verified
                    </span>
                  </div>
                  <div className="grid grid-cols-12 items-center gap-2.5">
                    <div
                      key={`${activeRoleKey}-m-icon`}
                      className="relative col-span-4 flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-neutral-100 bg-gradient-to-br from-primary/10 to-primary/5 motion-safe:animate-[passportSwap_0.35s_ease-out]"
                    >
                      <span aria-hidden className="absolute left-1.5 top-1.5 h-2 w-3 rounded-[2px] bg-primary/25" />
                      <ActiveIcon className="h-7 w-7 text-primary" />
                    </div>
                    <div
                      key={`${activeRoleKey}-m-info`}
                      className="col-span-8 space-y-1 text-left motion-safe:animate-[passportSwap_0.35s_ease-out]"
                    >
                      <h3 className="font-heading text-base font-black leading-tight text-neutral-900">
                        {activeRoleData.title}
                      </h3>
                      <p className="text-[10px] font-medium text-neutral-500">{activePassport.subtitle}</p>
                      <span className="block font-mono text-[10px] font-bold text-neutral-700">
                        {activePassport.idCode}
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/register"
                  className="group font-heading inline-flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 text-base font-bold text-white shadow-xs transition-colors hover:bg-primary-dark active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>{cta.button}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
