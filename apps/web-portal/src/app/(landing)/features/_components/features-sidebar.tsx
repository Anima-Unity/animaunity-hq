'use client';

import React, { useState, useEffect } from 'react';
import {
  LayoutGrid,
  Shield,
  Heart,
  Activity,
  Cpu,
  Users,
  PawPrint,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import type { FeaturesSidebarDictionary } from './features-sidebar.dictionary';

interface CategoryItem {
  id: keyof FeaturesSidebarDictionary['categories'];
  icon: React.ElementType;
}

const categories: CategoryItem[] = [
  { id: 'all', icon: LayoutGrid },
  { id: 'identity', icon: Shield },
  { id: 'relationships', icon: Heart },
  { id: 'health', icon: Activity },
  { id: 'integration', icon: Cpu },
  { id: 'community', icon: Users },
];

export function FeaturesSidebar() {
  const { dictionary } = useLocale();
  const t = dictionary.featuresSidebar;
  const [activeSection, setActiveSection] = useState('all');

  // URL Gambar Ilustrasi Better Together dari link yang diberikan
  const betterTogetherImage =
    'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ec99649f-6fc4-4fa3-831e-6a9a6bb495ef.png';

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    if (id === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Deteksi Otomatis Posisi Scroll untuk Highlight Menu
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const cat of categories) {
        if (cat.id === 'all') continue;
        const el = document.getElementById(cat.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(cat.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="sticky top-28 space-y-6 select-none">
      {/* 1. LIST NAVIGASI KATEGORI */}
      <nav className="bg-white rounded-3xl p-3 shadow-xs border border-emerald-900/5 space-y-1">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeSection === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => scrollToSection(cat.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-[#e7f7f0] text-[#0d3827] font-bold shadow-2xs'
                  : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
              }`}
            >
              <Icon
                className={`h-4.5 w-4.5 transition-colors ${
                  isActive ? 'text-[#0d3827]' : 'text-neutral-400'
                }`}
              />
              <span>{t.categories[cat.id]}</span>
            </button>
          );
        })}
      </nav>

      {/* 2. ILUSTRASI MASCOT & DOODLE "BETTER TOGETHER" */}
      <div className="relative pt-2 px-2 text-center">
        {/* Coretan / Doodle Teks di Atas Ilustrasi */}
        <div className="absolute top-0 right-4 z-10 font-handwriting text-[#0d3827] text-sm font-extrabold rotate-6 leading-tight">
          {t.betterTogetherLine1} <br /> {t.betterTogetherLine2}
          <span className="block text-emerald-600 font-normal text-xs -mt-1">
            ♡ ♡
          </span>
        </div>

        {/* Gambar Maskot */}
        <div className="relative mx-auto w-full max-w-[200px]">
          <img
            src={betterTogetherImage}
            alt={t.betterTogetherAlt}
            className="w-full h-auto object-contain drop-shadow-sm"
          />
        </div>
      </div>

      {/* 3. CARD INFO WIDGET (ECOSYSTEM) */}
      <div className="bg-[#edf8f3] rounded-3xl p-5 border border-emerald-100 space-y-3">
        <h4 className="font-handwriting text-lg font-black text-[#0d3827] leading-snug">
          {t.ecosystemTitleLine1} <br /> {t.ecosystemTitleLine2}
        </h4>
        
        <p className="text-[11px] font-medium text-neutral-600 leading-relaxed">
          {t.ecosystemDescription}
        </p>

        {/* Paw Icon Badge */}
        <div className="pt-1">
          <div className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-emerald-200/60 text-[#0d3827]">
            <PawPrint className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
