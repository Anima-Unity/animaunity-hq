'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, Users, Building2, Calendar, TrendingUp } from 'lucide-react';

interface Chapter02Props {
  chapterWord: string;
  isId: boolean;
}

export function Chapter02Impact({ chapterWord, isId }: Chapter02Props) {
  const [activeStat, setActiveStat] = useState<number | null>(null);

  // Data Statistik Disesuaikan dengan Token Warna Design System
  const stats = [
    {
      id: 1,
      label: isId ? 'Hewan Bahagia' : 'Happy Pets',
      value: '120K+',
      trend: '+12%',
      icon: Heart,
      iconBg: 'bg-[#E8FAF3] text-[#14A068]', // Mint Green Token
    },
    {
      id: 2,
      label: isId ? 'Anggota Aktif' : 'Active Members',
      value: '45K+',
      trend: '+8%',
      icon: Users,
      iconBg: 'bg-[#EBF5FF] text-[#2563EB]', // Sky Blue Token
    },
    {
      id: 3,
      label: isId ? 'Organisasi' : 'Organizations',
      value: '1.2K+',
      trend: '+15%',
      icon: Building2,
      iconBg: 'bg-[#F0FDFA] text-[#0D9488]', // Teal/Mint Gradient Token
    },
    {
      id: 4,
      label: isId ? 'Acara & Kampanye' : 'Events & Campaigns',
      value: '850+',
      trend: '+24%',
      icon: Calendar,
      iconBg: 'bg-[#FFF1F2] text-[#E11D48]', // Sunset/Peach Token
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white pt-20 pb-12 sm:pt-24 sm:pb-16 lg:py-20 select-none">
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          
          {/* ============ LEFT COLUMN: HEADER & CTA ============ */}
          <div className="flex flex-col items-start space-y-4 lg:col-span-5">
            
            {/* Pill Badge */}
            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-[#E8FAF3] px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#14A068] shadow-xs">
              <span className="text-[#14A068] animate-pulse">✦</span>
              <span>WHY IT MATTERS</span>
              <span className="text-neutral-300">•</span>
              <span className="text-neutral-500">{chapterWord.toUpperCase()} 02 / 03</span>
            </div>

            {/* Headline + Heart & Red Doodle Underline */}
            <h2 className="font-handwriting text-3xl sm:text-4xl lg:text-[44px] font-black leading-[1.15] text-[#0F2E21]">
              Real Connections. <br />
              <span className="relative inline-block text-[#0F2E21]">
                Lasting Impact.
                {/* Heart Doodle */}
                <span className="absolute -right-7 top-0 rotate-12 font-sans text-2xl font-normal text-rose-500 transition-transform duration-300 hover:scale-125">
                  ♡
                </span>
                {/* Red/Pink Underline Doodle */}
                <svg
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-rose-400"
                  viewBox="0 0 200 15"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path d="M2 8 C60 2, 140 12, 198 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h2>

            {/* Subtitle */}
            <p className="max-w-md text-xs sm:text-sm font-medium leading-relaxed text-[#64748B]">
              {isId
                ? 'Karena setiap hewan layak mendapatkan rumah, perawatan yang tepat, dan komunitas yang peduli.'
                : 'Because every animal deserves a home, proper care and a community that cares.'}
            </p>

            {/* CTA Button */}
            <div className="pt-1">
              <Link
                href="#impact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#14A068] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-900/10 transition-all duration-300 hover:bg-[#0E8052] hover:shadow-lg active:scale-95"
              >
                <span>{isId ? 'Dampak Kami' : 'Our Impact'}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* ============ MIDDLE COLUMN: MASCOT & HANDWRITTEN DOODLE ============ */}
          <div className="relative flex flex-col items-center justify-center my-4 lg:my-0 lg:col-span-3">
            
            {/* Small steps create big changes - HandDrawn Text & Arrow */}
            <div className="relative mb-2 flex flex-col items-center lg:absolute lg:-top-14 lg:left-0 lg:mb-0 z-20 pointer-events-none">
              <span className="font-handwriting text-sm sm:text-base font-bold italic text-[#0F2E21] tracking-wide -rotate-6 text-center leading-tight drop-shadow-xs">
                Small steps <br /> create big <br /> changes.
              </span>

              {/* Panah Doodle Menunjuk ke Maskot */}
              <svg 
                className="h-8 w-8 text-[#14A068] mt-1 sm:mt-1.5 -translate-x-1 rotate-12" 
                viewBox="0 0 32 32" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M10 4 C 14 12, 18 18, 20 25" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                />
                <path 
                  d="M14 21 L 20 25 L 23 18" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
            </div>

            {/* Maskot Kucing Hijau */}
            <div className="relative h-60 sm:h-72 lg:h-80 w-full max-w-[280px] sm:max-w-[320px] flex items-end justify-center">
              <img
                src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/404226ab-a8c2-4c38-97a5-5ba11ef465f0.png"
                alt="Anima Unity Mascot"
                className="h-full w-auto object-contain transition-transform duration-500 hover:scale-105 filter drop-shadow-sm"
              />
            </div>
          </div>

          {/* ============ RIGHT COLUMN: KPI / METRIC CARD GRID 2x2 ============ */}
          <div className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {stats.map((s) => {
                const Icon = s.icon;
                const isActive = activeStat === s.id;

                return (
                  <div
                    key={s.id}
                    onClick={() => setActiveStat(s.id)}
                    className={`group relative flex flex-col justify-between rounded-2xl border p-4 sm:p-4.5 bg-white transition-all duration-300 cursor-pointer select-none shadow-xs ${
                      isActive
                        ? 'border-[#14A068] ring-2 ring-[#14A068]/20 shadow-md -translate-y-1'
                        : 'border-slate-100 hover:border-slate-200 hover:shadow-md hover:-translate-y-1 active:scale-95'
                    }`}
                  >
                    {/* Top Row: Icon Container & Trend Indicator */}
                    <div className="flex items-center justify-between mb-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${s.iconBg}`}>
                        <Icon className="h-5 w-5 stroke-[2.2]" />
                      </div>
                      
                      {/* Trend Badge ala Design System Metric Card */}
                      <div className="flex items-center gap-0.5 text-[10px] font-bold text-[#14A068] bg-[#E8FAF3] px-1.5 py-0.5 rounded-md">
                        <TrendingUp className="h-3 w-3" />
                        <span>{s.trend}</span>
                      </div>
                    </div>

                    {/* Value & Label */}
                    <div>
                      <div className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#1F2937] leading-none mb-1">
                        {s.value}
                      </div>
                      <div className="text-[11px] sm:text-xs font-medium text-[#64748B]">
                        {s.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
