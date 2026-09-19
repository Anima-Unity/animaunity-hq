import React from 'react';

const primaryCapabilities = [
  {
    tag: 'Shelter & NGO Tools',
    title: 'Smart Shelter Management System',
    description:
      'All-in-one digital workspace to manage intake records, track animal medical history, and organize daily care schedules effortlessly.',
    highlight: '100% Free for Non-Profits',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: (
      <svg className="w-6 h-6 text-[#2563EB]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    tag: 'Ethical Adoption',
    title: 'Verified Digital Adoption Network',
    description:
      'Connect rescued animals with verified adopters. Streamline screening with digital adoption agreements designed to prevent animal exploitation.',
    highlight: 'Protection Guaranteed',
    badgeColor: 'bg-[#ECFDF5] text-[#065F46] border-[#059669]/20',
    icon: (
      <svg className="w-6 h-6 text-[#059669]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457-.39-2.823-1.07-4" />
      </svg>
    ),
  },
  {
    tag: 'Emergency Rescue',
    title: 'Transparent PawHelp Medical Fund',
    description:
      'Raise urgent medical funds for critical stray rescues. Every donation goes directly to verified vet treatment with clear medical reports.',
    highlight: 'Direct & Transparent',
    badgeColor: 'bg-[#FFFBEB] text-[#92400E] border-[#D97706]/20',
    icon: (
      <svg className="w-6 h-6 text-[#D97706]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

const secondaryFeatures = [
  {
    title: 'Secure Health & Medical Records',
    description: 'Keep complete vaccination, treatment, and clinical history safely organized for every rescued pet.',
  },
  {
    title: 'Verified Veterinary Network',
    description: 'Partner with licensed doctors and certified clinics to ensure top-notch medical standards.',
  },
  {
    title: 'Stray Rescue & Reporting Hub',
    description: 'Coordinate rescue efforts efficiently between local feeders, volunteer groups, and shelters.',
  },
  {
    title: 'Community Forum & Support',
    description: 'Share knowledge, ask advice, and connect with a dedicated community of animal lovers.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-24 border-b border-[#E5E7EB] scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#059669] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#059669]/20">
            Designed for Real Impact
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111827]">
            Everything You Need to Save & Care for Pets
          </h2>
          <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed">
            Combining smart shelter tools, verified medical care, and easy adoption processes into one seamless experience.
          </p>
        </div>

        {/* Bento Grid Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {primaryCapabilities.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-xs transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-[#F4F7F6] border border-[#E5E7EB] group-hover:bg-white transition-colors">
                    {item.icon}
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border ${item.badgeColor}`}>
                    {item.highlight}
                  </span>
                </div>
                <span className="text-xs font-mono font-medium text-[#9CA3AF] uppercase tracking-wider">
                  {item.tag}
                </span>
                <h3 className="text-xl font-bold text-[#111827] mt-2 mb-3 group-hover:text-[#059669] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Features */}
        <div id="compliance" className="scroll-mt-24 rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-10 shadow-xs">
          <div className="mb-8 border-b border-[#E5E7EB] pb-5">
            <h3 className="text-lg font-bold text-[#111827]">Built on Trust, Safety & Modern Technology</h3>
            <p className="text-xs text-[#4B5563] mt-1">Ensuring high data privacy standards and reliable platform performance across web and mobile.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {secondaryFeatures.map((feat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-[#059669] font-mono text-xs font-bold">0{i + 1}.</div>
                <h4 className="text-sm font-bold text-[#111827]">{feat.title}</h4>
                <p className="text-xs text-[#4B5563] leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
