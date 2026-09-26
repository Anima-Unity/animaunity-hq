'use client';

import React, { useState } from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import {
  Stethoscope,
  ShieldCheck,
  CalendarClock,
  FileHeart,
  BadgeCheck,
  ArrowUpRight,
  ClipboardList,
} from 'lucide-react';
import { Reveal, CtaAction } from './landing-ui';

const pad = (n: number) => String(n).padStart(2, '0');

function Eyebrow({ pill, index, total, chapterLabel }: { pill: string; index: number; total: number; chapterLabel: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
      <span className="rounded-md bg-primary/10 px-2.5 py-1 text-primary shadow-2xs">{pill}</span>
      <span aria-hidden className="font-normal text-primary/40">•</span>
      <span className="font-mono font-semibold text-neutral-600">
        {chapterLabel} {pad(index)} / {pad(total)}
      </span>
    </div>
  );
}

function StoryThread() {
  return (
    <div aria-hidden className="relative z-10 flex h-28 justify-center py-2">
      <svg viewBox="0 0 12 104" className="h-full w-3 overflow-visible text-primary">
        <path d="M6 0V96" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.5" />
        <circle cx="6" cy="100" r="4" className="fill-white stroke-primary" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function VetNetworkSection() {
  const { locale } = useLocale();
  const isId = locale.startsWith('id');
  const chapterWord = isId ? 'Bab' : 'Chapter';
  const [hovered, setHovered] = useState<number | null>(null);

  const points = [
    {
      icon: BadgeCheck,
      title: isId ? 'SIP terverifikasi' : 'Verified SIP license',
      desc: isId
        ? 'Setiap dokter hewan melewati verifikasi nomor SIP sebelum tampil di jaringan.'
        : 'Every vet passes SIP license verification before appearing in the network.',
    },
    {
      icon: CalendarClock,
      title: isId ? 'Jadwal & janji temu' : 'Schedules & appointments',
      desc: isId
        ? 'Klinik mengatur jadwal praktik, pemilik hewan memesan slot yang tersedia secara langsung.'
        : 'Clinics manage practice hours, owners book available slots directly.',
    },
    {
      icon: FileHeart,
      title: isId ? 'Rekam medis tersinkron' : 'Synced medical records',
      desc: isId
        ? 'Hasil pemeriksaan otomatis tercatat ke paspor digital hewan setelah kunjungan.'
        : 'Visit outcomes are automatically logged to the animal’s digital passport.',
    },
  ];

  return (
    <div className="relative overflow-hidden border-t border-neutral-300/60 bg-white py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      />
      <StoryThread />

      <section id="vets" aria-labelledby="vets-title" className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-6">
            <Eyebrow pill={isId ? 'Jaringan dokter hewan' : 'Vet network'} index={8} total={11} chapterLabel={chapterWord} />
            <h2 id="vets-title" className="font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl">
              {isId ? 'Perawatan profesional, satu ketukan.' : 'Professional care, one tap away.'}
            </h2>
            <p className="font-sans text-base leading-relaxed text-neutral-600">
              {isId
                ? 'Anima Unity menghubungkan pemilik hewan dengan klinik dan dokter hewan terverifikasi, lengkap dengan jadwal konsultasi dan sinkronisasi rekam medis ke paspor digital.'
                : 'Anima Unity connects pet owners with verified clinics and vets, complete with consultation scheduling and medical records synced to the digital passport.'}
            </p>

            <div className="space-y-3 pt-2">
              {points.map((p, i) => {
                const Icon = p.icon;
                const active = hovered === i;
                return (
                  <div
                    key={p.title}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                    className={`flex items-start gap-3 rounded-2xl border p-4 transition-all duration-300 motion-reduce:transition-none ${
                      active ? 'border-primary bg-primary/5 shadow-xs' : 'border-neutral-300 bg-white'
                    }`}
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${active ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-neutral-900">{p.title}</h3>
                      <p className="mt-0.5 font-sans text-xs leading-relaxed text-neutral-600">{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-neutral-300/80 bg-white/95 p-5 shadow-xl shadow-primary/5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-neutral-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Stethoscope className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-heading text-xs font-black uppercase tracking-wider text-neutral-900">
                    {isId ? 'Profil dokter hewan' : 'Vet profile'}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600 border border-emerald-200/60">
                  <ShieldCheck className="h-3 w-3" />
                  {isId ? 'SIP Terverifikasi' : 'SIP Verified'}
                </span>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-neutral-100/50 p-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Stethoscope className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-neutral-900">drh. Amara Putri</h3>
                  <p className="font-mono text-xs text-neutral-600">SIP: AU-VET-2291 · {isId ? 'Klinik mitra' : 'Partner clinic'}</p>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded-xl border border-neutral-200 bg-neutral-100/50 p-3">
                  <dt className="text-[10px] uppercase text-neutral-600">{isId ? 'Slot tersedia' : 'Next slot'}</dt>
                  <dd className="font-bold text-neutral-900">{isId ? 'Besok, 10:00' : 'Tomorrow, 10:00'}</dd>
                </div>
                <div className="rounded-xl border border-neutral-200 bg-neutral-100/50 p-3">
                  <dt className="text-[10px] uppercase text-neutral-600">{isId ? 'Rating' : 'Rating'}</dt>
                  <dd className="font-bold text-neutral-900">4.9 / 5.0</dd>
                </div>
              </dl>

              <div className="-mx-5 -mb-5 mt-5 flex items-center justify-between gap-3 border-t border-neutral-200 bg-primary/5 px-5 py-3 sm:-mx-6 sm:-mb-6 sm:px-6">
                <span className="flex items-center gap-2 font-mono text-[11px] text-neutral-600">
                  <ClipboardList className="h-4 w-4 text-primary" />
                  {isId ? 'Rekam medis tersinkron otomatis' : 'Medical records auto-synced'}
                </span>
                <CtaAction
                  href="/vets"
                  available={false}
                  isId={isId}
                  className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 font-heading text-[11px] font-bold text-white shadow-sm"
                >
                  {isId ? 'Booking' : 'Book'} <ArrowUpRight className="h-3 w-3" />
                </CtaAction>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
