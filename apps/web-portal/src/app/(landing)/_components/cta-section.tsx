import React from 'react';

export function CtaSection() {
  return (
    <section id="ecosystem" className="scroll-mt-16 relative overflow-hidden py-20 bg-white border-b border-[#E2E8F0]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#ECFDF5]/60 p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6 shadow-xs">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#059669]">
            Join the AnimaUnity Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            Ready to Transform Animal Welfare Together?
          </h2>
          <p className="text-[#475569] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Whether you run a non-profit shelter, manage a certified veterinary clinic, or want to adopt a rescued pet—AnimaUnity provides the enterprise-grade tools you need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="/register"
              className="w-full sm:w-auto inline-flex h-11 items-center justify-center rounded-xl bg-[#059669] px-6 text-sm font-bold text-white shadow-xs transition-all hover:bg-[#047857] active:scale-[0.98]"
            >
              Register Organization Free
            </a>
            <a
              href="/login"
              className="w-full sm:w-auto inline-flex h-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-6 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              Partner Portal Login
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
