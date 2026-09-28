import React from 'react';
import { PawPrint, Radio, ArrowUpRight, Activity, CheckCircle2, LucideIcon } from 'lucide-react';
import { Reveal, type NodeId } from '../landing-ui';
import {
  Eyebrow,
  ChapterTitle,
  ORBIT,
  ORBIT_SLOTS,
  orbitPath,
  pad,
  FOCUS_RING,
} from './features-types-and-utils';

export interface PillarData {
  id: NodeId;
  title: string;
  headline: string;
  description: string;
  metrics: string[];
  icon: LucideIcon;
}

interface Chapter02Props {
  features: {
    architecturePill: string;
    architectureTitle: string;
    architectureDesc: string;
  };
  translatedPillars: PillarData[];
  activeNode: NodeId;
  setActiveNode: (id: NodeId) => void;
  activePillarData: PillarData;
  activeIndex: number;
  pillarCount: number;
  chapterWord: string;
  isId: boolean;
}

export function Chapter02Ecosystem({
  features,
  translatedPillars,
  activeNode,
  setActiveNode,
  activePillarData,
  activeIndex,
  pillarCount,
  chapterWord,
  isId,
}: Chapter02Props) {
  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const last = pillarCount - 1;
    let next = activeIndex;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = activeIndex === last ? 0 : activeIndex + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = activeIndex === 0 ? last : activeIndex - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;

    e.preventDefault();
    const target = translatedPillars[next];
    setActiveNode(target.id);
    document.getElementById(`pillar-tab-${target.id}`)?.focus();
  };

  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-title"
      className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12"
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-neutral-300/80 bg-gradient-to-b from-primary/5 via-white to-white p-5 shadow-xs sm:p-10 lg:p-14">
          <div className="mb-10 grid grid-cols-1 items-end gap-6 border-b border-neutral-200 pb-8 lg:grid-cols-12 lg:gap-8">
            <div className="space-y-5 lg:col-span-7">
              <Eyebrow pill={features.architecturePill} index={2} chapterLabel={chapterWord} />
              <ChapterTitle id="ecosystem-title">{features.architectureTitle}</ChapterTitle>
            </div>
            <div className="lg:col-span-5">
              <p className="font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {features.architectureDesc}
              </p>
            </div>
          </div>

          <div aria-hidden className="relative mx-auto mb-10 aspect-[600/260] w-full max-w-[720px]">
            <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[92%] -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-dashed border-primary/30 [animation-duration:80s] motion-reduce:animate-none" />

            <svg
              viewBox={`0 0 ${ORBIT.w} ${ORBIT.h}`}
              preserveAspectRatio="xMidYMid meet"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            >
              {translatedPillars.map((p, i) => {
                const d = orbitPath(ORBIT_SLOTS[i % ORBIT_SLOTS.length]);
                const on = p.id === activeNode;
                return (
                  <g key={p.id} className="text-primary">
                    <path
                      d={d}
                      fill="none"
                      stroke="currentColor"
                      strokeDasharray={on ? undefined : '4 6'}
                      style={{ strokeWidth: on ? 2.5 : 1.5, opacity: on ? 1 : 0.45 }}
                    />
                    <circle r={on ? 5 : 3} fill="currentColor" opacity={on ? 1 : 0.6} className="motion-reduce:hidden">
                      <animateMotion dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  </g>
                );
              })}
            </svg>

            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-white/95 text-primary shadow-lg backdrop-blur-xs">
                <PawPrint className="h-6 w-6" />
              </div>
              <span className="absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-600 sm:block">
                Anima Unity
              </span>
            </div>

            {translatedPillars.map((p, i) => {
              const slot = ORBIT_SLOTS[i % ORBIT_SLOTS.length];
              const Icon = p.icon;
              const on = p.id === activeNode;
              return (
                <button
                  key={p.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setActiveNode(p.id)}
                  style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
                  className={`absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-2xl border bg-white/95 p-1.5 shadow-md backdrop-blur-xs transition-all duration-300 motion-reduce:transition-none sm:p-2.5 ${
                    on ? 'scale-105 border-primary shadow-lg' : 'border-neutral-200 hover:border-primary/40'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors motion-reduce:transition-none ${
                      on ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="hidden text-left sm:block">
                    <span className="block font-mono text-[9px] font-bold text-neutral-600">{pad(i + 1)}</span>
                    <span className="block max-w-[6.5rem] truncate font-heading text-[11px] font-bold text-neutral-900">
                      {p.title}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label={features.architecturePill}
              onKeyDown={handleTabKeyDown}
              className="flex flex-col gap-3 lg:col-span-5"
            >
              {translatedPillars.map((p, i) => {
                const isActive = activeNode === p.id;
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    id={`pillar-tab-${p.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="ecosystem-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveNode(p.id)}
                    className={`group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 motion-reduce:transition-none sm:p-5 ${FOCUS_RING} ${
                      isActive
                        ? 'border-primary bg-primary/5 shadow-xs'
                        : 'border-neutral-300 bg-white hover:border-primary/40'
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute inset-y-0 left-0 w-1 bg-primary transition-opacity duration-300 motion-reduce:transition-none ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <span className="flex items-center gap-4">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors motion-reduce:transition-none ${
                          isActive
                            ? 'bg-primary text-white'
                            : 'bg-neutral-100 text-neutral-600 group-hover:text-neutral-900'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <span>
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-600">
                          {pad(i + 1)} · {p.title}
                        </span>
                        <span className="block font-heading text-sm font-bold leading-snug text-neutral-900 sm:text-base">
                          {p.headline}
                        </span>
                      </span>
                    </span>

                    <span className="flex items-center gap-2">
                      {isActive && (
                        <Radio className="h-4 w-4 animate-pulse text-primary motion-reduce:animate-none" />
                      )}
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform motion-reduce:transition-none ${
                          isActive
                            ? 'rotate-45 text-primary'
                            : 'text-neutral-600 opacity-0 group-hover:opacity-100'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              id="ecosystem-panel"
              role="tabpanel"
              tabIndex={0}
              aria-labelledby={`pillar-tab-${activePillarData.id}`}
              className={`relative flex flex-col overflow-hidden rounded-3xl border border-neutral-300/80 bg-white/95 p-5 shadow-xl shadow-primary/5 backdrop-blur-md sm:p-8 lg:col-span-7 ${FOCUS_RING}`}
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Activity className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-900">
                    {isId ? 'Pilar aktif' : 'Active pillar'}:{' '}
                    <span className="text-primary">{activePillarData.title}</span>
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {isId ? 'Terhubung' : 'Connected'}
                </span>
              </div>

              <div className="grid">
                {translatedPillars.map((p) => {
                  const on = p.id === activeNode;
                  return (
                    <div
                      key={p.id}
                      aria-hidden={!on}
                      className={`col-start-1 row-start-1 space-y-4 transition-all duration-500 motion-reduce:transition-none ${
                        on ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
                      }`}
                    >
                      <h3 className="font-heading text-2xl font-bold leading-snug text-neutral-900 sm:text-3xl">
                        {p.headline}
                      </h3>
                      <p className="font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                        {p.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-auto pt-6">
                <div className="rounded-2xl border border-neutral-200 bg-neutral-100/50 p-4 sm:p-5">
                  <div className="mb-3 flex items-center justify-between font-mono text-xs">
                    <span className="text-neutral-600">{isId ? 'Contoh data' : 'Sample data'}</span>
                    <span className="flex items-center gap-2">
                      <span aria-hidden className="flex gap-1">
                        {translatedPillars.map((p, i) => (
                          <span
                            key={p.id}
                            className={`h-1 w-4 rounded-full transition-colors duration-300 motion-reduce:transition-none ${
                              i <= activeIndex ? 'bg-primary' : 'bg-neutral-300'
                            }`}
                          />
                        ))}
                      </span>
                      <span className="font-bold text-primary">
                        {pad(activeIndex + 1)} / {pad(pillarCount)}
                      </span>
                    </span>
                  </div>
                  <ul key={`metrics-${activeNode}`} className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {activePillarData.metrics.map((m, idx) => (
                      <li
                        key={idx}
                        style={{ animationDelay: `${idx * 90}ms` }}
                        className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white p-3 text-xs font-bold text-neutral-900 animate-in fade-in zoom-in-95 fill-mode-backwards duration-500 motion-reduce:animate-none"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
