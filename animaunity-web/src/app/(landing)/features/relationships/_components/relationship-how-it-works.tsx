'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React from 'react';
import { 
  Heart, 
  Home, 
  CheckCircle2, 
  Calendar,
  ArrowRight,
  PawPrint,
  X,
  HeartHandshake
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

export function RelationshipHowItWorks() {
  const { dictionary } = useLocale();
  const t = dictionary.relationshipHowItWorks;

  const dogUrl = "https://images.unsplash.com/photo-1758648537883-9a9ed97e70df?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  const polaroidUrl = "https://images.unsplash.com/photo-1721907043490-d51705da24fb?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#f2fdf9] to-[#eaf7fe] py-20 lg:py-32 select-none">
      
      {/* BACKGROUND DECORATIVE LEAVES */}
      <div className="pointer-events-none absolute -left-10 top-20 z-0 opacity-40 blur-[1px]">
        <svg width="200" height="400" viewBox="0 0 100 200" fill="none" className="text-emerald-200">
          <path d="M0 50 C40 20, 80 80, 50 150" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M20 70 Q 50 50 40 90" fill="currentColor" />
          <path d="M40 120 Q 80 100 60 140" fill="currentColor" />
        </svg>
      </div>
      <div className="pointer-events-none absolute -right-10 bottom-10 z-0 opacity-40 blur-[1px]">
        <svg width="150" height="300" viewBox="0 0 100 200" fill="none" className="text-emerald-200">
          <path d="M100 150 C60 180, 20 120, 50 50" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M80 130 Q 50 150 60 110" fill="currentColor" />
          <path d="M60 80 Q 20 100 40 60" fill="currentColor" />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* ============ LEFT: CONTEXT & STEPS (col-span-5) ============ */}
          <div className="w-full lg:col-span-5 lg:pr-8">
            
            {/* Badge */}
            <div className="mb-5 inline-flex items-center gap-1.5 px-1">
              <PawPrint className="h-4 w-4 text-emerald-600" />
              <span className="text-[11px] font-black tracking-[0.2em] text-emerald-800 uppercase">
                {t.badge}
              </span>
            </div>
            
            {/* Headline */}
            <h2 className="mb-6 font-handwriting text-[42px] font-black leading-[1.05] tracking-tight text-[#0f2e21] sm:text-5xl lg:text-[56px]">
              {t.headlineLead} <span className="relative inline-block text-emerald-700">
                {t.headlineHighlight}
                {/* SVG Underline */}
                <svg className="absolute -bottom-2 left-0 h-2.5 w-full text-emerald-500" viewBox="0 0 160 15" fill="none" preserveAspectRatio="none">
                  <path d="M2 5 C40 2, 120 8, 158 4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
              <span className="ml-2 inline-block text-pink-400">♡</span>
            </h2>
            
            {/* Description */}
            <p className="mb-10 text-[15px] font-medium leading-relaxed text-neutral-600 sm:text-base">
              {t.description}
            </p>

            {/* Steps Timeline */}
            <div className="relative mb-12 space-y-8">
              <div className="absolute bottom-6 left-[19px] top-4 z-0 w-0 border-l-[2px] border-dashed border-emerald-200"></div>

              {/* Step 1 */}
              <div className="group relative z-10 flex cursor-default gap-5">
                <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#dcf6e8] text-[17px] font-black text-emerald-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-md">1</div>
                <div className="pt-1.5 transition-transform duration-300 group-hover:translate-x-1">
                  <h3 className="text-[15px] font-bold text-[#093828]">{t.steps.find.title}</h3>
                  <p className="mt-1 text-[13px] font-medium leading-relaxed text-neutral-500 transition-colors group-hover:text-neutral-700">{t.steps.find.desc}</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="group relative z-10 flex cursor-default gap-5">
                <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#dcf6e8] text-[17px] font-black text-emerald-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-md">2</div>
                <div className="pt-1.5 transition-transform duration-300 group-hover:translate-x-1">
                  <h3 className="text-[15px] font-bold text-[#093828]">{t.steps.apply.title}</h3>
                  <p className="mt-1 text-[13px] font-medium leading-relaxed text-neutral-500 transition-colors group-hover:text-neutral-700">{t.steps.apply.desc}</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="group relative z-10 flex cursor-default gap-5">
                <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#dcf6e8] text-[17px] font-black text-emerald-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-md">3</div>
                <div className="pt-1.5 transition-transform duration-300 group-hover:translate-x-1">
                  <h3 className="text-[15px] font-bold text-[#093828]">{t.steps.bond.title}</h3>
                  <p className="mt-1 text-[13px] font-medium leading-relaxed text-neutral-500 transition-colors group-hover:text-neutral-700">{t.steps.bond.desc}</p>
                </div>
              </div>
            </div>

            <button className="group flex items-center gap-2 rounded-full bg-[#093828] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-950/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#06291d] hover:shadow-2xl active:translate-y-0 active:scale-[0.98]">
              {t.ctaFull}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* ============ RIGHT: VISUAL COMPOSITION (col-span-7) ============ */}
          <div className="w-full lg:col-span-7">
            <div className="relative mx-auto mt-6 h-[800px] w-full max-w-[380px] sm:h-[850px] sm:max-w-[480px] lg:mt-0 lg:h-[650px] lg:max-w-none">
              
              {/* 1. APP CARD MOCKUP (Kiri Atas) */}
              <div className="absolute left-0 top-0 z-20 w-[280px] rounded-[2rem] border border-white/60 bg-white/95 p-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] backdrop-blur-xl transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.15)] sm:w-[320px] sm:p-5 lg:top-1/2 lg:-translate-y-1/2 lg:w-[320px]">
                
                <div className="mb-4 flex items-center justify-between sm:mb-5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded bg-[#093828] sm:h-6 sm:w-6">
                      <div className="h-2.5 w-2.5 rounded-sm bg-white sm:h-3 sm:w-3"></div>
                    </div>
                    <span className="text-[12px] font-black tracking-tight text-[#093828] sm:text-[13px]">Anima Unity<sup className="text-[8px]">®</sup></span>
                  </div>
                  <X className="h-4 w-4 cursor-pointer text-neutral-400 hover:text-neutral-600" />
                </div>
                
                <div className="mb-4 flex gap-3 sm:mb-5 sm:gap-4">
                  <img src={dogUrl} alt="Luna" className="h-[70px] w-[70px] rounded-[1.25rem] object-cover ring-2 ring-emerald-50 sm:h-[84px] sm:w-[84px]" />
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-base font-black text-[#0f2e21] sm:text-lg">Luna</h4>
                      <CheckCircle2 className="h-3.5 w-3.5 fill-emerald-100 text-emerald-500 sm:h-4 sm:w-4" />
                    </div>
                    <p className="mt-0.5 text-[10px] font-medium text-neutral-500 sm:text-[11px]">Domestic Short Hair</p>
                    <div className="mt-1.5 flex gap-1.5 sm:mt-2">
                      <span className="rounded-md bg-pink-50 px-2 py-0.5 text-[9px] font-bold text-pink-600 sm:text-[10px]">{t.card.female}</span>
                      <span className="rounded-md bg-pink-50 px-2 py-0.5 text-[9px] font-bold text-pink-600 sm:text-[10px]">{t.card.sterilized}</span>
                    </div>
                    <p className="mt-1.5 text-[9px] font-bold text-neutral-400 sm:mt-2 sm:text-[10px]">ID: AU-9832-8812</p>
                  </div>
                </div>

                <div className="mb-4 rounded-2xl bg-[#f8fafc] p-3 ring-1 ring-neutral-100 sm:mb-5 sm:p-3.5">
                  <h5 className="mb-1 text-[11px] font-bold text-[#093828] sm:text-[12px]">{t.card.aboutTitle}</h5>
                  <p className="text-[10px] leading-relaxed text-neutral-500 sm:text-[11px]">{t.card.aboutDesc}</p>
                </div>

                <button className="group/btn flex w-full items-center justify-center gap-1.5 rounded-full bg-[#093828] py-2.5 text-[12px] font-bold text-white transition-colors hover:bg-[#06291d] active:scale-[0.98] sm:py-3 sm:text-[13px]">
                  {t.card.startAdoption} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>

              {/* Doodle 1: "Small steps" - Bebas tanpa background, berada di empty space */}
              {/* PERBAIKAN: Menggunakan right-8 pada mudah alih agar masuk ke dalam grid */}
              <div className="absolute right-8 top-[280px] z-30 -rotate-6 font-handwriting text-[#0f2e21] sm:right-16 sm:top-[290px] lg:left-[42%] lg:right-auto lg:top-[12%] lg:-translate-x-full">
                <span className="block whitespace-pre-line text-base font-bold leading-tight sm:text-lg">{t.doodleSteps} <span className="text-pink-500">♡</span></span>
                <svg className="absolute -bottom-6 right-6 h-6 w-6 rotate-[30deg] text-emerald-600 lg:-bottom-5 lg:right-10 lg:rotate-[15deg]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
              </div>

              {/* 2. FLOATING PILLS STACK (Kanan Tengah) */}
              <div className="absolute right-0 top-[360px] z-30 flex flex-col gap-2 sm:right-4 sm:top-[380px] lg:bottom-auto lg:left-[50%] lg:right-auto lg:top-[20%] lg:-translate-x-1/2 lg:gap-3.5">
                
                <div className="group flex w-[160px] cursor-default items-center gap-3 rounded-[1.25rem] bg-white p-1.5 pr-4 shadow-md ring-1 ring-neutral-100 transition-all duration-300 hover:translate-x-2 hover:shadow-lg sm:w-[170px] lg:w-[180px] lg:p-2 lg:shadow-sm">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-pink-100 transition-transform duration-300 group-hover:scale-110 lg:h-10 lg:w-10 lg:rounded-[14px]">
                    <Heart className="h-4 w-4 fill-pink-500 text-pink-500 lg:h-5 lg:w-5" />
                  </div>
                  <span className="text-[12px] font-bold text-[#093828] lg:text-[13px]">{t.pills.adoption}</span>
                </div>
                
                <div className="group flex w-[160px] cursor-default items-center gap-3 rounded-[1.25rem] bg-white p-1.5 pr-4 shadow-md ring-1 ring-neutral-100 transition-all duration-300 hover:translate-x-2 hover:shadow-lg sm:w-[170px] lg:w-[180px] lg:p-2 lg:shadow-sm">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-emerald-100 transition-transform duration-300 group-hover:scale-110 lg:h-10 lg:w-10 lg:rounded-[14px]">
                    <Home className="h-4 w-4 text-emerald-600 lg:h-5 lg:w-5" />
                  </div>
                  <span className="text-[12px] font-bold text-[#093828] lg:text-[13px]">{t.pills.fosterCare}</span>
                </div>
                
                <div className="group flex w-[160px] cursor-default items-center gap-3 rounded-[1.25rem] bg-white p-1.5 pr-4 shadow-md ring-1 ring-neutral-100 transition-all duration-300 hover:translate-x-2 hover:shadow-lg sm:w-[170px] lg:w-[180px] lg:p-2 lg:shadow-sm">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-blue-100 transition-transform duration-300 group-hover:scale-110 lg:h-10 lg:w-10 lg:rounded-[14px]">
                    <Calendar className="h-4 w-4 text-blue-600 lg:h-5 lg:w-5" />
                  </div>
                  <span className="text-[12px] font-bold text-[#093828] lg:text-[13px]">{t.pills.meetGreet}</span>
                </div>
                
                <div className="group flex w-[160px] cursor-default items-center gap-3 rounded-[1.25rem] bg-white p-1.5 pr-4 shadow-md ring-1 ring-neutral-100 transition-all duration-300 hover:translate-x-2 hover:shadow-lg sm:w-[170px] lg:w-[180px] lg:p-2 lg:shadow-sm">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-purple-100 transition-transform duration-300 group-hover:scale-110 lg:h-10 lg:w-10 lg:rounded-[14px]">
                    <HeartHandshake className="h-4 w-4 text-purple-600 lg:h-5 lg:w-5" />
                  </div>
                  <span className="text-[12px] font-bold text-[#093828] lg:text-[13px]">{t.pills.support}</span>
                </div>

              </div>

              {/* 3. POLAROID PHOTO COMPOSITION (Kiri Bawah) */}
              <div className="absolute left-0 top-[560px] z-10 w-[220px] -rotate-6 rounded-sm border-[8px] border-b-[32px] border-white bg-white shadow-xl transition-transform duration-700 hover:rotate-[-3deg] hover:scale-105 sm:top-[600px] sm:w-[260px] lg:left-auto lg:right-0 lg:top-[15%] lg:w-[260px] lg:rotate-6 lg:border-[10px] lg:border-b-[40px] lg:shadow-2xl">
                
                {/* Masking Tape */}
                <div className="absolute -top-[16px] left-1/2 z-10 h-5 w-14 -translate-x-1/2 rotate-3 bg-yellow-200/70 shadow-sm backdrop-blur-sm lg:-top-[20px] lg:h-6 lg:w-16"></div>
                
                {/* Image */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
                  <img src={polaroidUrl} alt={t.polaroidAlt} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 shadow-[inset_0_0_10px_rgba(0,0,0,0.1)]"></div>
                </div>
              </div>

              {/* Doodle 2: "Good home" - Bebas tanpa background, berada di empty space */}
              {/* PERBAIKAN: Menggunakan posisi selamat (right-8) dan diposisikan lebih tinggi agar tidak terpotong (overflow) pada mudah alih atau desktop */}
              <div className="absolute right-8 top-[670px] z-30 -rotate-12 whitespace-pre-line font-handwriting text-[20px] font-bold leading-[1.1] text-[#0f2e21] sm:right-14 sm:top-[700px] lg:bottom-[15%] lg:right-10 lg:top-auto lg:text-[22px]">
                {t.doodleHome} <span className="text-pink-500">♡</span>
              </div>

            </div>
          </div>

        </div>
      </div>
      
    </section>
  );
}
