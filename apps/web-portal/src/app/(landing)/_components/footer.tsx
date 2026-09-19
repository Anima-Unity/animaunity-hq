import React from 'react';

export function Footer() {
  return (
    <footer className="bg-[#F4F7F6] border-t border-[#E5E7EB] text-[#111827]">
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <a href="/" className="flex items-center space-x-2 font-extrabold text-xl tracking-tight text-[#111827]">
              <span className="text-[#059669]">Anima</span>
              <span>Unity</span>
            </a>
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed max-w-sm">
              Connecting shelters, vets, and animal lovers across Indonesia. Streamlining rescues, medical care, and ethical adoptions on one unified platform.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#ECFDF5] border border-[#059669]/20 text-[11px] font-medium text-[#065F46]">
                <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
                Free for Shelters & NGOs
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#E5E7EB] text-[11px] font-medium text-[#4B5563]">
                Ethical Adoption Verified
              </span>
            </div>
          </div>

          {/* Solutions & Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827]">
              Platform Solutions
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#4B5563]">
              <li>
                <a href="#features" className="hover:text-[#059669] transition-colors">
                  Pet Adoption Directory
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#059669] transition-colors">
                  Shelter Management Tool
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#059669] transition-colors">
                  Emergency Medical Fund
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#059669] transition-colors">
                  Stray Rescue Reporting
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#059669] transition-colors">
                  Vet Consultations & Records
                </a>
              </li>
            </ul>
          </div>

          {/* Get Involved */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827]">
              Get Involved
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#4B5563]">
              <li>
                <a href="/register" className="hover:text-[#059669] transition-colors">
                  Register as a Vet Clinic
                </a>
              </li>
              <li>
                <a href="/register" className="hover:text-[#059669] transition-colors">
                  Register Your Shelter / NGO
                </a>
              </li>
              <li>
                <a href="/login" className="hover:text-[#059669] transition-colors">
                  Partner Portal Login
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#059669] transition-colors">
                  Community & Volunteer Hub
                </a>
              </li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827]">
              Trust & Transparency
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#4B5563]">
              <li>
                <a href="#compliance" className="hover:text-[#059669] transition-colors">
                  Anti-Commercial Policy
                </a>
              </li>
              <li>
                <a href="#compliance" className="hover:text-[#059669] transition-colors">
                  Digital Adoption Agreement
                </a>
              </li>
              <li>
                <a href="#compliance" className="hover:text-[#059669] transition-colors">
                  Data Privacy Standard
                </a>
              </li>
              <li>
                <a href="mailto:support@animaunity.org" className="hover:text-[#059669] transition-colors">
                  Help Center & Support
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#E5E7EB] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#9CA3AF]">
          <p>&copy; {new Date().getFullYear()} AnimaUnity. Caring for animals together across Indonesia.</p>
          <div className="flex items-center space-x-4">
            <span>Transparent</span>
            <span>•</span>
            <span>No Hidden Fees</span>
            <span>•</span>
            <span>Secure</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
