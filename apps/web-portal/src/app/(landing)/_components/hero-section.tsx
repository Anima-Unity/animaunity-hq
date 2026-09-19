'use client';

import React, { useState } from 'react';

type AudienceType = 'shelter' | 'vet' | 'adopter';

export function HeroSection() {
  const [activeAudience, setActiveAudience] = useState<AudienceType>('shelter');

  return (
    <section className="relative overflow-hidden py-12 lg:py-20 border-b border-[#E5E7EB] bg-[#F4F7F6]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Kolom Kiri: Copywriting & Audience Switcher */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Status Chip */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/20 bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-semibold text-[#065F46]">
              <span className="flex h-2 w-2 rounded-full bg-[#059669] motion-safe:animate-pulse" />
              <span>Unified Animal Welfare Operating System</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111827] leading-[1.15]">
              One Platform to <span className="text-[#059669]">Rescue, Care,</span> & Streamline Adoption
            </h1>

            {/* Subheadline */}
            <p className="text-base text-[#4B5563] leading-relaxed">
              Connecting non-profit shelters, licensed veterinary clinics, and adopters. Manage encrypted medical records, ethical adoption workflows, and transparent emergency funds seamlessly.
            </p>

            {/* Interactive Audience Switcher */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#9CA3AF]">
                Select Your Ecosystem Role:
              </span>
              <div className="flex flex-wrap gap-2 p-1.5 bg-[#DEE7E5]/50 rounded-xl border border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => setActiveAudience('shelter')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeAudience === 'shelter'
                      ? 'bg-white text-[#059669] shadow-xs border border-[#E5E7EB]'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  🏠 Shelter / NGO
                </button>
                <button
                  type="button"
                  onClick={() => setActiveAudience('vet')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeAudience === 'vet'
                      ? 'bg-white text-[#059669] shadow-xs border border-[#E5E7EB]'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  🩺 Clinic / Vet
                </button>
                <button
                  type="button"
                  onClick={() => setActiveAudience('adopter')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeAudience === 'adopter'
                      ? 'bg-white text-[#059669] shadow-xs border border-[#E5E7EB]'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  🐾 Adopter / Donor
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <a
                href="/register"
                className="w-full sm:w-auto inline-flex h-11 items-center justify-center rounded-xl bg-[#059669] hover:bg-[#047857] px-6 text-sm font-bold text-white shadow-xs transition-all active:scale-[0.98]"
              >
                Register Organization
              </a>
              <a
                href="#features"
                className="w-full sm:w-auto inline-flex h-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#DEE7E5]/30 px-6 text-sm font-semibold text-[#111827] transition-all"
              >
                Explore Solutions
              </a>
            </div>

            <p className="text-xs text-[#9CA3AF] font-medium">
              100% Free for Non-Profit Shelters & Certified Rescue Communities.
            </p>

          </div>

          {/* Kolom Kanan: Interactive Product Preview Canvas */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-sm motion-safe:transition-all">
              
              {/* Header Canvas Window */}
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#DC2626]" />
                  <div className="w-3 h-3 rounded-full bg-[#D97706]" />
                  <div className="w-3 h-3 rounded-full bg-[#059669]" />
                  <span className="ml-2 text-xs font-mono text-[#9CA3AF] hidden sm:inline">
                    animaunity.org/workspace/{activeAudience}
                  </span>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#065F46] bg-[#ECFDF5] px-2.5 py-0.5 rounded-md border border-[#059669]/20">
                  LIVE WORKSPACE
                </span>
              </div>

              {/* Dynamic View Content based on Switcher */}
              {activeAudience === 'shelter' && (
                <div className="space-y-3 motion-safe:animate-fadeIn">
                  <div className="p-3.5 rounded-xl border border-[#E5E7EB] bg-[#F4F7F6] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#9CA3AF] uppercase">Anima ShelterOS</span>
                      <h4 className="text-sm font-bold text-[#111827]">Digital Adoption Agreement</h4>
                    </div>
                    <span className="text-xs font-semibold text-[#059669] bg-[#ECFDF5] px-2.5 py-1 rounded-md border border-[#059669]/20">
                      Signed & Verified
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[#E5E7EB] bg-[#F4F7F6] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#9CA3AF] uppercase">Rate-Limit Filter</span>
                      <h4 className="text-sm font-bold text-[#111827]">Anti-Commercial Quota Limit</h4>
                    </div>
                    <span className="text-xs font-semibold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                      Active Shield
                    </span>
                  </div>
                </div>
              )}

              {activeAudience === 'vet' && (
                <div className="space-y-3 motion-safe:animate-fadeIn">
                  <div className="p-3.5 rounded-xl border border-[#E5E7EB] bg-[#F4F7F6] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#9CA3AF] uppercase">License Verification</span>
                      <h4 className="text-sm font-bold text-[#111827]">SIP & Practice Status</h4>
                    </div>
                    <span className="text-xs font-semibold text-[#059669] bg-[#ECFDF5] px-2.5 py-1 rounded-md border border-[#059669]/20">
                      SIP Verified
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[#E5E7EB] bg-[#F4F7F6] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#9CA3AF] uppercase">Encrypted Records</span>
                      <h4 className="text-sm font-bold text-[#111827]">Column-Level PDP Security</h4>
                    </div>
                    <span className="text-xs font-semibold text-[#D97706] bg-[#FFFBEB] px-2.5 py-1 rounded-md border border-[#D97706]/20">
                      PDP Compliant
                    </span>
                  </div>
                </div>
              )}

              {activeAudience === 'adopter' && (
                <div className="space-y-3 motion-safe:animate-fadeIn">
                  <div className="p-3.5 rounded-xl border border-[#E5E7EB] bg-[#F4F7F6] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#9CA3AF] uppercase">PawHelp Crowdfunding</span>
                      <h4 className="text-sm font-bold text-[#111827]">Critical Rescue Fundraiser</h4>
                    </div>
                    <span className="text-xs font-semibold text-[#059669] bg-[#ECFDF5] px-2.5 py-1 rounded-md border border-[#059669]/20">
                      Midtrans Gateway
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[#E5E7EB] bg-[#F4F7F6] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#9CA3AF] uppercase">Adoption Directory</span>
                      <h4 className="text-sm font-bold text-[#111827]">Medically Verified Pets</h4>
                    </div>
                    <span className="text-xs font-semibold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                      Ready for Home
                    </span>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
