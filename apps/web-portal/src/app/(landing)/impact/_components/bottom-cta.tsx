'use client';

import React from 'react';
import { ArrowRight, Heart } from 'lucide-react';

export function BottomCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#eaf8f5] via-[#f0faf7] to-[#e4f6f1] px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 h-96 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-200/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl min-h-[260px] sm:min-h-[300px] flex items-center justify-between">
        
        {/* ================= 1. MASKOT KIRI + TEXT ANNOTATION ================= */}
        <div className="relative hidden md:flex items-end shrink-0 w-1/4 h-full">
          {/* Gambar Maskot Burung Biru */}
          <img
            src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/d8364629-7e2f-4ecc-94ad-054294342fca.png"
            alt="Anima Unity Bird Mascot"
            className="h-44 sm:h-52 lg:h-60 w-auto object-contain drop-shadow-sm select-none"
          />

          {/* Annotasi Teks Miring "More Care. More Hope. Together. ♡" */}
          <div className="absolute left-[78%] top-2 lg:top-4 w-44 -rotate-6 select-none pointer-events-none">
            <p className="font-serif italic text-xs sm:text-[14px] font-medium leading-[1.35] text-emerald-900">
              More Care.
              <br />
              More Hope.
              <br />
              <span className="relative inline-block mt-0.5 font-bold">
                Together.
                <span className="absolute -bottom-0.5 left-0 h-1 w-full rounded-full bg-pink-300 opacity-80" />
              </span>
              <span className="ml-1 text-pink-400 not-italic font-normal">♡</span>
            </p>
          </div>
        </div>

        {/* ================= 2. TENGAH: CONTENT UTAMA ================= */}
        <div className="relative z-10 flex-1 max-w-xl mx-auto text-center px-2">
          
          {/* Badge Indicator */}
          <div className="mb-3.5 flex justify-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-white/80 px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-900 backdrop-blur-xs shadow-2xs">
              <Heart className="h-3 w-3 fill-rose-500 text-rose-500" />
              <span>Make a Difference</span>
            </div>
          </div>

          {/* Headline - Sesuai Design System (Kombinasi Sans Extrabold + Serif Italic) */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black leading-[1.12] tracking-tight text-slate-900">
            Be Part of a{' '}
            <span className="font-serif italic font-normal text-emerald-900">
              Kinder World
            </span>
          </h2>

          {/* Subtitle */}
          <p className="mx-auto mt-3.5 max-w-md text-xs sm:text-sm leading-relaxed font-normal text-slate-600">
            Join our growing community and help us create lasting change for
            animals everywhere.
          </p>

          {/* CTA Button */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-900/10 transition-all duration-300 hover:bg-emerald-800 hover:scale-105 active:scale-95"
            >
              <span>Get Involved</span>
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* ================= 3. MASKOT KANAN (RUBAH & KURA-KURA) ================= */}
        <div className="relative hidden md:flex items-end justify-end shrink-0 w-1/4 h-full">
          {/* Heart Accent Decorative */}
          <div className="absolute top-2 left-6 text-pink-400 text-2xl font-serif rotate-12 select-none">
            ♡
          </div>

          {/* Gambar Maskot Rubah + Kura-kura */}
          <img
            src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/0f1fe0d5-7178-485f-b249-9f875fb79ad8.png"
            alt="Anima Unity Fox and Turtle Mascots"
            className="h-44 sm:h-52 lg:h-60 w-auto object-contain drop-shadow-sm select-none"
          />
        </div>

      </div>

      {/* Tampilan Maskot Seluler (Mobile Fallback) */}
      <div className="flex md:hidden justify-between items-end mt-6 -mb-4 opacity-90 px-4">
        <img
          src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/d8364629-7e2f-4ecc-94ad-054294342fca.png"
          alt="Bird Mascot"
          className="h-20 w-auto object-contain"
        />
        <img
          src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/0f1fe0d5-7178-485f-b249-9f875fb79ad8.png"
          alt="Fox & Turtle Mascot"
          className="h-20 w-auto object-contain"
        />
      </div>
    </section>
  );
}

export default BottomCTA;
