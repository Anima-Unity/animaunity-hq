import React from 'react';

export function Footer() {
  return (
    <footer className="bg-[#F8FAFC] border-t border-[#E2E8F0] text-[#0F172A]">
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="/" className="flex items-center space-x-2.5 font-extrabold text-xl tracking-tight text-[#0F172A]">
              <div className="w-8 h-8 rounded-lg bg-[#059669] flex items-center justify-center text-white text-sm font-bold shadow-xs">
                🐾
              </div>
              <span>
                <span className="text-[#059669]">Anima</span>Unity
              </span>
            </a>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-sm">
              Connecting shelters, licensed vets, and animal advocates across Southeast Asia. Streamlining rescues, encrypted health records, and ethical adoptions on one unified platform.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#ECFDF5] border border-[#059669]/20 text-[11px] font-medium text-[#065F46]">
                <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
                Free for Non-Profit Shelters
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-[11px] font-medium text-[#475569]">
                PDP Compliance Ready
              </span>
            </div>
          </div>

          {/* Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Platform Solutions
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#475569]">
              <li><a href="#features" className="hover:text-[#059669] transition-colors">Shelter Management OS</a></li>
              <li><a href="#features" className="hover:text-[#059669] transition-colors">Ethical Adoption Directory</a></li>
              <li><a href="#features" className="hover:text-[#059669] transition-colors">PawHelp Crowdfunding</a></li>
              <li><a href="#features" className="hover:text-[#059669] transition-colors">Stray Rescue Reporting</a></li>
            </ul>
          </div>

          {/* Get Involved */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Get Involved
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#475569]">
              <li><a href="/register" className="hover:text-[#059669] transition-colors">Register as Vet / Clinic</a></li>
              <li><a href="/register" className="hover:text-[#059669] transition-colors">Register Shelter / NGO</a></li>
              <li><a href="/login" className="hover:text-[#059669] transition-colors">Partner Portal Login</a></li>
              <li><a href="#features" className="hover:text-[#059669] transition-colors">Community Forum</a></li>
            </ul>
          </div>

          {/* Trust & Security */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Trust & Security
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#475569]">
              <li><a href="#compliance" className="hover:text-[#059669] transition-colors">Anti-Commercial Policy</a></li>
              <li><a href="#compliance" className="hover:text-[#059669] transition-colors">Digital Agreements</a></li>
              <li><a href="#compliance" className="hover:text-[#059669] transition-colors">Data Privacy Standards</a></li>
              <li><a href="mailto:support@animaunity.org" className="hover:text-[#059669] transition-colors">Help & API Support</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#94A3B8]">
          <p>&copy; {new Date().getFullYear()} AnimaUnity. All rights reserved. Built for animal welfare.</p>
          <div className="flex items-center space-x-4">
            <span>Secure Endpoints</span>
            <span>•</span>
            <span>Midtrans Gateway</span>
            <span>•</span>
            <span>Encrypted Records</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
