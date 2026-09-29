'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

export function CtaSection() {
  const { dictionary } = useLocale();
  const { cta } = dictionary;

  return (
    <section className="relative w-full bg-white py-8 sm:py-12 select-none overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Outer Banner Box */}
        <div className="relative w-full min-h-[220px] sm:min-h-[260px] lg:min-h-[280px] rounded-[28px] sm:rounded-[36px] overflow-hidden border border-emerald-100/80 bg-gradient-to-r from-[#EAF7F2] via-[#F4FAF7] to-[#E3F5EC] p-6 sm:p-10 flex items-center shadow-xs">
          
          {/* BACKGROUND LANDSCAPE GARDEN (Separated asset or gentle overlay) */}
          <div className="absolute inset-0 bg-[radial-gradient(#14A068_0.75px,transparent_0.75px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

          {/* KONTEN TEKS & TOMBOL (Kiri / Tengah) */}
          <div className="relative z-10 flex flex-col items-start text-left max-w-md lg:max-w-xl">
            
            {/* Title */}
            <h2 className="font-handwriting text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2E21] tracking-tight leading-tight">
              {cta?.title || 'Be part of a kinder world.'}
            </h2>

            {/* Subtitle */}
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm lg:text-base font-semibold text-[#375245] leading-relaxed">
              {cta?.description || 'Together, we can make a difference.'}
            </p>

            {/* CTA Button */}
            <div className="mt-4 sm:mt-5">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0F2E21] px-6 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#0F2E21]/20 transition-all duration-300 hover:bg-[#14A068] active:scale-95"
              >
                <span>{cta?.button || 'Get Started'}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

          </div>

          {/* KUCING TIDUR DI POJOK KANAN (Dikunci ukurannya agar tidak menutupi teks) */}
          <div className="absolute right-[-20px] sm:right-0 -bottom-6 sm:-bottom-8 w-[180px] sm:w-[280px] lg:w-[360px] pointer-events-none z-0 opacity-90 sm:opacity-100">
            <img
              src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/3ae3aa4f-7df8-4e45-a250-a6d2d9446891.png"
              alt="Sleeping Cat Mascot"
              className="w-full h-auto object-contain object-bottom"
            />
          </div>

          {/* DOODLE TEXT "Every animal counts!" */}
          <div className="absolute right-4 sm:right-12 top-4 sm:top-8 hidden md:block pointer-events-none z-10 -rotate-6">
            <span className="font-handwriting text-sm sm:text-base font-extrabold text-[#0F2E21] leading-tight block">
              Every <br />
              animal <br />
              counts! <span className="text-rose-500 font-sans">♡</span>
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default CtaSection;
