'use client';

import React from 'react';
import { 
  Heart, 
  Home, 
  Users, 
  Link as LinkIcon, 
  PawPrint,
  ArrowRight
} from 'lucide-react';

const STATS_DATA = [
  {
    icon: Heart,
    iconBg: 'bg-pink-100/60',
    iconColor: 'text-pink-500',
    hoverGradient: 'from-pink-50/50',
    value: '12.5K+',
    label: 'Adoptions',
    desc: 'Animals found their forever families.',
  },
  {
    icon: Home,
    iconBg: 'bg-emerald-100/60',
    iconColor: 'text-emerald-600',
    hoverGradient: 'from-emerald-50/50',
    value: '3.8K+',
    label: 'Foster Families',
    desc: 'Temporary care, lasting impact.',
  },
  {
    icon: Users,
    iconBg: 'bg-blue-100/60',
    iconColor: 'text-blue-500',
    hoverGradient: 'from-blue-50/50',
    value: '18.2K+',
    label: 'Active Users',
    desc: 'Building a community of animal lovers.',
  },
  {
    icon: LinkIcon,
    iconBg: 'bg-purple-100/60',
    iconColor: 'text-purple-600',
    hoverGradient: 'from-purple-50/50',
    value: '95%',
    label: 'Reunification Rate',
    desc: 'Lost pets found and reunited.',
  }
];

export function RelationshipStats() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16 lg:py-24">
      
      {/* Decorative Floral Background */}
      <div className="pointer-events-none absolute -left-10 top-0 z-0 opacity-30">
        <svg width="150" height="300" viewBox="0 0 100 200" fill="none" className="text-emerald-200">
          <path d="M0 50 C40 20, 80 80, 50 150" stroke="currentColor" strokeWidth="8" strokeLinecap="round" fill="none"/>
          <circle cx="60" cy="40" r="15" fill="currentColor" />
          <circle cx="80" cy="90" r="10" fill="currentColor" />
        </svg>
      </div>
      <div className="pointer-events-none absolute -right-10 bottom-0 z-0 opacity-30">
        <svg width="150" height="300" viewBox="0 0 100 200" fill="none" className="text-pink-100">
          <path d="M100 150 C60 180, 20 120, 50 50" stroke="currentColor" strokeWidth="8" strokeLinecap="round" fill="none"/>
          <circle cx="40" cy="160" r="15" fill="currentColor" />
          <circle cx="20" cy="110" r="10" fill="currentColor" />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-10">
          
          {/* ============ LEFT: TEXT CONTENT ============ */}
          <div className="w-full lg:w-[35%] lg:pr-4">
            
            <div className="mb-4 inline-flex items-center gap-1.5 px-1">
              <PawPrint className="h-4 w-4 text-emerald-600" />
              <span className="text-[11px] font-black tracking-[0.2em] text-emerald-800 uppercase">
                WHY RELATIONSHIPS MATTER
              </span>
            </div>
            
            <h2 className="mb-5 font-handwriting text-[42px] font-black leading-[1.05] tracking-tight text-[#0f2e21] sm:text-5xl lg:text-[52px]">
              Why Relationships<br/>
              Matter <span className="inline-block text-pink-500">♡</span>
            </h2>
            
            <p className="mb-8 text-[15px] font-medium leading-relaxed text-neutral-600 sm:text-base">
              Every adoption, foster, and connection creates a safer, healthier, and happier future for animals — and a more compassionate world for all.
            </p>

            <div className="flex max-w-sm items-center gap-4 rounded-2xl bg-[#f0fcf6] p-4 border border-emerald-50 shadow-sm transition-transform duration-300 hover:scale-[1.02]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#dcf6e8]">
                <PawPrint className="h-5 w-5 text-[#093828]" />
              </div>
              <p className="text-[13px] font-bold text-[#093828] leading-snug">
                A home is more than a place.<br/>
                <span className="text-emerald-700">It's a relationship.</span>
              </p>
            </div>
          </div>

          {/* ============ RIGHT: STATS CARDS ============ */}
          <div className="w-full lg:w-[65%]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {STATS_DATA.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={idx} 
                    className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border border-neutral-100 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/10 active:scale-[0.96] active:translate-y-0 active:shadow-md active:border-emerald-300"
                  >
                    {/* Background Reveal Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${stat.hoverGradient} via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

                    {/* Content Container */}
                    <div className="relative z-10 flex h-full flex-col">
                      
                      {/* Icon Bubble */}
                      <div className={`mb-8 flex h-[52px] w-[52px] items-center justify-center rounded-[18px] transition-all duration-300 ease-out group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-md group-active:scale-95 group-active:rotate-0 ${stat.iconBg}`}>
                        <Icon className={`h-6 w-6 transition-transform duration-300 ease-out group-hover:scale-110 ${stat.iconColor}`} />
                      </div>
                      
                      {/* Number & Title */}
                      <h3 className="text-3xl font-black tracking-tight text-[#0f2e21] transition-transform duration-300 ease-out group-hover:translate-x-1 group-active:translate-x-0">
                        {stat.value}
                      </h3>
                      <h4 className="mt-1 mb-2 text-[15px] font-bold text-[#093828] transition-transform duration-300 ease-out group-hover:translate-x-1 group-active:translate-x-0">
                        {stat.label}
                      </h4>
                      
                      {/* Description */}
                      <p className="mb-8 flex-1 text-[13px] font-medium leading-relaxed text-neutral-500 transition-colors duration-300 group-hover:text-neutral-700">
                        {stat.desc}
                      </p>
                      
                      {/* Bottom Arrow Button - Diperbaiki dengan group-active:text-white */}
                      <div className="mt-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#f0fcf6] text-emerald-600 transition-all duration-300 ease-out group-hover:bg-[#093828] group-hover:text-white group-hover:shadow-md group-active:scale-90 group-active:bg-emerald-700 group-active:text-white">
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-active:translate-x-1" />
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
