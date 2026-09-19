'use client';

import React, { useState } from 'react';

type FeatureTab = 'shelter' | 'adoption' | 'emergency';

export function FeaturesSection() {
  const [activeTab, setActiveTab] = useState<FeatureTab>('shelter');

  return (
    <section id="features" className="py-20 md:py-24 border-b border-[#E2E8F0] bg-[#F8FAFC] scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#059669] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#059669]/20">
            Enterprise-Grade Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A]">
            Designed for Real Impact & Seamless Operations
          </h2>
          <p className="text-[#475569] text-base sm:text-lg leading-relaxed">
            Combining smart shelter workflows, verified medical records, and transparent donation channels into a unified ecosystem.
          </p>
        </div>

        {/* Interactive Solution Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 bg-white rounded-2xl border border-[#E2E8F0] shadow-xs">
            <button
              type="button"
              onClick={() => setActiveTab('shelter')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'shelter'
                  ? 'bg-[#059669] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              🏠 Anima ShelterOS
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('adoption')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'adoption'
                  ? 'bg-[#059669] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              🐾 Ethical AdoptHub
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('emergency')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'emergency'
                  ? 'bg-[#059669] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              ⚡ PawHelp Rescue
            </button>
          </div>
        </div>

        {/* Tab Content Showcase */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-xs motion-safe:transition-all">
          {activeTab === 'shelter' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center motion-safe:animate-fadeIn">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-[#059669] uppercase tracking-wider">B2B SaaS Workspace</span>
                <h3 className="text-2xl font-bold text-[#0F172A]">Smart Shelter Management</h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Eliminate paperwork. Manage daily intake records, track vaccination timelines, and assign medical responsibilities to certified Lead Doctors seamlessly.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#475569] font-medium">
                  <li className="flex items-center gap-2">✓ Lead Doctor role assignment & clinic verification</li>
                  <li className="flex items-center gap-2">✓ Column-level encrypted medical records (PDP compliance)</li>
                  <li className="flex items-center gap-2">✓ Dual audit logging for system transparency</li>
                </ul>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
                  <span className="text-xs font-mono font-bold text-[#0F172A]">Shelter Dashboard Preview</span>
                  <span className="text-[10px] font-semibold text-[#065F46] bg-[#ECFDF5] px-2 py-0.5 rounded border border-[#059669]/20">Active</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F172A]">Intake Records Sync</span>
                  <span className="text-[#059669] font-bold">99+ Endpoints OK</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F172A]">SIP License Status</span>
                  <span className="text-[#059669] font-bold">Verified & Valid</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'adoption' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center motion-safe:animate-fadeIn">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-[#D97706] uppercase tracking-wider">Anti-Commercialism Policy</span>
                <h3 className="text-2xl font-bold text-[#0F172A]">Ethical Adoption & Digital Agreements</h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Protect rescued animals from illegal breeding and commercial exploitation through rate-limiting filters and legally binding digital adoption contracts.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#475569] font-medium">
                  <li className="flex items-center gap-2">✓ Dynamic listing quota controls (rate-limiting)</li>
                  <li className="flex items-center gap-2">✓ Legally binding digital signatures for adopters</li>
                  <li className="flex items-center gap-2">✓ Transparent application status tracking</li>
                </ul>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
                  <span className="text-xs font-mono font-bold text-[#0F172A]">AdoptHub Security View</span>
                  <span className="text-[10px] font-semibold text-[#92400E] bg-[#FFFBEB] px-2 py-0.5 rounded border border-[#D97706]/20">Protected</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F172A]">Digital Contract Status</span>
                  <span className="text-[#D97706] font-bold">Signature Verified</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F172A]">Anti-Commercial Filter</span>
                  <span className="text-[#059669] font-bold">Strict Compliance</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'emergency' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center motion-safe:animate-fadeIn">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-[#2563EB] uppercase tracking-wider">Midtrans Integration</span>
                <h3 className="text-2xl font-bold text-[#0F172A]">PawHelp Crowdfunding & Rescue</h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Raise instant medical funds for critically injured stray animals. Secure payment processing coupled with verifiable clinic treatment billing reports.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#475569] font-medium">
                  <li className="flex items-center gap-2">✓ Instant payment gateway settlement via Midtrans</li>
                  <li className="flex items-center gap-2">✓ Real-time fundraising progress tracking</li>
                  <li className="flex items-center gap-2">✓ Direct allocation to certified veterinary bills</li>
                </ul>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
                  <span className="text-xs font-mono font-bold text-[#0F172A]">PawHelp Campaign Feed</span>
                  <span className="text-[10px] font-semibold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">Live Fund</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F172A]">Emergency Case #402</span>
                  <span className="text-[#2563EB] font-bold">85% Funded</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F172A]">Payment Gateway</span>
                  <span className="text-[#059669] font-bold">Midtrans Secure</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Secondary Infrastructure Capabilities */}
        <div id="compliance" className="mt-12 scroll-mt-24 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-xs">
          <div className="mb-8 border-b border-[#E2E8F0] pb-5">
            <h3 className="text-lg font-bold text-[#0F172A]">Platform Infrastructure & Security Standards</h3>
            <p className="text-xs text-[#64748B] mt-1">Built with high data privacy standards and reliable API performance across web and mobile.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="text-[#059669] font-mono text-xs font-bold">01.</div>
              <h4 className="text-sm font-bold text-[#0F172A]">Secure Health Records</h4>
              <p className="text-xs text-[#475569] leading-relaxed">Encrypted clinical history organized safely for every rescued pet.</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#059669] font-mono text-xs font-bold">02.</div>
              <h4 className="text-sm font-bold text-[#0F172A]">Licensed Vet Network</h4>
              <p className="text-xs text-[#475569] leading-relaxed">Verified doctors and certified clinics ensuring medical standards.</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#059669] font-mono text-xs font-bold">03.</div>
              <h4 className="text-sm font-bold text-[#0F172A]">Rescue Reporting Hub</h4>
              <p className="text-xs text-[#475569] leading-relaxed">Efficient coordination between local feeders and shelter operators.</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#059669] font-mono text-xs font-bold">04.</div>
              <h4 className="text-sm font-bold text-[#0F172A]">Community Forum</h4>
              <p className="text-xs text-[#475569] leading-relaxed">Structured discussions with nested replies and community voting.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

