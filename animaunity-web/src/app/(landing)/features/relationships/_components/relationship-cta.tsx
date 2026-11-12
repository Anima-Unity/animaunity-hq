'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

export function RelationshipCta() {
  const { dictionary } = useLocale();
  const t = dictionary.relationshipCta;

  // Placeholder untuk maskot dan latar belakang lanskap
  const mascotGroupImage = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ec99649f-6fc4-4fa3-831e-6a9a6bb495ef.png";
  const bgLandscapeUrl = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop";

  return (
    <section className="relative w-full overflow-hidden bg-[#eaf7fe] pt-24 pb-20 select-none lg:pt-32 lg:pb-32">
      
      {/* ============ BACKGROUND & MASKING ============ */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgLandscapeUrl} 
          alt={t.bgAlt} 
          className="h-full w-full object-cover opacity-50"
        />
        {/* Gradien pelindung: Transparan di area maskot (kiri), Solid/Putih di area teks (kanan) */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/80 to-white lg:bg-gradient-to-r lg:from-white/10 lg:via-white/80 lg:to-white"></div>
      </div>

      {/* WAVE TOP SEPARATOR */}
      <div className="absolute top-0 left-0 right-0 z-20 w-full overflow-hidden leading-none rotate-180">
        <svg className="relative block h-10 w-full text-white sm:h-14 lg:h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="container relative z-30 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:items-center lg:gap-8">
          
          {/* ============ LEFT: MASCOTS & DOODLE ============ */}
          <div className="relative flex w-full max-w-[550px] justify-center lg:w-1/2 lg:justify-start">
            
            {/* Floating Text Doodle */}
            <div className="absolute -left-2 -top-10 z-40 -rotate-12 font-handwriting text-[#0f2e21] transition-transform duration-500 hover:-rotate-6 sm:left-4 lg:-top-16 lg:left-10">
              <span className="block whitespace-pre-line text-xl font-bold leading-tight sm:text-2xl">{t.floatingText} <span className="text-pink-500">♡</span></span>
            </div>
            
            {/* Mascot Group Image */}
            <img 
              src={mascotGroupImage} 
              alt={t.mascotAlt} 
              className="relative z-30 w-full object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          {/* ============ RIGHT: TEXT CONTENT & CTA ============ */}
          <div className="w-full text-center lg:w-1/2 lg:max-w-xl lg:text-left">
            
            {/* Kicker / Badge */}
            <div className="mb-4 inline-block">
              <span className="text-[11px] font-black tracking-[0.2em] text-[#475569] uppercase">
                {t.kicker}
              </span>
            </div>
            
            {/* Headline */}
            <h2 className="mb-6 text-[40px] font-black leading-[1.1] tracking-tight text-[#0f2e21] sm:text-5xl lg:text-[56px]">
              {t.titleLead}{' '}
              <span className="relative inline-block font-handwriting text-emerald-800">
                {t.titleHighlight}
                <span className="absolute -right-10 -top-2 rotate-12 text-3xl font-normal text-pink-500 sm:text-4xl">
                  ♡
                </span>
                {/* SVG Pink Underline */}
                <svg
                  className="absolute -bottom-2 left-0 h-2.5 w-[95%] text-pink-500"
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
            </h2>
            
            {/* Paragraph */}
            <p className="mx-auto mb-10 max-w-md text-[15px] font-medium leading-relaxed text-neutral-600 sm:text-base lg:mx-0">
              {t.description}
            </p>
            
            {/* Button */}
            <div className="flex justify-center lg:justify-start">
              <Link 
                href="#join-community"
                className="group flex items-center gap-2 rounded-full bg-[#093828] px-8 py-4 text-[15px] font-bold text-white shadow-[0_10px_30px_-10px_rgba(9,56,40,0.5)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#06291d] hover:shadow-[0_20px_40px_-15px_rgba(9,56,40,0.6)] active:translate-y-0 active:scale-[0.98]"
              >
                {t.button}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

          </div>

        </div>
      </div>

      {/* WAVE BOTTOM SEPARATOR */}
      <div className="absolute bottom-0 left-0 right-0 z-20 w-full overflow-hidden leading-none">
        <svg className="relative block h-10 w-full text-white sm:h-14 lg:h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

    </section>
  );
}
