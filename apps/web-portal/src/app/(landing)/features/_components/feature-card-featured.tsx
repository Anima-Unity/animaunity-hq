'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Shield,
  QrCode,
  ChevronLeft,
  Scan,
  Wifi,
  Signal,
  Battery,
} from 'lucide-react';

export function FeatureCardFeatured() {
  const lunaDogImage =
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=300&auto=format&fit=crop';
  
  // URL Gambar QR Tag fisik
  const qrTagCollarImage =
    'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/4987030b-9dd0-4bdc-be10-b4050c7ef88c.png';

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#eaf7f1] via-[#f3faf6] to-white p-6 sm:p-8 lg:p-10 border border-emerald-900/10 shadow-xs select-none">
      
      {/* GLOW DEKORATIF BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/40 via-transparent to-transparent" />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        
        {/* ================= 1. KIRI: TEKS & CHECKLIST (6 KOLOM) ================= */}
        <div className="space-y-5 lg:col-span-6">
          
          {/* Badge Identity */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100/70 px-3 py-1 text-[11px] font-extrabold text-emerald-900">
            <Shield className="h-3.5 w-3.5 text-emerald-700" />
            <span className="uppercase tracking-wider">IDENTITY</span>
          </div>

          {/* Title */}
          <h2 className="font-handwriting text-3xl sm:text-4xl lg:text-[40px] font-black leading-tight text-[#0d3827] tracking-tight">
            Every Animal Deserves an Identity
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm font-medium leading-relaxed text-neutral-600 max-w-md">
            Give every pet a unique digital identity that stays with them for life. From QR tags to secure records, we make it easy to identify, protect, and reunite.
          </p>

          {/* Checklist Points */}
          <ul className="space-y-2.5 pt-1 text-xs sm:text-sm font-semibold text-neutral-700">
            {[
              'Digital pet ID & QR tag',
              'Medical and vaccination records',
              'Lost & found support',
              'Secure and verifiable data',
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Button CTA */}
          <div className="pt-2">
            <Link
              href="/features/identity"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#083827] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-950/20 transition-all hover:bg-[#05291c] active:scale-[0.98]"
            >
              <span>Explore Identity</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>

        {/* ================= 2. KANAN: MOCKUP KARTU & PHONE SCANNER (6 KOLOM) ================= */}
        <div className="relative flex items-center justify-center lg:col-span-6 pt-12 lg:pt-10">
          
          <div className="relative w-full max-w-[360px] sm:max-w-[420px] flex items-center justify-between">
            
            {/* --- KARTU DIGITAL PET ID --- */}
            <div className="w-[180px] sm:w-[220px] rounded-3xl bg-white p-3.5 sm:p-4 shadow-xl border border-emerald-100 z-10 -rotate-3 transform transition-transform hover:rotate-0 duration-300 shrink-0">
              
              {/* Header Card */}
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-2.5">
                <div className="flex items-center gap-1 text-[10px] font-bold text-neutral-800">
                  <span className="text-rose-500">🐾</span>
                  <span>DIGITAL PET ID</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold border border-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                  Verified
                </span>
              </div>

              {/* Profile Section */}
              <div className="flex items-center gap-2.5 mb-2.5">
                <img
                  src={lunaDogImage}
                  alt="Luna Dog"
                  className="h-11 w-11 rounded-2xl object-cover border-2 border-emerald-100"
                />
                <div>
                  <h4 className="font-extrabold text-neutral-900 text-xs sm:text-sm flex items-center gap-1">
                    Luna <span className="text-emerald-700 text-xs">🐾</span>
                  </h4>
                  <p className="text-[9px] text-neutral-400 font-medium">Domestic Short Hair</p>
                </div>
              </div>

              {/* Info Detail Grid */}
              <div className="grid grid-cols-2 gap-1.5 bg-neutral-50 p-2 rounded-2xl mb-2.5 text-[9px]">
                <div>
                  <span className="text-neutral-400 block text-[8px]">Gender</span>
                  <span className="font-bold text-rose-500">Female</span>
                </div>
                <div>
                  <span className="text-neutral-400 block text-[8px]">Status</span>
                  <span className="font-bold text-rose-500">Sterilized</span>
                </div>
                <div className="col-span-2 pt-1 border-t border-neutral-200/60 flex justify-between items-center">
                  <span className="text-neutral-400 text-[8px]">Microchip ID:</span>
                  <span className="font-mono font-bold text-neutral-800 text-[9px]">AL-9832-8812</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex items-center justify-between bg-rose-50/60 p-2 rounded-xl border border-rose-100">
                <div className="text-[8px]">
                  <span className="block font-bold text-rose-900 uppercase tracking-wider text-[7px]">ANIMA UNITY ECOSYSTEM</span>
                  <span className="text-neutral-500 font-medium">Scan to View Health Records</span>
                </div>
                <div className="p-1 bg-white rounded-md border border-rose-200">
                  <QrCode className="h-4 w-4 text-rose-600" />
                </div>
              </div>

            </div>

            {/* --- MOCKUP IPHONE SCANNER + DOODLE --- */}
            <div className="relative -ml-6 sm:-ml-8 shrink-0 z-20">
              
              {/* Doodle "Scan to connect a life ♡" */}
              <div className="absolute -top-12 -left-6 sm:-left-8 z-30 font-handwriting text-xs sm:text-sm font-extrabold text-[#083827] leading-tight flex items-center gap-1 pointer-events-none">
                <div className="text-right whitespace-nowrap">
                  <span>Scan to connect</span> <br />
                  <span>a life <span className="text-rose-500 font-normal">♡</span></span>
                </div>

                <svg
                  className="h-8 w-10 text-[#083827] shrink-0"
                  viewBox="0 0 50 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M 4 8 Q 38 6 34 32" />
                  <path d="M 26 25 L 34 32 L 38 22" />
                </svg>
              </div>

              {/* iPhone Modern Frame (Titanium Style Frame + Ultra-Thin Bezel) */}
              <div className="relative w-[152px] sm:w-[178px] rounded-[36px] bg-[#0d2a1f] p-[5px] shadow-2xl ring-1 ring-emerald-500/20 border border-emerald-700/40 rotate-6 transform transition-transform hover:rotate-2 duration-300">
                
                {/* Metallic Frame Highlight */}
                <div className="absolute inset-0 rounded-[36px] border border-white/10 pointer-events-none"></div>

                {/* iPhone Screen Container */}
                <div className="relative rounded-[31px] bg-white overflow-hidden text-neutral-900 p-2 flex flex-col justify-between aspect-[9/19.5]">
                  
                  {/* DYNAMIC ISLAND (Official iPhone Pill Cutout) */}
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-40 h-[11px] w-[42px] bg-black rounded-full flex items-center justify-between px-1.5 shadow-xs">
                    {/* Camera Lens */}
                    <div className="h-1.5 w-1.5 rounded-full bg-[#111122]"></div>
                    {/* Sensor / Lens Indicator */}
                    <div className="h-1 w-1 rounded-full bg-blue-900/60"></div>
                  </div>

                  {/* 1. Status Bar Atas (Layout Mengapit Dynamic Island) */}
                  <div className="flex items-center justify-between text-[8px] font-bold text-neutral-800 px-2 pt-1 z-30">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <Signal className="h-2 w-2" />
                      <Wifi className="h-2 w-2" />
                      <Battery className="h-2.5 w-2.5" />
                    </div>
                  </div>

                  {/* 2. Top Navigation Bar */}
                  <div className="text-center space-y-0.5 mt-3 mb-1">
                    <div className="relative flex items-center justify-center">
                      <div className="absolute left-0 p-0.5 rounded-full bg-neutral-100 text-neutral-700">
                        <ChevronLeft className="h-2.5 w-2.5" />
                      </div>
                      <span className="font-extrabold text-[10px] text-neutral-900">Scan QR Code</span>
                    </div>
                    <p className="text-[7px] text-neutral-400 font-medium leading-tight">
                      Arahkan kamera ke kode QR <br /> untuk melanjutkan
                    </p>
                  </div>

                  {/* 3. Viewfinder Area (Kamera Viewfinder) */}
                  <div className="relative rounded-2xl overflow-hidden my-1 border border-emerald-100 bg-[#f0f9f5] flex items-center justify-center aspect-square p-2">
                    
                    {/* Real Image Feed */}
                    <img
                      src={qrTagCollarImage}
                      alt="Pet QR Tag Scanner"
                      className="h-full w-full object-contain"
                    />

                    {/* Reticle Pemindai Hijau */}
                    <div className="absolute inset-1.5 pointer-events-none">
                      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-emerald-500 rounded-tl-xs"></div>
                      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-emerald-500 rounded-tr-xs"></div>
                      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-emerald-500 rounded-bl-xs"></div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-emerald-500 rounded-br-xs"></div>
                      
                      {/* Laser Scan Line */}
                      <div className="absolute inset-x-0 top-1/2 h-0.5 bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse"></div>
                    </div>

                  </div>

                  {/* 4. Bottom Card Status */}
                  <div className="bg-neutral-50 rounded-xl p-1.5 border border-neutral-100 flex items-center gap-1.5 mt-auto">
                    <div className="p-1 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
                      <Scan className="h-3 w-3" />
                    </div>
                    <div className="text-left leading-none">
                      <span className="block font-bold text-[9px] text-neutral-900">Scanning...</span>
                      <span className="text-[7px] text-neutral-400">Mohon tunggu beberapa saat</span>
                    </div>
                  </div>

                  {/* iOS Home Indicator Bar */}
                  <div className="mx-auto mt-1 h-0.5 w-10 bg-neutral-300 rounded-full"></div>

                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
