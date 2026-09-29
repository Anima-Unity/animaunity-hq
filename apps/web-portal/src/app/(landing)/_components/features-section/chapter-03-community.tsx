'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  PawPrint,
  Home,
  HeartPulse,
  Heart,
  HandHeart,
  Users,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface Chapter03Props {
  chapterWord?: string;
  isId: boolean;
}

export function Chapter03Community({ chapterWord = 'CHAPTER', isId }: Chapter03Props) {
  const [activeRole, setActiveRole] = useState<number | null>(null);

  // Data Peran Komunitas (Sesuai Token Warna & Presisi Design System Mockup)
  const roles = [
    {
      id: 1,
      label: isId ? 'Pemilik & Adopter' : 'Pet Owner & Adopter',
      icon: PawPrint,
      // Mint Green Token (#E7F7F2 bg, #059669 icon)
      iconBg: 'bg-[#E7F7F2] text-[#059669]',
    },
    {
      id: 2,
      label: isId ? 'Shelter & Penyelamat' : 'Shelters & Rescues',
      icon: Home,
      // Emerald / Teal Token (#E6F4F1 bg, #0D9488 icon)
      iconBg: 'bg-[#E6F4F1] text-[#0D9488]',
    },
    {
      id: 3,
      label: isId ? 'Layanan Medis / Vet' : 'Veterinary Care',
      icon: HeartPulse,
      // Soft Lavender / Purple Token (#F3E8FF bg, #9333EA icon)
      iconBg: 'bg-[#F3E8FF] text-[#9333EA]',
    },
    {
      id: 4,
      label: isId ? 'Relawan' : 'Volunteers',
      icon: Heart,
      // Soft Pink / Rose Token (#FFE4E6 bg, #E11D48 icon)
      iconBg: 'bg-[#FFE4E6] text-[#E11D48]',
    },
    {
      id: 5,
      label: isId ? 'Donatur' : 'Donors',
      icon: HandHeart,
      // Soft Peach / Orange Token (#FFEDD5 bg, #EA580C icon)
      iconBg: 'bg-[#FFEDD5] text-[#EA580C]',
    },
    {
      id: 6,
      label: isId ? 'Mitra Strategis' : 'Partners',
      icon: Users,
      // Soft Sky / Light Blue Token (#E0F2FE bg, #0284C7 icon)
      iconBg: 'bg-[#E0F2FE] text-[#0284C7]',
    },
  ];

  return (
    <section className="relative w-full bg-white py-10 sm:py-16 select-none overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Outer Container dengan Polesan Enterprise */}
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-emerald-100/80 bg-[#F4FAF7]/70 p-6 sm:p-8 lg:p-10 backdrop-blur-xs">
          
          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
            
            {/* ============ (A) KIRI: MASCOTS & DOODLE ============ */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-4 order-first lg:order-none">
              
              {/* "Together We Care ♡" Doodle Text + Panah Proporsional */}
              <div className="relative mb-1 flex flex-col items-center pointer-events-none z-10">
                <span className="font-handwriting text-lg sm:text-xl font-bold italic text-[#0F2E21] tracking-wide -rotate-3 text-center leading-tight drop-shadow-2xs">
                  Together We Care <span className="text-rose-500 font-sans not-italic">♡</span>
                </span>
                
                {/* Panah Doodle Menunjuk Maskot */}
                <svg
                  className="h-7 w-7 text-[#14A068] mt-1 my-0.5"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16 3 C 18 11, 15 18, 16 25"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M11 20 L 16 26 L 21 20"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Maskot Tiga Karakter */}
              <div className="relative h-48 sm:h-56 lg:h-60 w-full max-w-[280px] sm:max-w-[320px] flex items-end justify-center">
                <img
                  src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/a783081e-02a6-4506-b186-207ab1f69bf9.png"
                  alt="Anima Unity Community Mascots"
                  className="h-full w-auto object-contain filter drop-shadow-xs transition-transform duration-300 hover:scale-102"
                />
              </div>
            </div>

            {/* ============ (B) TENGAH: TEXT CONTENT & CTA ============ */}
            <div className="flex flex-col items-start space-y-3.5 sm:space-y-4 lg:col-span-4">
              
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-[#E8FAF3] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#14A068]">
                <Sparkles className="h-3.5 w-3.5 text-[#14A068] animate-pulse" />
                <span>COMMUNITY</span>
                <span className="text-neutral-300">•</span>
                <span className="text-neutral-500">{chapterWord.toUpperCase()} 03 / 03</span>
              </div>

              {/* Headline */}
              <h2 className="font-handwriting text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F2E21] leading-[1.18] tracking-tight">
                More Than a Platform. <br />
                It&apos;s a Community.
              </h2>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm font-medium leading-relaxed text-[#526058] max-w-sm">
                {isId
                  ? 'Terhubung dengan sesama pecinta hewan, shelter, dokter hewan, dan organisasi yang bekerja untuk dunia yang lebih ramah.'
                  : 'Connect with fellow animal lovers, shelters, veterinarians and organizations working for a kinder world.'}
              </p>

              {/* CTA Button */}
              <div className="pt-1 sm:pt-2">
                <Link
                  href="#join-community"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#0F2E21] px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-950/10 transition-all duration-300 hover:bg-[#14A068] active:scale-95"
                >
                  <span>{isId ? 'Bergabung dengan Komunitas' : 'Join Our Community'}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* ============ (C) KANAN: 3x2 ROLE CARDS GRID (Sesuai Referensi Mockup) ============ */}
            <div className="lg:col-span-4 w-full">
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:gap-3.5 w-full">
                {roles.map((r) => {
                  const Icon = r.icon;
                  const isActive = activeRole === r.id;

                  return (
                    <div
                      key={r.id}
                      onClick={() => setActiveRole(r.id)}
                      className={`group relative flex flex-col items-center justify-center text-center px-2 py-3.5 sm:px-3 sm:py-4.5 rounded-[20px] sm:rounded-[24px] bg-white transition-all duration-300 cursor-pointer select-none ${
                        isActive
                          ? 'shadow-md border border-[#14A068] ring-2 ring-[#14A068]/20 -translate-y-0.5'
                          : 'border border-slate-100/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-emerald-200 hover:-translate-y-0.5 active:scale-95'
                      }`}
                    >
                      {/* Container Ikon Squircle Presisi */}
                      <div
                        className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-[16px] sm:rounded-[18px] mb-2 transition-transform duration-300 group-hover:scale-108 ${r.iconBg}`}
                      >
                        <Icon className="h-5 w-5 stroke-[2.2]" />
                      </div>

                      {/* Label Teks Peran Presisi */}
                      <span className="text-[11px] sm:text-xs font-bold text-[#1F2937] leading-[1.25] tracking-tight max-w-[95px] sm:max-w-[110px] flex items-center justify-center min-h-[2.25rem]">
                        {r.label}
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

// Default export untuk mencegah timbulnya Runtime Error "Element type is invalid" jika di-import sebagai default import.
export default Chapter03Community;
