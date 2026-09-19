import React from 'react';

export function CtaSection() {
  return (
    <section id="ecosystem" className="scroll-mt-16 relative overflow-hidden py-20 bg-white border-b border-[#E5E7EB]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-[#E5E7EB] bg-[#ECFDF5]/60 p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#059669]">
            Join the AnimaUnity Network
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827]">
            Ready to Transform Animal Care Together?
          </h2>
          <p className="text-[#4B5563] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Whether you run a shelter, manage a vet clinic, or want to adopt a rescued pet—AnimaUnity gives you the tools to make a real difference.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="/register"
              className="w-full sm:w-auto inline-flex h-11 items-center justify-center rounded-xl bg-[#059669] px-6 text-sm font-bold text-white shadow-xs transition-all hover:bg-[#047857] active:scale-[0.98]"
            >
              Get Started for Free
            </a>
            <a
              href="/login"
              className="w-full sm:w-auto inline-flex h-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-6 text-sm font-semibold text-[#111827] hover:bg-[#F4F7F6]"
            >
              Partner Portal Login
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
