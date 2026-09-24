'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Play, QrCode, HeartHandshake, Network, Users, ShieldCheck, Sparkles, Heart } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

type NodeId = 'identity' | 'integration' | 'relationships' | 'community';
type NodeKey = Exclude<NodeId, 'identity'>;

const DESKTOP_NODE_LAYOUT: Record<NodeKey, { num: string; icon: LucideIcon; pos: string; path: string }> = {
  integration: {
    num: '02',
    icon: Network,
    pos: 'top-[2%] left-[92%]',
    path: 'M 380 180 C 430 140, 490 90, 540 30',
  },
  relationships: {
    num: '03',
    icon: HeartHandshake,
    pos: 'top-[92%] left-[8%]',
    path: 'M 220 320 C 170 370, 110 420, 60 460',
  },
  community: {
    num: '04',
    icon: Users,
    pos: 'top-[92%] left-[92%]',
    path: 'M 380 320 C 430 370, 490 420, 540 460',
  },
};

const MOBILE_NODE_LAYOUT: Record<NodeKey, { num: string; icon: LucideIcon; path: string; label: string }> = {
  integration: {
    num: '02',
    icon: Network,
    path: 'M 160 170 L 160 210 C 160 220, 55 220, 55 240',
    label: 'Integration',
  },
  relationships: {
    num: '03',
    icon: HeartHandshake,
    path: 'M 160 170 L 160 240',
    label: 'Relationships',
  },
  community: {
    num: '04',
    icon: Users,
    path: 'M 160 170 L 160 210 C 160 220, 265 220, 265 240',
    label: 'Community',
  },
};

const NODE_ORDER: NodeKey[] = ['integration', 'relationships', 'community'];

export function HeroSection() {
  const { dictionary } = useLocale();
  const { hero } = dictionary;
  const [activeHoverNode, setActiveHoverNode] = useState<NodeKey | null>(null);

  const isNodeDominant = (node: NodeKey) => activeHoverNode === node;
  const isNodeSoftened = (node: NodeKey) => activeHoverNode !== null && activeHoverNode !== node;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-pink-50/80 via-white to-white pt-24 pb-16 sm:pt-28 lg:pt-36 lg:pb-24 select-none">
      {/* HANDWRITTEN DECORATION - DESKTOP ONLY */}
      <div className="absolute top-28 right-8 hidden xl:block transform rotate-[-6deg] pointer-events-none z-10">
        <span className="font-handwriting text-2xl font-bold text-pink-500 tracking-wide drop-shadow-xs">
          Better Identity. <br /> Brighter Future.
        </span>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* LEFT: COPYWRITING & ACTION */}
          <div className="flex flex-col items-start lg:col-span-6 space-y-6 z-20">
            
            {/* CATEGORY TAG & SUBTITLE */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-wider text-pink-600 uppercase">
              <span className="rounded-md bg-pink-100/90 px-2.5 py-1 text-pink-700 shadow-2xs">
                {hero?.pill || 'ANIMAL WELFARE'}
              </span>
              <span className="text-pink-300 font-normal">•</span>
              <span className="text-slate-500 font-semibold">DIGITAL ECOSYSTEM</span>
            </div>

            {/* MAIN HEADLINE */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.08] tracking-tight">
              {hero?.titleLead || 'Every Animal'} <br />
              {hero?.titleMiddle || 'Deserves an'} <br />
              <span className="text-pink-600 relative inline-block">
                {hero?.titleHighlight || 'Identity.'}
                <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-pink-300/80" />
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              {hero?.description ||
                'Anima Unity menghubungkan hewan, manusia, dan seluruh ekosistem animal welfare dalam satu pengalaman digital — mulai dari identitas, kesehatan, adopsi, komunitas, hingga aksi bersama.'}
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-pink-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-500/25 transition-all hover:bg-pink-700 hover:shadow-pink-500/35 active:scale-[0.98]"
              >
                <span>{hero?.ctaPrimary || 'Mulai Sekarang'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 shadow-xs transition-all hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98]"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                  <Play className="h-3 w-3 fill-pink-600 ml-0.5" />
                </div>
                <span>{hero?.ctaSecondary || 'Tonton Video'}</span>
              </button>
            </div>

            {/* LIVE COMMUNITY SOCIAL PROOF */}
            <div className="pt-2 flex items-center gap-3">
              <div className="flex -space-x-2 overflow-hidden p-0.5">
                <Image
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="User Avatar"
                  width={32}
                  height={32}
                  unoptimized
                />
                <Image
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80"
                  alt="User Avatar"
                  width={32}
                  height={32}
                  unoptimized
                />
                <Image
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80"
                  alt="User Avatar"
                  width={32}
                  height={32}
                  unoptimized
                />
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-100 ring-2 ring-white text-[10px] font-bold text-pink-600">
                  +1.2k
                </div>
              </div>
              <div className="text-xs text-slate-600 font-medium">
                <span className="font-bold text-slate-900 block">1,200+ Hewan Terdaftar</span>
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Heart className="h-3 w-3 text-pink-500 fill-pink-500" /> Didukung Komunitas & Vet
                </span>
              </div>
            </div>

          </div>

          {/* RIGHT: INTERACTIVE SVG ECOSYSTEM & PET ID CARD */}
          <div className="relative lg:col-span-6 flex flex-col items-center justify-center pt-2 lg:pt-0">
            
            {/* 1. DESKTOP/TABLET CONTAINER (ORIGINAL DESKTOP LAYOUT) */}
            <div className="hidden sm:relative sm:block aspect-[600/500] w-full max-w-[620px]">
              {/* ORBIT RINGS */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[50%] z-0 aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-dashed border-pink-300/60 [animation-duration:80s]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[50%] z-0 aspect-square w-[98%] -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-slate-200/80 [animation-direction:reverse] [animation-duration:120s]"
              />

              {/* DESKTOP SVG CONNECTOR LINES */}
              <svg
                aria-hidden
                viewBox="0 0 600 500"
                preserveAspectRatio="xMidYMid meet"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              >
                {NODE_ORDER.map((node) => {
                  const dominant = isNodeDominant(node);
                  const softened = isNodeSoftened(node);
                  const pathId = `dt-path-${node}`;
                  return (
                    <g
                      key={node}
                      className={`text-pink-500 transition-opacity duration-300 ${
                        softened ? 'opacity-20' : 'opacity-100'
                      }`}
                    >
                      <path
                        id={pathId}
                        d={DESKTOP_NODE_LAYOUT[node].path}
                        fill="none"
                        stroke="currentColor"
                        strokeDasharray={dominant ? undefined : '4 6'}
                        style={{
                          strokeWidth: dominant ? 2.5 : 1.5,
                          opacity: dominant ? 1 : 0.6,
                        }}
                      />
                      <circle r={dominant ? 5 : 3.5} fill="currentColor">
                        <animateMotion dur="3.2s" repeatCount="indefinite">
                          <mpath href={`#${pathId}`} />
                        </animateMotion>
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* DESKTOP PET ID CARD */}
              <div className="absolute left-1/2 top-[50%] z-20 w-[54%] -translate-x-1/2 -translate-y-1/2">
                <div className="relative overflow-hidden rounded-3xl border border-white/90 bg-white/95 p-4 shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-[1.01] hover:shadow-pink-500/10">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                        <Sparkles className="h-3.5 w-3.5" />
                      </div>
                      <span className="font-heading text-xs font-black tracking-wider text-slate-800 uppercase">
                        Digital Pet ID
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600 border border-emerald-200/60">
                      <ShieldCheck className="h-3 w-3" />
                      Verified
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 relative aspect-square w-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-100 shadow-inner">
                      <Image
                        src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80"
                        alt="Luna Pet Identity"
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="col-span-7 space-y-1.5 text-left">
                      <div>
                        <h3 className="font-heading text-lg font-black text-slate-900 leading-tight">
                          Luna 🐾
                        </h3>
                        <p className="text-[11px] font-medium text-slate-500">Domestic Short Hair</p>
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-[10px] bg-slate-50/80 p-2 rounded-xl border border-slate-100">
                        <div>
                          <span className="block text-slate-400 font-medium">Gender</span>
                          <span className="font-bold text-slate-700">Female ♀</span>
                        </div>
                        <div>
                          <span className="block text-slate-400 font-medium">Status</span>
                          <span className="font-bold text-pink-600">Sterilized</span>
                        </div>
                      </div>
                      <div className="text-[10px]">
                        <span className="text-slate-400 font-medium">Microchip ID:</span>
                        <span className="block font-mono font-bold text-slate-800 tracking-tight">
                          AU-9823-8812
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between bg-pink-50/50 -mx-4 -mb-4 p-3 px-4">
                    <div className="text-left">
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-pink-600">
                        Anima Unity Ecosystem
                      </span>
                      <span className="block text-[10px] text-slate-500 font-medium">
                        Scan to View Health Records
                      </span>
                    </div>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-900 shadow-xs border border-pink-100">
                      <QrCode className="h-5 w-5 text-pink-600" />
                    </div>
                  </div>
                </div>
              </div>

              {/* DESKTOP NODES */}
              {NODE_ORDER.map((node) => {
                const { num, icon: Icon, pos } = DESKTOP_NODE_LAYOUT[node];
                const dominant = isNodeDominant(node);
                const softened = isNodeSoftened(node);
                return (
                  <div
                    key={node}
                    onMouseEnter={() => setActiveHoverNode(node)}
                    onMouseLeave={() => setActiveHoverNode(null)}
                    className={`absolute ${pos} z-30 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-2 rounded-2xl border bg-white/95 p-2.5 shadow-md backdrop-blur-xs transition-all duration-300 ${
                      dominant
                        ? 'border-pink-500 shadow-xl scale-110 bg-white'
                        : softened
                        ? 'border-slate-200 opacity-40'
                        : 'border-slate-200/80 hover:border-pink-300'
                    }`}
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="text-left">
                      <span className="block font-mono text-[8px] font-bold text-slate-400">{num}</span>
                      <span className="block font-heading text-[11px] font-bold text-slate-800 capitalize">
                        {node}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>


            {/* 2. MOBILE ONLY CONTAINER (VERTICAL FLOW TO HORIZONTAL BOTTOM NODES) */}
            <div className="relative block sm:hidden w-full max-w-[340px] pt-2">
              
              {/* MOBILE SVG ANIMATED VERTICAL FLOW */}
              <svg
                aria-hidden
                viewBox="0 0 320 260"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              >
                {NODE_ORDER.map((node, index) => {
                  const pathId = `mb-path-${node}`;
                  return (
                    <g key={`mb-g-${node}`} className="text-pink-500">
                      <path
                        id={pathId}
                        d={MOBILE_NODE_LAYOUT[node].path}
                        fill="none"
                        stroke="currentColor"
                        strokeDasharray="3 4"
                        style={{ strokeWidth: 1.5, opacity: 0.7 }}
                      />
                      <circle r={3.5} fill="currentColor">
                        <animateMotion
                          dur={`${2.2 + index * 0.3}s`}
                          repeatCount="indefinite"
                        >
                          <mpath href={`#${pathId}`} />
                        </animateMotion>
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* MOBILE PET ID CARD */}
              <div className="relative z-20 w-full mb-12">
                <div className="relative overflow-hidden rounded-3xl border border-white/90 bg-white/95 p-3.5 shadow-xl backdrop-blur-md">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                    <div className="flex items-center gap-1.5">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                        <Sparkles className="h-3 w-3" />
                      </div>
                      <span className="font-heading text-[11px] font-black tracking-wider text-slate-800 uppercase">
                        Digital Pet ID
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-600 border border-emerald-200/60">
                      <ShieldCheck className="h-3 w-3" />
                      Verified
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-2.5 items-center">
                    <div className="col-span-5 relative aspect-square w-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-100 shadow-inner">
                      <Image
                        src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80"
                        alt="Luna Pet Identity"
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="col-span-7 space-y-1 text-left">
                      <div>
                        <h3 className="font-heading text-base font-black text-slate-900 leading-tight">
                          Luna 🐾
                        </h3>
                        <p className="text-[10px] font-medium text-slate-500">Domestic Short Hair</p>
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-[9px] bg-slate-50/80 p-1.5 rounded-xl border border-slate-100">
                        <div>
                          <span className="block text-slate-400 font-medium">Gender</span>
                          <span className="font-bold text-slate-700">Female ♀</span>
                        </div>
                        <div>
                          <span className="block text-slate-400 font-medium">Status</span>
                          <span className="font-bold text-pink-600">Sterilized</span>
                        </div>
                      </div>
                      <div className="text-[9px]">
                        <span className="text-slate-400 font-medium">Microchip ID:</span>
                        <span className="block font-mono font-bold text-slate-800 tracking-tight">
                          AU-9823-8812
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between bg-pink-50/50 -mx-3.5 -mb-3.5 p-2.5 px-3.5">
                    <div className="text-left">
                      <span className="block text-[8px] font-bold uppercase tracking-wider text-pink-600">
                        Anima Unity Ecosystem
                      </span>
                      <span className="block text-[9px] text-slate-500 font-medium">
                        Scan to View Health Records
                      </span>
                    </div>
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white text-slate-900 shadow-xs border border-pink-100">
                      <QrCode className="h-3.5 w-3.5 text-pink-600" />
                    </div>
                  </div>
                </div>
              </div>

              {/* MOBILE HORIZONTAL BOTTOM NODES */}
              <div className="relative z-30 grid grid-cols-3 gap-2 w-full">
                {NODE_ORDER.map((node) => {
                  const { num, icon: Icon, label } = MOBILE_NODE_LAYOUT[node];
                  return (
                    <div
                      key={`mb-bottom-${node}`}
                      className="flex flex-col items-center justify-center p-2 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-center"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-pink-50 text-pink-600 mb-1">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <span className="font-mono text-[8px] font-bold text-slate-400 leading-none">
                        {num}
                      </span>
                      <span className="font-heading text-[10px] font-bold text-slate-800 capitalize mt-0.5">
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
