import React from 'react';
import Link from 'next/link';
import { 
  PawPrint, 
  ArrowRight, 
  CheckCircle2,
  Users
} from 'lucide-react';

const UPCOMING_EVENTS = [
  {
    id: 1,
    month: 'OCT',
    date: '12',
    title: 'Online Webinar',
    subtitle: 'Pet Health 101',
    time: '10:00 - 12:00 WIB'
  },
  {
    id: 2,
    month: 'OCT',
    date: '18',
    title: 'Shelter Visit',
    subtitle: 'Community Meetup',
    time: '08:00 - 11:00 WIB'
  },
  {
    id: 3,
    month: 'OCT',
    date: '26',
    title: 'Donation Drive',
    subtitle: 'Food & Supplies',
    time: '09:00 - 15:00 WIB'
  }
];

export function SidebarWidgets() {
  const impactMascotUrl = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/d8364629-7e2f-4ecc-94ad-054294342fca.png";

  return (
    <aside className="hidden lg:col-span-3 lg:block space-y-6">
      <div className="sticky top-6 space-y-6">
        
        {/* ================= FEATURED COMMUNITY WIDGET ================= */}
        <div className="rounded-[2rem] border border-neutral-100 bg-white p-5 shadow-sm">
          {/* Header */}
          <div className="mb-4 flex items-center gap-2">
            <PawPrint className="h-5 w-5 text-emerald-700" />
            <h3 className="font-bold text-[#093828]">Featured Community</h3>
          </div>
          
          {/* Cover Image Placeholder */}
          <div className="relative mb-4 flex h-32 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-emerald-100/50 bg-gradient-to-tr from-emerald-100 via-emerald-50 to-[#eef8f4]">
            <Users className="mb-1.5 h-8 w-8 text-emerald-200" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
              Cover Placeholder
            </span>
            
            {/* Active Badge */}
            <div className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-emerald-700 shadow-sm backdrop-blur">
              <CheckCircle2 className="h-3 w-3 fill-emerald-100 text-emerald-600" /> 
              Active
            </div>
          </div>
          
          {/* Details */}
          <h4 className="mb-1.5 text-[15px] font-bold leading-snug text-[#093828]">
            Anima Unity Volunteers
          </h4>
          <p className="mb-5 text-[12px] font-medium leading-relaxed text-neutral-500">
            A community of passionate people who give their time and love to help animals in need.
          </p>
          
          {/* Footer: Members & CTA */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2">
                <img className="h-7 w-7 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="Member 1" />
                <img className="h-7 w-7 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" alt="Member 2" />
                <img className="h-7 w-7 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" alt="Member 3" />
              </div>
              <div className="text-[10px] leading-tight">
                <span className="block text-[11px] font-bold text-neutral-900">1.2K</span>
                <span className="block font-medium text-neutral-500">Members</span>
              </div>
            </div>
            <button className="flex items-center gap-1.5 rounded-full bg-[#093828] px-4 py-2 text-[11px] font-bold text-white shadow-md shadow-emerald-900/20 transition-all hover:bg-[#06291d] active:scale-95">
              Join Group <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* ================= UPCOMING EVENTS WIDGET ================= */}
        <div className="rounded-[2rem] border border-neutral-100 bg-white p-5 shadow-sm">
          {/* Header */}
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PawPrint className="h-5 w-5 text-emerald-700" />
              <h3 className="font-bold text-[#093828]">Upcoming Events</h3>
            </div>
            <Link href="#events" className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:underline">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {/* Events List */}
          <div className="space-y-4">
            {UPCOMING_EVENTS.map((event, idx) => (
              <div 
                key={event.id} 
                className={`flex items-center gap-3.5 ${
                  idx !== UPCOMING_EVENTS.length - 1 ? 'border-b border-neutral-100 pb-4' : ''
                }`}
              >
                {/* Date Box */}
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100/50 bg-[#f0f7ff] text-[#2563eb]">
                  <span className="text-[9px] font-bold uppercase tracking-wider">{event.month}</span>
                  <span className="text-lg font-black leading-none">{event.date}</span>
                </div>
                
                {/* Details */}
                <div className="min-w-0 flex-1 py-0.5">
                  <h4 className="mb-0.5 truncate text-xs font-bold text-[#093828]">{event.title}</h4>
                  <p className="truncate text-[11px] font-semibold text-neutral-600">{event.subtitle}</p>
                  <p className="mt-0.5 text-[10px] font-medium text-neutral-400">{event.time}</p>
                </div>
                
                {/* Action */}
                <button className="shrink-0 rounded-full bg-[#093828] px-4 py-1.5 text-[11px] font-bold text-white shadow-sm transition-colors hover:bg-[#06291d]">
                  Join
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ================= IMPACT QUOTE BANNER ================= */}
        <div className="relative overflow-hidden rounded-[2rem] border border-pink-100 bg-gradient-to-br from-[#fdf2f8] to-[#fff7ed] p-6 shadow-sm">
          
          <div className="relative z-10 w-2/3 pt-2">
            <span className="absolute -left-1 -top-3 font-serif text-4xl font-black text-emerald-800/20">"</span>
            <h4 className="-rotate-3 pl-2 font-handwriting text-[22px] font-black leading-[1.1] text-[#0f2e21]">
              Small actions.<br/>Big Impact.
            </h4>
            <div className="mt-3 flex gap-2 pl-3">
              <span className="rotate-12 text-sm text-pink-400">♡</span>
              <span className="-rotate-12 text-lg text-pink-400">♡</span>
            </div>
          </div>

          <img 
            src={impactMascotUrl}
            alt="Impact Mascot"
            className="absolute -bottom-2 -right-2 z-10 w-28 object-contain drop-shadow-xl" 
          />
          
        </div>

      </div>
    </aside>
  );
}
