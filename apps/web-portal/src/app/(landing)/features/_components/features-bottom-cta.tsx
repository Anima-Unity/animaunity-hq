'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

// Aset Gambar Banner Panoramic Asli
export const CTA_BANNER_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/a783081e-02a6-4506-b186-207ab1f69bf9.png';

export function FeaturesBottomCta() {
  return (
    /* 
      ========================================================================
      FULL-BLEED SECTION WITH SEAMLESS NEWSLETTER TRANSITION
      ========================================================================
      `-mb-12 sm:-mb-16` compensates for parent section gaps and brings the 
      subsequent Newsletter section flush against the bottom of the CTA.
    */
    <section className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden select-none -mt-8 sm:-mt-14 pt-12 sm:pt-20 pb-4 sm:pb-6 -mb-12 sm:-mb-16">
      
      {/* 
        ========================================================================
        1. UNIFIED FULL-BLEED BACKGROUND & SINGLE ORGANIC TOP CURVE
        ========================================================================
        Single SVG path defining the top curve and filling the canvas seamlessly.
      */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <svg
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          preserveAspectRatio="none"
        >
          {/* ONE Single Path defining the top curve and filling the canvas below */}
          <path
            d="M0,50 C320,105 640,15 980,70 C1240,115 1380,35 1440,45 L1440,800 L0,800 Z"
            fill="url(#cta-unified-fullbleed-gradient)"
          />
          <defs>
            <linearGradient id="cta-unified-fullbleed-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              {/* Soft sky blue atmospheric transition stop */}
              <stop offset="0%" stopColor="#bae6fd" />
              {/* Token-mapped pastel mint stop */}
              <stop offset="25%" stopColor="var(--color-brand-mint, #D1FAE5)" stopOpacity="0.5" />
              {/* Token-mapped soft green background stop */}
              <stop offset="100%" stopColor="var(--color-brand-soft, #ECFDF5)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 
        ========================================================================
        2. ATMOSPHERIC CLOUDS
        ========================================================================
      */}
      <div 
        className="absolute top-[10%] left-[8%] w-[35vw] h-[160px] rounded-[100%] blur-3xl pointer-events-none z-0"
        style={{ backgroundColor: 'var(--color-background, #FFFFFF)', opacity: 0.4 }}
      />
      <div 
        className="absolute top-[14%] right-[5%] w-[45vw] h-[200px] rounded-[100%] blur-3xl pointer-events-none z-0"
        style={{ backgroundColor: 'var(--color-background, #FFFFFF)', opacity: 0.35 }}
      />
      <div 
        className="absolute bottom-[10%] left-[30%] w-[40vw] h-[160px] rounded-[100%] blur-3xl pointer-events-none z-0"
        style={{ backgroundColor: 'var(--color-brand-mint, #D1FAE5)', opacity: 0.4 }}
      />

      {/* 
        ========================================================================
        3. CTA CONTENT AREA (PRESERVED TYPOGRAPHY, CHARACTERS & COMPOSITION)
        ========================================================================
      */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 lg:gap-16">
          
          {/* ================= KIRI: GAMBAR MASKOT & DOODLE ================= */}
          <div className="relative w-full md:w-1/2 flex flex-col items-center justify-center">
            
            {/* Doodle Text di atas gambar maskot */}
            <div 
              className="self-start mb-1 ml-2 font-handwriting text-xs sm:text-base md:text-lg font-black leading-tight -rotate-6 z-10"
              style={{ color: 'var(--color-brand-dark, #064E3B)' }}
            >
              <span>Small Actions.</span> <br />
              <span>
                Big Impact. <span className="text-rose-500 font-normal">♡</span>
              </span>
            </div>

            {/* Gambar Maskot dengan Grounding Land Layer */}
            <div className="relative w-full max-w-[340px] sm:max-w-[420px]">
              
              {/* Ground Shadow Integration */}
              <div 
                className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-[90%] h-6 blur-md rounded-full pointer-events-none"
                style={{ 
                  background: 'linear-gradient(to right, transparent, var(--color-brand-dark, #064E3B), transparent)',
                  opacity: 0.15 
                }} 
              />
              <div 
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[75%] h-3 blur-sm rounded-full pointer-events-none"
                style={{ backgroundColor: 'var(--color-brand-dark, #064E3B)', opacity: 0.1 }}
              />

              <img
                src={CTA_BANNER_IMAGE}
                alt="Mascots Be Part of a Kinder World"
                loading="eager"
                referrerPolicy="no-referrer"
                className="relative z-10 w-full h-auto object-contain drop-shadow-xs"
              />
            </div>
          </div>

          {/* ================= KANAN: KONTEN TEKS & TOMBOL ================= */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-3 sm:space-y-4 z-10">
            
            {/* Judul Teks dengan Mahkota */}
            <div className="relative inline-block">
              <h2 
                className="font-handwriting text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-snug"
                style={{ color: 'var(--color-brand-dark, #064E3B)' }}
              >
                Be Part of a Kinder World
              </h2>
              <span className="absolute -top-3 -right-5 sm:-top-4 sm:-right-7 text-base sm:text-2xl rotate-[15deg] pointer-events-none">
                👑
              </span>
            </div>

            {/* Subtitle */}
            <p 
              className="text-xs sm:text-sm md:text-base font-semibold max-w-md leading-relaxed"
              style={{ color: 'var(--color-neutral-600, #64748B)' }}
            >
              Together, we can make a difference for every animal.
            </p>

            {/* Tombol Get Started */}
            <div className="pt-1 sm:pt-2">
              <Link
                href="/get-started"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 group"
                style={{
                  backgroundImage: 'linear-gradient(to bottom, var(--color-brand-dark, #064E3B), #052317)',
                  borderWidth: '1px',
                  borderColor: 'var(--color-brand-forest, #047857)',
                }}
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default FeaturesBottomCta;
