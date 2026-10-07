'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Users, 
  MessageSquare, 
  BookOpen, 
  Heart, 
  CalendarDays,
  ArrowRight
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import type { QuickLinksDictionary } from './quick-links.dictionary';

type QuickLinkId = keyof QuickLinksDictionary['items'];

const QUICK_LINKS: {
  id: QuickLinkId;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  href: string;
}[] = [
  { id: 'groups', icon: Users, iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', href: '#groups' },
  { id: 'stories', icon: MessageSquare, iconBg: 'bg-pink-100', iconColor: 'text-pink-500', href: '#stories' },
  { id: 'advice', icon: BookOpen, iconBg: 'bg-blue-100', iconColor: 'text-blue-500', href: '#advice' },
  { id: 'support', icon: Heart, iconBg: 'bg-orange-100', iconColor: 'text-orange-500', href: '#support' },
  { id: 'events', icon: CalendarDays, iconBg: 'bg-purple-100', iconColor: 'text-purple-600', href: '#events' },
];

export function QuickLinks() {
  const { dictionary } = useLocale();
  const t = dictionary.communityQuickLinks;

  return (
    <section className="relative z-20 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 -mt-16 lg:-mt-24 mb-12">
      {/* Container utama dengan background putih dan border melengkung halus */}
      <div className="rounded-[2rem] bg-white p-4 shadow-xl shadow-emerald-900/5 lg:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {QUICK_LINKS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={index}
                href={item.href}
                className="group flex flex-col rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-md active:scale-[0.97] active:bg-neutral-50 active:shadow-sm"
              >
                {/* Icon Container */}
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-active:scale-95 ${item.iconBg}`}>
                  <Icon className={`h-6 w-6 ${item.iconColor}`} />
                </div>
                
                {/* Title & Description */}
                <h3 className="mb-2 text-base font-bold text-[#0b3c29]">
                  {t.items[item.id].title}
                </h3>
                <p className="mb-6 flex-grow text-[13px] font-medium leading-relaxed text-neutral-500">
                  {t.items[item.id].description}
                </p>
                
                {/* Arrow Action */}
                <div className="mt-auto">
                  <ArrowRight className="h-4 w-4 text-emerald-600 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-2" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
