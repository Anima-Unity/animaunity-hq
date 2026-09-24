'use client';

import React, { useState } from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import {
  QrCode,
  HeartHandshake,
  ShieldCheck,
  Users,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  AlertCircle,
  RefreshCw,
  Sparkles,
  Activity,
  Shield,
  Radio,
  FileCode,
  MapPin,
  PawPrint,
} from 'lucide-react';
import { Reveal, THEME, type NodeId } from './landing-ui';

export function FeaturesSection() {
  const { dictionary, locale } = useLocale();
  const { problem, features } = dictionary;
  const isId = locale.startsWith('id');

  // Interactive State for Signature Moment
  const [activeNode, setActiveNode] = useState<NodeId>('identity');
  const [hoveredProblem, setHoveredProblem] = useState<number | null>(null);

  const pillarsIcons = [QrCode, HeartHandshake, ShieldCheck, Users];
  const problemIcons = [FileText, AlertCircle, RefreshCw];

  const translatedPillars = features.pillarsData.map((p, idx) => ({
    ...p,
    icon: pillarsIcons[idx] || QrCode,
  }));

  const activePillarData = translatedPillars.find((p) => p.id === activeNode) || translatedPillars[0];
  const activeIndex = Math.max(0, translatedPillars.findIndex((p) => p.id === activeNode));
  const progress = translatedPillars.length > 1 ? activeIndex / (translatedPillars.length - 1) : 0;
  const t = THEME[activeNode];

  const overviewCards = [
    { id: undefined, icon: FileCode, data: features.integrationOverview, theme: THEME.integration },
    { id: 'community', icon: MapPin, data: features.communityOverview, theme: THEME.community },
  ];

  /* Contoh alur */
  const thread = [
    {
      label: isId ? '01 · Penyelamatan & pendataan' : '01 · Rescue & intake',
      title: isId ? 'Shelter mitra (contoh)' : 'Partner shelter (sample)',
      badge: isId ? 'Selesai' : 'Completed',
      tone: 'done',
    },
    {
      label: isId ? '02 · Perjanjian adopsi digital' : '02 · Digital adoption agreement',
      title: isId ? 'Ditandatangani adopter dan pengelola shelter' : 'Signed by adopter and shelter manager',
      badge: isId ? 'Ditandatangani' : 'Signed',
      tone: 'current',
    },
    {
      label: isId ? '03 · Perawatan berkelanjutan' : '03 · Ongoing care',
      title: isId ? 'Pantauan kesehatan dan kesejahteraan' : 'Health and welfare tracking',
      badge: isId ? 'Berjalan' : 'Ongoing',
      tone: 'live',
    },
  ] as const;

  return (
    <div className="space-y-40 py-24 bg-white border-t border-neutral-300/60 overflow-hidden relative">
      {/* GRID STRUKTUR */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      />

      {/* 1. TANTANGAN */}
      <section id="problem" className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 scroll-mt-28">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-[11px] font-mono uppercase tracking-widest font-bold">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{problem.pill}</span>
              </div>
              <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-900 leading-[1.05]">
                {problem.title}
              </h2>
            </div>
            <div className="lg:col-span-4 pt-4 lg:pt-12">
              <p className="font-sans text-sm sm:text-base text-neutral-600 leading-relaxed border-l-2 border-primary pl-4">
                {problem.description}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {problem.cards.map((card, idx) => {
            const Icon = problemIcons[idx] || FileText;
            const isHovered = hoveredProblem === idx;
            return (
              <Reveal key={idx} delay={idx * 120} className="h-full">
                <div
                  onMouseEnter={() => setHoveredProblem(idx)}
                  onMouseLeave={() => setHoveredProblem(null)}
                  className={`relative h-full overflow-hidden rounded-2xl border bg-white p-8 transition-all duration-300 ${
                    isHovered ? 'border-primary shadow-lg -translate-y-1' : 'border-neutral-300/80 shadow-xs'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute -right-1 top-10 select-none font-heading text-8xl font-black leading-none transition-colors duration-300 ${
                      isHovered ? 'text-primary/10' : 'text-neutral-900/[0.04]'
                    }`}
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative mb-8 flex items-center justify-between border-b border-neutral-200 pb-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                      {isId ? 'Tantangan' : 'Challenge'} 0{idx + 1}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full bg-primary ${isHovered ? 'animate-pulse' : ''} motion-reduce:animate-none`}
                    />
                  </div>

                  <div
                    className={`relative mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 ${
                      isHovered ? '-rotate-6 scale-105' : ''
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="relative font-heading mb-3 text-xl font-bold text-neutral-900">{card.title}</h3>
                  <p className="relative font-sans text-sm leading-relaxed text-neutral-600">{card.desc}</p>

                  <div className="relative mt-6 flex items-center justify-between border-t border-neutral-200 pt-6 font-mono text-[10px] text-neutral-600">
                    <span>{isId ? 'Kondisi saat ini' : 'Today'}</span>
                    <span className="font-bold text-primary">{isId ? 'Terpisah-pisah' : 'Fragmented'}</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Benang narasi */}
        <div aria-hidden className="mx-auto mt-20 flex flex-col items-center">
          <div className="h-16 w-px bg-neutral-300" />
          <span className="h-2 w-2 rounded-full bg-primary" />
        </div>
      </section>

      {/* 2. EKOSISTEM: SIGNATURE MOMENT */}
      <section id="ecosystem" className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 scroll-mt-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-neutral-300/80 bg-white p-8 shadow-xs sm:p-14 lg:p-20">
            {/* Header */}
            <div className="relative mb-16 grid grid-cols-1 items-end gap-8 border-b border-neutral-200 pb-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{features.architecturePill}</span>
                </div>
                <h2 className="font-heading text-4xl font-extrabold leading-[1.05] text-neutral-900 sm:text-5xl lg:text-6xl">
                  {features.architectureTitle}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {features.architectureDesc}
                </p>
              </div>
            </div>

            {/* Interactive Assembly */}
            <div className="relative grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              {/* Left: pilar */}
              <div className="space-y-3 lg:col-span-5">
                {translatedPillars.map((p, i) => {
                  const isActive = activeNode === p.id;
                  const Icon = p.icon;
                  const pt = THEME[p.id];
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActiveNode(p.id)}
                      className={`group relative flex w-full items-center justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 sm:p-6 ${
                        isActive
                          ? 'border-primary bg-primary/5 shadow-xs'
                          : 'border-neutral-300 bg-white hover:border-neutral-400'
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`absolute inset-y-0 left-0 w-1 transition-opacity duration-300 bg-primary ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            isActive
                              ? 'bg-primary text-white'
                              : 'bg-neutral-100 text-neutral-600 group-hover:text-neutral-900'
                          }`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-600">
                            0{i + 1} · {p.title}
                          </span>
                          <h3 className="font-heading text-sm font-bold leading-snug text-neutral-900 sm:text-base">
                            {p.headline}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {isActive && (
                          <Radio className="h-4 w-4 animate-pulse text-primary motion-reduce:animate-none" />
                        )}
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform ${
                            isActive
                              ? 'rotate-45 text-primary'
                              : 'text-neutral-600 opacity-0 group-hover:opacity-100'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: canvas */}
              <div className="relative flex flex-col justify-between space-y-8 overflow-hidden rounded-2xl border border-neutral-300/80 bg-neutral-100/50 p-8 sm:p-12 lg:col-span-7">
                {/* Header canvas */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-4">
                  <div className="flex items-center gap-3">
                    <Activity className="h-4 w-4 text-primary" />
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-900">
                      {isId ? 'Pilar aktif' : 'Active pillar'}:{' '}
                      <span className="text-primary">{activePillarData.title}</span>
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {isId ? 'Terhubung' : 'Connected'}
                  </span>
                </div>

                {/* Stepper */}
                <div className="relative">
                  <div aria-hidden className="absolute left-4 right-4 top-1/2 h-px -translate-y-1/2 bg-neutral-300" />
                  <div
                    aria-hidden
                    className="absolute left-4 top-1/2 h-px -translate-y-1/2 transition-all duration-500 bg-primary"
                    style={{ width: `calc((100% - 2rem) * ${progress})` }}
                  />
                  <div className="relative flex justify-between">
                    {translatedPillars.map((p, i) => {
                      const Icon = p.icon;
                      const reached = i <= activeIndex;
                      const current = p.id === activeNode;
                      return (
                        <button
                          key={p.id}
                          onClick={() => setActiveNode(p.id)}
                          aria-label={p.title}
                          aria-pressed={current}
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 bg-white transition-all duration-300 hover:scale-110 ${
                            reached ? 'border-primary text-primary' : 'border-neutral-300 text-neutral-600'
                          } ${current ? 'scale-125 shadow-md' : ''}`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Headline & deskripsi */}
                <div
                  key={`copy-${activeNode}`}
                  className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500 motion-reduce:animate-none"
                >
                  <h3 className="font-heading text-2xl font-bold leading-snug text-neutral-900 sm:text-4xl">
                    {activePillarData.headline}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                    {activePillarData.description}
                  </p>
                </div>

                {/* Contoh data */}
                <div key={`card-${activeNode}`} className="space-y-4 rounded-2xl border border-neutral-300 bg-white p-6">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-neutral-600">{isId ? 'Contoh data' : 'Sample data'}</span>
                    <span className="font-bold text-primary">
                      0{activeIndex + 1} / 0{translatedPillars.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {activePillarData.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        style={{ animationDelay: `${idx * 90}ms` }}
                        className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-100/60 p-3 text-xs font-bold text-neutral-900 animate-in fade-in zoom-in-95 fill-mode-backwards duration-500 motion-reduce:animate-none"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. IDENTITAS + PERWALIAN */}
      <section
        id="identity"
        className="container mx-auto px-4 sm:px-6 lg:px-12 space-y-32 relative z-10 scroll-mt-28"
      >
        {/* Identity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
              {features.identityDeepDive.pill}
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-900 leading-[1.05]">
              {features.identityDeepDive.title}
            </h2>
            <p className="font-sans text-base text-neutral-600 leading-relaxed">
              {features.identityDeepDive.desc}
            </p>

            <div className="space-y-3 pt-2 text-sm font-medium text-neutral-900">
              {[
                features.identityDeepDive.bullet1,
                features.identityDeepDive.bullet2,
                features.identityDeepDive.bullet3,
              ].map((bullet, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-xl border border-neutral-300 bg-white p-3 transition-colors duration-300 hover:border-primary"
                >
                  <div
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </div>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Passport */}
          <Reveal delay={150} className="lg:col-span-6">
            <div className="relative space-y-6 overflow-hidden rounded-2xl border border-neutral-300 bg-white p-8 shadow-xs transition-colors duration-300 hover:border-primary sm:p-10">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />
              <QrCode
                aria-hidden
                className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 text-neutral-900/[0.04]"
              />

              <div className="relative flex items-center justify-between border-b border-neutral-200 pb-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="font-mono text-xs font-bold uppercase text-neutral-900">
                    {isId ? 'Paspor digital' : 'Digital passport'}
                  </span>
                </div>
                <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
                  {isId ? 'Contoh tampilan' : 'Sample view'}
                </span>
              </div>

              <div className="relative flex items-center gap-5 rounded-2xl border border-neutral-200 bg-neutral-100/50 p-4">
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary"
                >
                  <PawPrint className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="font-heading text-xl font-bold text-neutral-900">
                    Luna · {isId ? 'Kucing domestik' : 'Domestic shorthair'}
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-3 pt-1 font-mono text-xs text-neutral-600">
                    <span>ID: AU-CONTOH</span>
                    <span>·</span>
                    <span className="font-bold text-primary">
                      {isId ? 'Vaksin: lengkap' : 'Vaccines: up to date'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative grid grid-cols-2 gap-4 font-mono text-xs">
                <div className="space-y-1 rounded-xl border border-neutral-200 bg-neutral-100/50 p-4">
                  <span className="block text-[10px] uppercase text-neutral-600">
                    {isId ? 'Wali terhubung' : 'Linked guardian'}
                  </span>
                  <span className="font-bold text-neutral-900">Budi Santoso</span>
                  <span className="block text-[10px] text-primary">
                    {isId ? 'Kontak darurat tersimpan' : 'Emergency contact saved'}
                  </span>
                </div>
                <div className="space-y-1 rounded-xl border border-neutral-200 bg-neutral-100/50 p-4">
                  <span className="block text-[10px] uppercase text-neutral-600">
                    {isId ? 'Kunjungan klinik terakhir' : 'Last clinic visit'}
                  </span>
                  <span className="font-bold text-neutral-900">
                    {isId ? 'Klinik hewan mitra' : 'Partner vet clinic'}
                  </span>
                  <span className="block text-[10px] text-primary">
                    {isId ? 'Riwayat medis tercatat' : 'Medical history recorded'}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Relationships */}
        <div
          id="relationships"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-10 scroll-mt-28"
        >
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="space-y-6 rounded-2xl border border-neutral-300 bg-white p-8 shadow-xs sm:p-10">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-4 font-mono text-xs">
                <span className="font-bold text-neutral-900">
                  {isId ? 'Perjalanan perwalian' : 'Guardianship journey'}
                </span>
                <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                  {isId ? 'Contoh alur' : 'Sample flow'}
                </span>
              </div>

              <div className="relative space-y-4 pl-8 font-mono text-xs">
                <div aria-hidden className="absolute bottom-6 left-3 top-6 w-px bg-neutral-300" />
                {thread.map((step) => {
                  const current = step.tone === 'current';
                  const live = step.tone === 'live';
                  return (
                    <div
                      key={step.label}
                      className={`relative flex items-center justify-between gap-3 rounded-2xl border bg-white p-4 transition-transform duration-300 hover:translate-x-1 ${
                        current ? 'border-primary shadow-xs' : 'border-neutral-200'
                      }`}
                    >
                      <span
                        className={`absolute -left-8 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-white ${
                          current ? 'border-primary' : live ? 'border-primary' : 'border-neutral-300'
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            current ? 'bg-primary' : live ? 'bg-primary' : 'bg-neutral-400'
                          }`}
                        />
                      </span>

                      <div className="space-y-0.5">
                        <span
                          className={`block text-[10px] uppercase ${
                            current ? 'text-primary font-bold' : 'text-neutral-600'
                          }`}
                        >
                          {step.label}
                        </span>
                        <span className="font-bold text-neutral-900">{step.title}</span>
                      </div>
                      <span
                        className={`shrink-0 rounded-lg px-2 py-1 text-[10px] font-bold ${
                          current
                            ? 'bg-primary/10 text-primary'
                            : live
                            ? 'bg-primary/10 text-primary'
                            : 'bg-neutral-100 text-neutral-600'
                        }`}
                      >
                        {step.badge}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
              {features.relationshipsDeepDive.pill}
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-900 leading-[1.05]">
              {features.relationshipsDeepDive.title}
            </h2>
            <p className="font-sans text-base text-neutral-600 leading-relaxed">
              {features.relationshipsDeepDive.desc}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. INTEGRASI & KOMUNITAS */}
      <section
        id="integration"
        className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 scroll-mt-28"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {overviewCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.data.title} delay={i * 120} className="h-full">
                <div
                  id={card.id}
                  className="group relative h-full space-y-6 overflow-hidden rounded-2xl border border-neutral-300 bg-white p-10 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-md sm:p-12 scroll-mt-28"
                >
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />
                  <div
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs font-bold uppercase bg-primary/10 text-primary"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{card.data.pill}</span>
                  </div>
                  <h3 className="font-heading text-3xl font-bold text-neutral-900">{card.data.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-neutral-600">{card.data.desc}</p>
                  <a
                    href="/register"
                    className="font-heading inline-flex items-center gap-2 pt-2 text-sm font-bold text-primary hover:underline"
                  >
                    <span>{card.data.linkText}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
