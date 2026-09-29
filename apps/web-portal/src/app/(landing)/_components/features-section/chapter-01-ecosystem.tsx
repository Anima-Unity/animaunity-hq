'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, HeartHandshake, QrCode, Stethoscope } from 'lucide-react';

interface Chapter01Props {
  features?: any;
  chapterWord?: string;
  isId?: boolean;
}

export function Chapter01Ecosystem({ chapterWord = 'CHAPTER', isId = false }: Chapter01Props) {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const pillars = [
    {
      id: 'identity',
      title: 'Identity',
      desc: isId
        ? 'Setiap hewan mendapatkan identitas unik dan rekam digital.'
        : 'Every pet gets a unique identity and a digital record.',
      icon: ShieldCheck,
      image: 'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/61af6855-1ba4-4039-877a-69e825332ed0.png',
      iconBg: 'bg-[#10b981] text-white group-hover:rotate-6',
      linkColor: 'text-[#059669]',
      glowColor: 'ring-2 ring-emerald-500 shadow-emerald-500/20 -translate-y-2',
      href: '#identity',
    },
    {
      id: 'relationships',
      title: 'Relationships',
      desc: isId
        ? 'Membangun ikatan abadi antara hewan, manusia, dan komunitas.'
        : 'Build lasting bonds between animals, people and communities.',
      icon: HeartHandshake,
      image: 'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/d3b1db85-51f3-4e0d-b54c-1e79c5f7a4bc.png',
      iconBg: 'bg-[#f43f5e] text-white group-hover:-rotate-6',
      linkColor: 'text-[#e11d48]',
      glowColor: 'ring-2 ring-rose-500 shadow-rose-500/20 -translate-y-2',
      href: '#relationships',
    },
    {
      id: 'health',
      title: 'Health',
      desc: isId
        ? 'Lacak rekam medis, janji temu, dan riwayat kesehatan.'
        : 'Track medical records, appointments and wellness history.',
      icon: Stethoscope,
      image: 'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/3acae9be-9ceb-4035-9be7-a691e73408b1.png',
      iconBg: 'bg-[#f59e0b] text-white group-hover:rotate-6',
      linkColor: 'text-[#d97706]',
      glowColor: 'ring-2 ring-amber-500 shadow-amber-500/20 -translate-y-2',
      href: '#health',
    },
    {
      id: 'integration',
      title: 'Integration',
      desc: isId
        ? 'Konektivitas fisik-digital berbasis QR untuk masa depan yang lebih aman.'
        : 'QR-based physical-digital connectivity for a safer future.',
      icon: QrCode,
      image: 'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ca905efb-49fc-42f7-9fe7-d68225e6e489.png',
      iconBg: 'bg-[#8b5cf6] text-white group-hover:-rotate-6',
      linkColor: 'text-[#7c3aed]',
      glowColor: 'ring-2 ring-purple-500 shadow-purple-500/20 -translate-y-2',
      href: '#integration',
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20 select-none">
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          
          {/* ============ LEFT COLUMN ============ */}
          <div className="flex flex-col items-start space-y-4 lg:col-span-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/50 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-800">
              <span className="text-emerald-600 animate-pulse">✦</span>
              <span>WHY ANIMA UNITY</span>
              <span className="text-neutral-300">•</span>
              <span className="text-neutral-500">{chapterWord.toUpperCase()} 01 / 04</span>
            </div>

            <h2 className="font-handwriting text-3xl sm:text-4xl lg:text-[40px] font-black leading-[1.15] text-[#0b3c29]">
              One Ecosystem, <br className="hidden sm:inline" />
              Many Ways <br className="hidden sm:inline" />
              <span className="relative inline-block text-[#0b3c29]">
                to Make an Impact.
                <span className="absolute -right-6 top-0 rotate-12 font-sans text-xl font-normal text-emerald-600 transition-transform duration-300 hover:scale-125">
                  ♡
                </span>
                <svg
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-emerald-500"
                  viewBox="0 0 200 15"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path d="M2 6 C50 2, 150 10, 198 5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h2>

            <p className="max-w-md text-xs sm:text-sm font-medium leading-relaxed text-neutral-600">
              {isId
                ? 'Dari identitas hewan hingga adopsi, perawatan kesehatan, komunitas, dan lainnya — semua terhubung di satu tempat.'
                : 'From pet identity to adoption, healthcare, community and more — all connected in one place.'}
            </p>

            <div className="pt-2">
              <Link
                href="#features"
                className="inline-flex items-center gap-2 rounded-full bg-[#093828] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-transform duration-150 active:scale-95 hover:bg-[#06291d]"
              >
                <span>{isId ? 'Jelajahi Semua Fitur' : 'Explore All Features'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* ============ RIGHT COLUMN: CARDS GRID ============ */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8 lg:grid-cols-4">
            {pillars.map((p) => {
              const Icon = p.icon;
              const isActive = activeCard === p.id;

              return (
                <div
                  key={p.id}
                  onClick={() => setActiveCard(p.id)}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-neutral-100 bg-white p-3.5 sm:p-4 shadow-md transition-all duration-300 ease-out cursor-pointer hover:-translate-y-2 hover:shadow-xl active:scale-95 ${
                    isActive ? p.glowColor : ''
                  }`}
                >
                  <Link href={p.href} className="flex flex-col justify-between h-full w-full">
                    <div>
                      {/* Image Zoom Effect */}
                      <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-xl bg-neutral-50 sm:rounded-2xl">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-1"
                        />
                      </div>

                      {/* Icon & Title */}
                      <div className="mb-1.5 flex items-center gap-2">
                        <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full sm:h-7 sm:w-7 transition-all duration-300 ${p.iconBg}`}>
                          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </div>
                        <h3 className="text-xs sm:text-sm font-extrabold text-neutral-900 group-hover:text-emerald-950">
                          {p.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-[10px] sm:text-xs font-normal leading-relaxed text-neutral-500 line-clamp-3 sm:line-clamp-none">
                        {p.desc}
                      </p>
                    </div>

                    {/* Card Link Action */}
                    <div className="pt-3 sm:pt-4">
                      <span className={`inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold ${p.linkColor}`}>
                        {isId ? 'Pelajari Lebih Lanjut' : 'Learn More'}
                        <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
