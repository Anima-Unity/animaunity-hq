'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Search, 
  LayoutList, 
  PawPrint, 
  Stethoscope, 
  Award, 
  Users, 
  CalendarDays, 
  HandHeart,
  ArrowRight
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import type { SidebarNavDictionary } from './sidebar-nav.dictionary';

type NavId = keyof SidebarNavDictionary['nav'];

const NAV_ITEMS: {
  id: NavId;
  icon: React.ElementType;
  href: string;
  active?: boolean;
  count?: number;
}[] = [
  { id: 'allPosts', icon: LayoutList, href: '#all-posts', active: true },
  { id: 'adoptionStories', icon: PawPrint, href: '#adoption-stories', count: 124 },
  { id: 'healthCare', icon: Stethoscope, href: '#health-care', count: 86 },
  { id: 'petTips', icon: Award, href: '#pet-tips', count: 72 },
  { id: 'community', icon: Users, href: '#community', count: 56 },
  { id: 'events', icon: CalendarDays, href: '#events', count: 32 },
  { id: 'volunteering', icon: HandHeart, href: '#volunteering', count: 18 },
];

export function SidebarNav() {
  const { dictionary } = useLocale();
  const t = dictionary.communitySidebarNav;

  const promoMascotUrl = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/3ae3aa4f-7df8-4e45-a250-a6d2d9446891.png";

  return (
    <aside className="hidden lg:col-span-3 lg:block">
      <div className="sticky top-6 rounded-[2rem] border border-neutral-100 bg-white p-5 shadow-sm">
        
        {/* Search Input */}
        <div className="relative flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-4 py-3 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500">
          <Search className="h-4 w-4 text-neutral-400" />
          <input 
            type="search" 
            placeholder={t.searchPlaceholder} 
            className="w-full bg-transparent text-sm text-neutral-800 outline-none placeholder:text-neutral-400"
          />
        </div>

        {/* Navigation List */}
        <nav className="mt-6 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center justify-between rounded-2xl px-4 py-3.5 transition-colors ${
                  item.active 
                    ? 'bg-[#eef8f4] text-[#093828]' 
                    : 'text-neutral-600 hover:bg-neutral-50'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <Icon className={`h-5 w-5 ${item.active ? 'text-[#093828]' : 'text-neutral-500'}`} strokeWidth={item.active ? 2.5 : 2} />
                  <span className={`text-sm ${item.active ? 'font-bold' : 'font-semibold text-neutral-600'}`}>
                    {t.nav[item.id]}
                  </span>
                </div>
                {item.count && (
                  <span className="rounded-full bg-pink-100 px-2 py-0.5 text-[10px] font-bold text-pink-600">
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Promo Banner */}
        <div className="relative mt-8 flex flex-col items-center overflow-hidden rounded-[1.5rem] border border-[#faecd8] bg-[#fef6ee] px-4 pb-5 pt-6 text-center shadow-sm">
          
          {/* Decorative Doodles */}
          <svg className="absolute left-4 top-5 h-4 w-4 -rotate-12 text-emerald-700 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L15 8L22 9L17 14L18 21L12 17L6 21L7 14L2 9L9 8Z" strokeLinejoin="round" strokeLinecap="round"/>
          </svg>
          <svg className="absolute right-4 top-8 h-5 w-5 rotate-12 text-pink-500 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinejoin="round" strokeLinecap="round"/>
          </svg>

          {/* Text Section */}
          <div className="relative z-10">
            <h4 className="font-handwriting text-[22px] font-black leading-[1.1] text-[#0f2e21]">
              {t.promoTitleLine1}<br />{t.promoTitleLine2}
            </h4>
            <p className="mx-auto mt-2 max-w-[140px] text-[10px] font-medium leading-snug text-neutral-600">
              {t.promoDescription}
            </p>
          </div>

          {/* Mascot & Action Stack */}
          <div className="relative mt-3 flex w-full flex-col items-center">
            
            {/* Mascot Image (Di atas tombol) */}
            <img 
              src={promoMascotUrl} 
              alt={t.mascotAlt} 
              className="relative z-20 -mb-2.5 w-[110px] object-contain drop-shadow-md"
            />

            {/* Button */}
            <button className="relative z-10 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#093828] px-4 py-2.5 text-[11px] font-bold text-white shadow-md shadow-emerald-950/20 transition-all hover:bg-[#06291d] active:scale-95">
              <span>{t.createPost}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
            
          </div>
        </div>

      </div>
    </aside>
  );
}
