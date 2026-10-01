'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Play, PawPrint } from 'lucide-react';

// URL Aset Gambar Maskot Impact Hero
export const IMPACT_HERO_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ec99649f-6fc4-4fa3-831e-6a9a6bb495ef.png';

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[640px] sm:min-h-[700px] lg:min-h-[760px] overflow-hidden select-none bg-gradient-to-b from-[#eaf8f5] via-[#f2faf7] to-[#e6f7f3] pt-20 pb-16 sm:pb-24">
      {/* 
        ========================================================================
        1. ATMOSPHERIC BACKGROUND GRADIENTS & BLUR ACCENTS
        ========================================================================
      */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {/* Soft Radial Sky Highlights */}
        <div className="absolute top-0 right-1/4 h-[500px] w-[500px] rounded-full bg-radial from-white/90 via-sky-100/40 to-transparent blur-3xl" />
        <div className="absolute -left-20 top-12 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-sky-200/25 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-72 w-[450px] rounded-full bg-mint-200/30 blur-3xl" />
      </div>

      {/* Decorative Natural Corner Blur */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-40 opacity-40">
        <div className="absolute -left-12 top-16 h-56 w-28 rotate-[-25deg] rounded-full bg-emerald-300/30 blur-md" />
        <div className="absolute -left-8 top-60 h-48 w-24 rotate-[20deg] rounded-full bg-lime-200/40 blur-md" />
      </div>

      {/* 
        ========================================================================
        2. HERO CONTAINER & CONTENT GRID
        ========================================================================
      */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16">
        <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-12">
          
          {/* ================= KIRI: TEKS & CALL TO ACTION (5/12) ================= */}
          <div className="relative z-10 lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Badge Indicator */}
            <div 
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest backdrop-blur-md shadow-xs"
              style={{ color: 'var(--color-brand-dark, #064E3B)' }}
            >
              <PawPrint className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600" />
              <span>OUR IMPACT</span>
            </div>

            {/* Headline */}
            <h1 
              className="font-handwriting text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-black leading-[1.02] tracking-tight"
              style={{ color: 'var(--color-brand-dark, #064E3B)' }}
            >
              Real Change.
              <br />
              <span className="relative inline-block mt-1">
                Lasting Impact.
                {/* Underline Highlight Brush */}
                <span 
                  className="absolute -bottom-1.5 left-0 h-2 w-full rounded-full opacity-80 -rotate-1 pointer-events-none"
                  style={{ backgroundColor: 'var(--color-brand-mint, #D1FAE5)' }}
                />
              </span>
              <span className="ml-2 text-rose-400 font-normal">♡</span>
            </h1>

            {/* Paragraph Subtitle */}
            <p 
              className="mt-6 max-w-md text-sm sm:text-base leading-relaxed font-medium"
              style={{ color: 'var(--color-neutral-600, #64748B)' }}
            >
              Together, we&apos;re building a kinder, healthier, and more connected
              world for animals. Here&apos;s how Anima Unity makes a difference —
              and what we&apos;ve achieved so far.
            </p>

            {/* CTA Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#impact-dashboard"
                className="inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  backgroundImage: 'linear-gradient(to bottom, var(--color-brand-dark, #064E3B), #052317)',
                  borderWidth: '1px',
                  borderColor: 'var(--color-brand-forest, #047857)',
                }}
              >
                <span>See Our Progress</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </a>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-slate-200/90 bg-white/90 px-5 py-3.5 text-xs sm:text-sm font-bold text-slate-700 shadow-xs backdrop-blur-md transition-all hover:bg-white hover:shadow-md active:scale-95"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-50 border border-emerald-200">
                  <Play className="ml-0.5 h-3 w-3 fill-emerald-700 text-emerald-700" />
                </span>
                <span>Watch Our Story</span>
              </button>
            </div>
          </div>

          {/* ================= KANAN: VISUAL MASCOT ARTWORK (7/12) ================= */}
          <div className="relative z-10 lg:col-span-7 flex flex-col items-center justify-center min-h-[360px] sm:min-h-[460px] lg:min-h-[520px]">
            
            {/* Handwritten Floating Annotation (Upper Right) */}
            <div 
              className="absolute -top-4 right-2 sm:top-2 sm:right-6 rotate-[-6deg] text-right font-handwriting font-black z-20 pointer-events-none select-none"
              style={{ color: 'var(--color-brand-dark, #064E3B)' }}
            >
              <span className="block text-xs sm:text-base leading-tight">Small Actions.</span>
              <span className="block text-base sm:text-2xl font-black leading-tight">
                Big Impact. <span className="text-rose-400 font-normal">♡</span>
              </span>
            </div>

            {/* Backdrop Soft Glow under Mascots */}
            <div 
              className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-[60%] rounded-full blur-2xl pointer-events-none -z-10"
              style={{ backgroundColor: 'var(--color-brand-mint, #D1FAE5)', opacity: 0.6 }}
            />

            {/* Mascot Image Container */}
            <div className="relative w-full max-w-[540px] sm:max-w-[620px]">
              
              {/* Ground Shadow Base */}
              <div 
                className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[90%] h-8 blur-lg rounded-full pointer-events-none"
                style={{ 
                  background: 'linear-gradient(to right, transparent, var(--color-brand-dark, #064E3B), transparent)',
                  opacity: 0.25 
                }} 
              />

              {/* Main Panoramic Mascot Image */}
              <img
                src={IMPACT_HERO_IMAGE}
                alt="Anima Unity Impact Mascots"
                loading="eager"
                referrerPolicy="no-referrer"
                className="relative z-10 w-full h-auto object-contain drop-shadow-sm transition-transform duration-500 hover:scale-[1.01]"
              />
            </div>

          </div>

        </div>
      </div>

      {/* 
        ========================================================================
        3. BOTTOM ORGANIC TRANSITION OVERLAY
        ========================================================================
      */}
      <div className="absolute bottom-0 left-1/2 h-12 w-[90%] -translate-x-1/2 translate-y-1/2 rounded-[50%] bg-white/60 blur-xl pointer-events-none" />
    </section>
  );
}

export default HeroSection;
