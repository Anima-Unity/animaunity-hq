import React from 'react';
import { Sparkles, PawPrint, ShieldCheck, QrCode, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../landing-ui';
import { Eyebrow, ChapterTitle } from './features-types-and-utils';

interface Chapter03Props {
  identityDeepDive: {
    pill: string;
    title: string;
    desc: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
  };
  chapterWord: string;
  isId: boolean;
}

export function Chapter03Identity({ identityDeepDive, chapterWord, isId }: Chapter03Props) {
  return (
    <section
      id="identity"
      aria-labelledby="identity-title"
      className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <Reveal className="space-y-6 lg:col-span-6">
          <Eyebrow pill={identityDeepDive.pill} index={3} chapterLabel={chapterWord} />
          <ChapterTitle id="identity-title" size="md">
            {identityDeepDive.title}
          </ChapterTitle>
          <p className="font-sans text-base leading-relaxed text-neutral-600">
            {identityDeepDive.desc}
          </p>

          <ul className="space-y-3 pt-2 text-sm font-medium text-neutral-900">
            {[identityDeepDive.bullet1, identityDeepDive.bullet2, identityDeepDive.bullet3].map((bullet, i) => (
              <li
                key={i}
                className="flex items-center gap-3 rounded-xl border border-neutral-300 bg-white p-3 transition-colors duration-300 hover:border-primary motion-reduce:transition-none"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-6">
          <div className="group relative overflow-hidden rounded-3xl border border-neutral-300/80 bg-white/95 p-5 shadow-xl shadow-primary/5 transition-colors duration-300 hover:border-primary/50 motion-reduce:transition-none sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-neutral-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span className="font-heading text-xs font-black uppercase tracking-wider text-neutral-900">
                  {isId ? 'Paspor digital' : 'Digital passport'}
                </span>
              </div>
              <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
                {isId ? 'Contoh tampilan' : 'Sample view'}
              </span>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-neutral-100/50 p-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                <PawPrint className="h-8 w-8" />
              </div>
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-xl font-bold text-neutral-900">
                    Luna · {isId ? 'Kucing domestik' : 'Domestic shorthair'}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/60 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    <ShieldCheck className="h-3 w-3" />
                    {isId ? 'Terverifikasi' : 'Verified'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 font-mono text-xs text-neutral-600">
                  <span>ID: AU-CONTOH</span>
                  <span aria-hidden>·</span>
                  <span className="font-bold text-primary">
                    {isId ? 'Vaksin: lengkap' : 'Vaccines: up to date'}
                  </span>
                </div>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-2">
              <div className="space-y-1 rounded-xl border border-neutral-200 bg-neutral-100/50 p-4">
                <dt className="text-[10px] uppercase text-neutral-600">
                  {isId ? 'Wali terhubung' : 'Linked guardian'}
                </dt>
                <dd className="font-bold text-neutral-900">Budi Santoso</dd>
                <dd className="text-[10px] text-primary">
                  {isId ? 'Kontak darurat tersimpan' : 'Emergency contact saved'}
                </dd>
              </div>
              <div className="space-y-1 rounded-xl border border-neutral-200 bg-neutral-100/50 p-4">
                <dt className="text-[10px] uppercase text-neutral-600">
                  {isId ? 'Kunjungan klinik terakhir' : 'Last clinic visit'}
                </dt>
                <dd className="font-bold text-neutral-900">
                  {isId ? 'Klinik hewan mitra' : 'Partner vet clinic'}
                </dd>
                <dd className="text-[10px] text-primary">
                  {isId ? 'Riwayat medis tercatat' : 'Medical history recorded'}
                </dd>
              </div>
            </dl>

            <div className="-mx-5 -mb-5 mt-5 flex items-center justify-between gap-3 border-t border-neutral-200 bg-primary/5 px-5 py-3 sm:-mx-6 sm:-mb-6 sm:px-6">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-primary">
                  Anima Unity Ecosystem
                </span>
                <span className="block text-[11px] font-medium text-neutral-600">
                  {isId ? 'Pindai untuk melihat rekam kesehatan' : 'Scan to view health records'}
                </span>
              </div>
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-primary/20 bg-white text-primary">
                <QrCode className="h-5 w-5" />
                <svg
                  aria-hidden
                  viewBox="0 0 40 40"
                  className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
                >
                  <rect x="6" y="6" width="28" height="1.5" rx="0.75" className="fill-primary">
                    <animate attributeName="y" values="6;32;6" dur="2.4s" repeatCount="indefinite" />
                  </rect>
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
