'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

export function HeroSection() {
  const { dictionary } = useLocale();
  // Asumsi dictionary untuk community disesuaikan, atau gunakan teks statis (fallback)
  const t = dictionary.community?.hero || {
    badge: "COMMUNITY",
    titleLead: "A Community",
    titleHighlight: "That Cares.",
    description: "Connect with fellow animal lovers, share experiences, get advice, and be part of a community that's making a kinder world for animals.",
    ctaPrimary: "Join Our Community",
    ctaSecondary: "Watch Video",
    statsMembers: "850+ Active Members",
    statsDesc: "People • Pets • A Kinder World",
    floatingText: "Real People\nReal Stories\nReal Impact"
  };

  const mascotGroupImage = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ec99649f-6fc4-4fa3-831e-6a9a6bb495ef.png";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#e1f3fe] via-[#e8f6ef] to-[#ffffff] pt-24 pb-20 select-none lg:pt-32 lg:pb-32">
      
      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/80 via-transparent to-transparent" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* ============ LEFT: HEADLINE (col-span-5) ============ */}
          <div className="space-y-6 text-left lg:col-span-5 relative z-20">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1 text-[10px] font-extrabold text-emerald-800 shadow-sm backdrop-blur">
              <span className="text-emerald-600">🐾</span>
              <span className="uppercase tracking-wider">{t.badge}</span>
            </div>

            {/* Headline */}
            <div className="relative pt-2">
              <h1 className="font-handwriting text-5xl sm:text-6xl lg:text-[68px] font-black leading-[1.05] tracking-tight text-[#0f2e21]">
                {t.titleLead} <br />
                <span className="relative inline-block text-[#0b3c29]">
  {t.titleHighlight}
  <span className="absolute -right-10 top-2 rotate-12 text-3xl sm:text-4xl font-normal text-pink-500">
    ♡
  </span>
  {/* SVG Hand-drawn Underline - Solid Theme Color */}
  <svg
    className="absolute -bottom-2 left-0 h-2.5 w-[95%] text-emerald-500"
    viewBox="0 0 160 15"
    fill="none"
    preserveAspectRatio="none"
  >
    <path 
      d="M2 5 C40 2, 120 8, 158 4" 
      stroke="currentColor" 
      strokeWidth="4" 
      strokeLinecap="round" 
    />
    <path 
      d="M10 11 C50 8, 110 13, 150 10" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      opacity="0.8" 
    />
  </svg>
</span>

              </h1>
            </div>

            {/* Subtitle */}
            <p className="max-w-md pt-2 text-sm font-medium leading-relaxed text-neutral-600">
              {t.description}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#join"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#093828] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition-all hover:bg-[#06291d] active:scale-[0.98]"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-neutral-200 bg-white/90 px-4 py-3 text-sm font-bold text-neutral-800 shadow-sm backdrop-blur transition-all hover:bg-white active:scale-[0.98]"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                  <Play className="ml-0.5 h-3 w-3 fill-emerald-800" />
                </div>
                <span>{t.ctaSecondary}</span>
              </button>
            </div>

            {/* Avatars & Stats */}
            <div className="flex items-center gap-3 pt-6 border-t border-emerald-900/10 w-fit pr-8">
              <div className="flex -space-x-2 overflow-hidden">
                <img className="inline-block h-8 w-8 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="User 1" />
                <img className="inline-block h-8 w-8 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" alt="User 2" />
                <img className="inline-block h-8 w-8 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" alt="User 3" />
                <img className="inline-block h-8 w-8 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&auto=format&fit=crop" alt="User 4" />
              </div>
              <div className="text-[11px] leading-snug">
                <span className="block font-bold text-neutral-900">
                  {t.statsMembers}
                </span>
                <span className="block text-neutral-500 font-medium">{t.statsDesc}</span>
              </div>
            </div>

          </div>

                    {/* ============ RIGHT: MASCOTS (col-span-7) ============ */}
          <div className="relative flex items-center justify-center lg:col-span-7 pt-24 pb-4 sm:pt-20 lg:py-0">
            
            <div className="relative w-full max-w-[600px] flex items-center justify-center">
              
              {/* Floating Text Doodle */}
              <div className="absolute -top-24 left-2 sm:-top-16 sm:left-8 lg:-top-8 lg:-left-4 z-30 font-handwriting leading-tight text-[#0b3c29] select-none -rotate-6">
                <span className="block text-sm sm:text-base font-bold whitespace-pre-line text-center">
                  {t.floatingText}
                </span>
                <svg className="mx-auto mt-1 h-6 w-6 sm:h-8 sm:w-8 text-emerald-700" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M10 10 Q 25 35 40 45" strokeLinecap="round" />
                  <path d="M30 45 L40 45 L38 35" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* GAMBAR MASCOT GROUP */}
              <img
                src={mascotGroupImage}
                alt="Anima Unity Community Mascots"
                className="relative z-20 w-full h-auto object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
              />

              {/* Teks Signboard */}
              <div className="absolute bottom-10 -right-2 sm:-right-6 lg:-right-10 z-30 font-handwriting leading-tight text-white select-none rotate-3 drop-shadow-md bg-[#8B5A2B] p-4 rounded-lg border-2 border-[#5C3A21] shadow-xl hidden md:block">
                <span className="block text-sm font-bold border-b border-white/20 pb-1 mb-1">Share</span>
                <span className="block text-sm font-bold border-b border-white/20 pb-1 mb-1">Learn</span>
                <span className="block text-sm font-bold border-b border-white/20 pb-1 mb-1">Support</span>
                <span className="block text-sm font-bold">Together ♡</span>
              </div>
            </div>
            
          </div>


        </div>
      </div>

    </section>
  );
}
