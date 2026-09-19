import React from 'react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 border-b border-[#E5E7EB]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
          
          {/* Badge Indicator */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/20 bg-[#ECFDF5] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#065F46]">
            <span className="flex h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
            <span>Empowering Animal Welfare Across Indonesia</span>
            <span className="text-[#059669]">&rarr;</span>
          </div>

          {/* Title & Narrative */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#111827] leading-[1.15]">
            One Platform to Rescue, Care, and Find Loving Homes
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-[#4B5563] leading-relaxed">
            Connecting shelters, certified vets, and adopters. Streamlining animal care management, verified medical records, and transparent emergency rescues—all in one place.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto pt-2">
            <a
              href="/register"
              className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-xl bg-[#059669] px-6 text-sm font-bold text-white shadow-xs transition-all hover:bg-[#047857] active:scale-[0.98]"
            >
              Register Your Clinic / Shelter
            </a>
            <a
              href="/login"
              className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-6 text-sm font-semibold text-[#111827] transition-all hover:bg-[#DEE7E5]/40"
            >
              Partner Login
            </a>
          </div>

          <p className="text-xs text-[#9CA3AF]">
            100% Free for Non-Profit Shelters & Certified Veterinary Clinics.
          </p>

          {/* Preview Mockup Frame */}
          <div className="w-full max-w-4xl mt-8 rounded-xl border border-[#E5E7EB] bg-white p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="ml-2 text-xs font-mono text-[#9CA3AF] hidden sm:inline">
                  portal.animaunity.org/vet/medical-records
                </span>
              </div>
              <span className="text-[11px] font-semibold text-[#065F46] bg-[#ECFDF5] px-2.5 py-1 rounded-md border border-[#059669]/20">
                Data Privacy & Security
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="p-4 rounded-xl border border-[#E5E7EB] bg-[#F4F7F6]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">Vet Network</span>
                <h4 className="text-sm font-bold text-[#111827] mt-1">Verified Vet Licenses</h4>
                <p className="text-xs text-[#059669] font-medium mt-1">✓ Active Practice Verified</p>
              </div>
              <div className="p-4 rounded-xl border border-[#E5E7EB] bg-[#F4F7F6]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">Ethical Adoption</span>
                <h4 className="text-sm font-bold text-[#111827] mt-1">Digital Agreements</h4>
                <p className="text-xs text-[#2563EB] font-medium mt-1">Non-Commercial Guarantee</p>
              </div>
              <div className="p-4 rounded-xl border border-[#E5E7EB] bg-[#F4F7F6]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">Emergency Care</span>
                <h4 className="text-sm font-bold text-[#111827] mt-1">Transparent Rescue Fund</h4>
                <p className="text-xs text-[#D97706] font-medium mt-1">Instant Direct Allocation</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
