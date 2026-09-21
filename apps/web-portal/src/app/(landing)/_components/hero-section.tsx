'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { ArrowDown, ArrowUpRight, HeartHandshake, Network, QrCode, Users } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import { THEME, type NodeId } from './landing-ui';

type NodeKey = Exclude<NodeId, 'identity'>;

const DISPLAY = 'font-[family-name:var(--font-space-grotesk)]';

/* Koordinat mengikuti viewBox SVG 600x560 supaya garis & kartu selalu presisi. */
const NODE_LAYOUT: Record<NodeKey, { num: string; icon: LucideIcon; pos: string; path: string }> = {
  integration: {
    num: '02',
    icon: Network,
    pos: 'left-[84%] top-[12.5%]',
    path: 'M300 270 C 380 260, 470 180, 505 70',
  },
  relationships: {
    num: '03',
    icon: HeartHandshake,
    pos: 'left-[16%] top-[87.5%]',
    path: 'M300 270 C 220 280, 130 380, 95 490',
  },
  community: {
    num: '04',
    icon: Users,
    pos: 'left-[84%] top-[87.5%]',
    path: 'M300 270 C 340 380, 440 440, 505 490',
  },
};

const NODE_ORDER: NodeKey[] = ['integration', 'relationships', 'community'];

const REVEAL =
  'animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-backwards motion-reduce:animate-none';
const delay = (ms: number): React.CSSProperties => ({ animationDelay: `${ms}ms` });

interface DesktopNodeProps {
  node: NodeKey;
  label: string;
  description: string;
  dominant: boolean;
  softened: boolean;
  index: number;
  onActivate: () => void;
  onDeactivate: () => void;
}

function DesktopNode({
  node,
  label,
  description,
  dominant,
  softened,
  index,
  onActivate,
  onDeactivate,
}: DesktopNodeProps) {
  const { num, icon: Icon, pos } = NODE_LAYOUT[node];
  const t = THEME[node];

  return (
    <div
      tabIndex={0}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      style={delay(400 + index * 150)}
      className={`absolute ${pos} z-20 w-[32%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-card border bg-card p-3 outline-none transition-all duration-300 animate-in fade-in zoom-in-95 fill-mode-backwards motion-reduce:animate-none focus-visible:ring-2 focus-visible:ring-ring ${
        dominant
          ? `${t.border} shadow-lift`
          : softened
          ? 'border-border opacity-50'
          : 'border-border shadow-flat'
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-control ${t.soft} ${t.text}`}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0">
          <span className="block font-mono text-[10px] font-bold text-muted-foreground">{num}</span>
          <span className={`block text-xs font-bold leading-tight text-foreground ${DISPLAY}`}>{label}</span>
        </div>
      </div>
      <p className="mt-2 text-[11px] leading-snug text-muted-foreground">{description}</p>
      <span
        className={`mt-3 block h-0.5 rounded-full transition-all duration-300 ${t.dot} ${
          dominant ? 'w-full' : 'w-6'
        }`}
      />
    </div>
  );
}

export function HeroSection() {
  const { dictionary, locale } = useLocale();
  const { hero } = dictionary;
  const isId = locale.startsWith('id');

  const [activeHoverNode, setActiveHoverNode] = useState<NodeKey | null>(null);

  const isNodeDominant = (node: NodeKey) => activeHoverNode === node;
  const isNodeSoftened = (node: NodeKey) => activeHoverNode !== null && activeHoverNode !== node;

  const identity = THEME.identity;

  return (
    <section className="relative pt-28 pb-20 md:pt-40 md:pb-36 bg-background border-b border-border overflow-hidden select-none">
      {/* WATERMARK */}
      <div
        aria-hidden
        className={`pointer-events-none absolute top-8 left-1/2 z-0 -translate-x-1/2 whitespace-nowrap text-[14vw] font-bold leading-none tracking-tighter text-foreground/[0.03] ${DISPLAY}`}
      >
        ANIMA UNITY
      </div>

      {/* STRUCTURE GRID (fade di tepi) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 space-y-12 sm:space-y-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8 z-10">
            <div
              style={delay(0)}
              className={`inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-primary-ink ${REVEAL}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/50 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span>{hero.pill}</span>
            </div>

            <h1
              style={delay(120)}
              className={`text-4xl sm:text-6xl xl:text-7xl font-bold text-foreground leading-[1.02] ${REVEAL}`}
            >
              {hero.titleLead}{' '}
              <span className="text-primary relative inline-block">
                {hero.titleHighlight}
                <span
                  aria-hidden
                  style={delay(700)}
                  className="absolute -bottom-1 left-0 h-[0.08em] w-full rounded-full bg-sand animate-in fade-in slide-in-from-left-8 duration-1000 fill-mode-backwards motion-reduce:animate-none"
                />
              </span>{' '}
              {hero.titleEnd}
            </h1>

            <p
              style={delay(240)}
              className={`text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl ${REVEAL}`}
            >
              {hero.description}
            </p>

            <div
              style={delay(360)}
              className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 ${REVEAL}`}
            >
              <Link
                href="/register"
                className={`group inline-flex items-center justify-center gap-2 rounded-control border border-primary-dark bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-flat transition-colors hover:bg-primary-dark active:translate-y-px ${DISPLAY}`}
              >
                <span>{hero.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <a
                href="#ecosystem"
                className={`group inline-flex items-center justify-center gap-2 rounded-control border border-border bg-card px-7 py-3.5 text-sm font-bold text-foreground shadow-flat transition-colors hover:border-primary hover:text-primary-ink ${DISPLAY}`}
              >
                <span>{hero.ctaSecondary}</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* RIGHT: ECOSYSTEM CANVAS (DESKTOP) */}
          <div className="hidden sm:flex lg:col-span-7 items-center justify-center">
            <div className="relative aspect-[600/560] w-full max-w-[600px]">
              {/* Orbit rings */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[48%] z-0 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-dashed border-border [animation-duration:80s] motion-reduce:animate-none"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-sand" />
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[48%] z-0 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-border/60 [animation-direction:reverse] [animation-duration:120s] motion-reduce:animate-none"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-primary" />
              </div>

              {/* Connector lines + signal packets */}
              <svg
                aria-hidden
                viewBox="0 0 600 560"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                {NODE_ORDER.map((node) => {
                  const dominant = isNodeDominant(node);
                  const softened = isNodeSoftened(node);
                  const t = THEME[node];
                  const pathId = `hero-path-${node}`;
                  return (
                    <g
                      key={node}
                      className={`${t.line} transition-opacity duration-300 ${
                        softened ? 'opacity-20' : 'opacity-100'
                      }`}
                    >
                      <path
                        id={pathId}
                        d={NODE_LAYOUT[node].path}
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeDasharray={dominant ? undefined : '4 6'}
                        vectorEffect="non-scaling-stroke"
                        style={{
                          strokeWidth: dominant ? 2.5 : 1.5,
                          opacity: dominant ? 1 : 0.6,
                          transition: 'stroke-width 300ms, opacity 300ms',
                        }}
                      />
                      <g className="motion-reduce:hidden">
                        <circle r={dominant ? 5 : 3.5} fill="currentColor">
                          <animateMotion dur="3.2s" repeatCount="indefinite">
                            <mpath href={`#${pathId}`} />
                          </animateMotion>
                        </circle>
                        <circle r={dominant ? 5 : 3.5} fill="currentColor">
                          <animateMotion dur="3.2s" begin="-1.6s" repeatCount="indefinite">
                            <mpath href={`#${pathId}`} />
                          </animateMotion>
                        </circle>
                      </g>
                    </g>
                  );
                })}
              </svg>

              {/* IDENTITY HUB */}
              <div
                style={delay(200)}
                className="absolute left-1/2 top-[48%] z-20 w-[44%] -translate-x-1/2 -translate-y-1/2 animate-in fade-in zoom-in-95 duration-700 fill-mode-backwards motion-reduce:animate-none"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className={`flex h-5 min-w-5 items-center justify-center rounded-control px-1 font-mono text-[10px] font-bold ${identity.soft} ${identity.text}`}
                  >
                    01
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-foreground">
                    {hero.pillars.identity}
                  </span>
                </div>

                <div className="relative space-y-3 overflow-hidden rounded-card border border-border bg-card p-5 pt-6 shadow-lift transition-colors duration-300 hover:border-primary">
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />

                  <div className="flex items-center justify-between gap-3 border-b border-border pb-2 font-mono text-xs">
                    <div className="flex items-center gap-2 font-bold text-foreground">
                      <QrCode className="h-4 w-4 text-primary-ink" />
                      <span>{hero.artifact.tagLabel}</span>
                    </div>
                    <span className="text-[10px] font-bold text-primary-ink">{hero.artifact.tagId}</span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className={`text-base font-bold leading-tight text-foreground ${DISPLAY}`}>
                        {hero.artifact.name}
                      </div>
                      <div className="text-[11px] text-muted-foreground">{hero.artifact.species}</div>
                    </div>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-[9px] font-bold text-primary-foreground">
                      AU
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-2 text-[10px]">
                    <span className="text-muted-foreground">{hero.artifact.guardianLabel}:</span>
                    <span className="font-bold text-foreground">{hero.artifact.guardianName}</span>
                  </div>

                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{hero.artifact.verifiedState}</span>
                  </div>
                </div>
              </div>

              {/* PILLAR NODES */}
              {NODE_ORDER.map((node, index) => (
                <DesktopNode
                  key={node}
                  node={node}
                  index={index}
                  label={hero.pillars[node]}
                  description={hero.nodeDescriptions[node]}
                  dominant={isNodeDominant(node)}
                  softened={isNodeSoftened(node)}
                  onActivate={() => setActiveHoverNode(node)}
                  onDeactivate={() => setActiveHoverNode(null)}
                />
              ))}
            </div>
          </div>

          {/* MOBILE: VERTICAL TIMELINE */}
          <div className="sm:hidden relative flex flex-col gap-7 pt-4">
            <div
              aria-hidden
              className="absolute bottom-4 left-4 top-4 w-px border-l border-dashed border-border"
            />

            <div className="relative pl-12">
              <span
                className={`absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border bg-card ${identity.border} ${identity.text}`}
              >
                <QrCode className="h-4 w-4" />
              </span>
              <div className="pb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-foreground">
                01 · {hero.pillars.identity}
              </div>
              <div className="relative space-y-2 overflow-hidden rounded-card border border-border bg-card p-4 pt-5 font-mono text-xs shadow-flat">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />
                <div className="flex items-center justify-between border-b border-border pb-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-foreground">
                    <QrCode className="h-3.5 w-3.5 text-primary-ink" />
                    <span>{hero.artifact.tagLabel}</span>
                  </div>
                  <span className="text-[9px] font-bold text-primary-ink">{hero.artifact.tagId}</span>
                </div>
                <div>
                  <div className={`text-sm font-bold text-foreground ${DISPLAY}`}>{hero.artifact.name}</div>
                  <div className="text-[10px] text-muted-foreground">{hero.artifact.species}</div>
                </div>
                <div className="flex items-center gap-1.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-primary-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>{hero.artifact.verifiedState}</span>
                </div>
              </div>
            </div>

            {NODE_ORDER.map((node) => {
              const { num, icon: Icon } = NODE_LAYOUT[node];
              const t = THEME[node];
              return (
                <div key={node} className="relative pl-12">
                  <span
                    className={`absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border bg-card ${t.border} ${t.text}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {num}
                  </div>
                  <div className={`text-sm font-bold text-foreground ${DISPLAY}`}>{hero.pillars[node]}</div>
                  <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                    {hero.nodeDescriptions[node]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* SCROLL CUE */}
        <div className="pt-12 sm:pt-20 flex flex-col items-center justify-center space-y-2 font-mono text-[10px] text-muted-foreground">
          <span className="font-bold uppercase tracking-widest">
            {isId ? 'Lanjut membaca' : 'Keep reading'}
          </span>
          <div className="h-8 sm:h-10 w-px animate-pulse bg-linear-to-b from-primary to-transparent motion-reduce:animate-none" />
        </div>
      </div>
    </section>
  );
}
