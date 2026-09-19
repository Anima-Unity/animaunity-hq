'use client';

import React, { useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E7EB] bg-[#F4F7F6]/90 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Brand Logo */}
        <a href="/" className="flex items-center space-x-2 font-extrabold text-xl tracking-tight text-[#111827]">
          <span className="text-[#059669]">Anima</span>
          <span>Unity</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#4B5563]">
          <a href="#features" className="transition-colors hover:text-[#059669]">
            Solutions
          </a>
          <a href="#compliance" className="transition-colors hover:text-[#059669]">
            Trust & Safety
          </a>
          <a href="#ecosystem" className="transition-colors hover:text-[#059669]">
            Community
          </a>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="/login"
            className="text-sm font-semibold text-[#4B5563] transition-colors hover:text-[#111827] px-3.5 py-2 rounded-xl hover:bg-[#DEE7E5]/50"
          >
            Partner Login
          </a>
          <a
            href="/register"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-[#059669] px-4 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#047857] active:scale-[0.98]"
          >
            Join Network
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex items-center justify-center p-2 rounded-xl text-[#4B5563] hover:text-[#111827] hover:bg-[#DEE7E5]/60 sm:hidden focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-[#E5E7EB] bg-[#F4F7F6] px-4 pt-3 pb-6 space-y-4">
          <nav className="flex flex-col space-y-2 text-sm font-semibold text-[#111827]">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-[#DEE7E5]/60 transition-colors"
            >
              Solutions
            </a>
            <a
              href="#compliance"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-[#DEE7E5]/60 transition-colors"
            >
              Trust & Safety
            </a>
            <a
              href="#ecosystem"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-[#DEE7E5]/60 transition-colors"
            >
              Community
            </a>
          </nav>

          <div className="pt-3 border-t border-[#E5E7EB] flex flex-col gap-2">
            <a
              href="/login"
              className="w-full text-center py-2.5 text-sm font-semibold text-[#111827] border border-[#E5E7EB] bg-white rounded-xl hover:bg-[#DEE7E5]/40"
            >
              Partner Login
            </a>
            <a
              href="/register"
              className="w-full text-center py-2.5 text-sm font-semibold bg-[#059669] text-white rounded-xl shadow-xs hover:bg-[#047857]"
            >
              Join Network
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
