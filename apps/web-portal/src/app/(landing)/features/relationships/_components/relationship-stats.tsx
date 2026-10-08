import React from 'react';
import { 
  Heart, 
  Home, 
  Users, 
  Link as LinkIcon, 
  PawPrint,
  ArrowRight
} from 'lucide-react';

const STATS_DATA = [
  {
    icon: Heart,
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-500',
    value: '12.5K+',
    label: 'Adoptions',
    desc: 'Animals found their forever families.',
  },
  {
    icon: Home,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    value: '3.8K+',
    label: 'Foster Families',
    desc: 'Temporary care, lasting impact.',
  },
  {
    icon: Users,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-500',
    value: '18.2K+',
    label: 'Active Users',
    desc: 'Building a community of animal lovers.',
  },
  {
    icon: LinkIcon,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    value: '95%',
    label: 'Reunification Rate',
    desc: 'Lost pets found and reunited.',
  }
];

export function RelationshipStats() {
  return (
    <section className="relative w-full bg-white py-20 lg:py-32">
      <div className="container mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Context */}
          <div className="lg:col-span-4">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">
              <PawPrint className="h-4 w-4 text-emerald-600" />
              <span className="text-[11px] font-black tracking-widest text-emerald-700">
                WHY RELATIONSHIPS MATTER
              </span>
            </div>
            
            <h2 className="mb-6 text-4xl font-black leading-tight text-[#0f2e21] lg:text-5xl">
              Why Relationships<br/>
              <span className="font-handwriting text-emerald-600">Matter <span className="inline-block text-pink-400">♡</span></span>
            </h2>
            
            <p className="mb-8 text-sm font-medium leading-relaxed text-neutral-600 lg:text-base">
              Every adoption, foster, and connection creates a safer, healthier, and happier future for animals — and a more compassionate world for all.
            </p>

            <div className="flex items-center gap-4 rounded-3xl border border-emerald-100 bg-[#f2fdf9] p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100">
                <PawPrint className="h-6 w-6 text-emerald-600" />
              </div>
              <p className="text-sm font-bold text-[#093828]">
                A home is more than a place.<br/>
                <span className="text-emerald-700">It's a relationship.</span>
              </p>
            </div>
          </div>

          {/* Right Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-6">
            {STATS_DATA.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="group flex flex-col rounded-[2rem] border border-neutral-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-md">
                  <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform group-hover:scale-110 ${stat.iconBg}`}>
                    <Icon className={`h-7 w-7 ${stat.iconColor}`} />
                  </div>
                  <h3 className="text-3xl font-black text-[#0f2e21]">{stat.value}</h3>
                  <h4 className="mb-2 mt-1 text-sm font-bold text-neutral-800">{stat.label}</h4>
                  <p className="mb-6 flex-1 text-xs font-medium leading-relaxed text-neutral-500">
                    {stat.desc}
                  </p>
                  <button className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-50 text-neutral-400 transition-colors group-hover:bg-[#093828] group-hover:text-white">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
