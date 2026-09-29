'use client';

import React, { useState, useEffect } from 'react';

interface Category {
  id: string;
  label: string;
  badge?: string;
}

const categories: Category[] = [
  { id: 'all', label: 'All Features' },
  { id: 'identity', label: 'Identity & Legal', badge: 'Core' },
  { id: 'relationships', label: 'Relationships & Adoption' },
  { id: 'health', label: 'Health & Care' },
  { id: 'integration', label: 'Digital Integration' },
  { id: 'community', label: 'Community & Events' },
];

export function FeaturesSidebar() {
  const [activeSection, setActiveSection] = useState('all');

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

  // Opsional: Otomatis ubah active tab sesuai posisi scroll layar
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset deteksi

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
    // top-28 memastikan sidebar berada tepat di bawah Header yang sticky/fixed
    <div className="sticky top-28 space-y-6">
      {/* Container Navigasi */}
      <nav className="bg-white rounded-2xl p-3 shadow-sm border border-neutral-200/80 space-y-1">
        <p className="px-4 pt-2 pb-1 text-[11px] font-bold tracking-wider text-neutral-400 uppercase">
          Categories
        </p>
        
        {categories.map((cat) => {
          const isActive = activeSection === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => scrollToSection(cat.id)}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-emerald-500/10 text-emerald-700 font-bold'
                  : 'text-neutral-600 hover:bg-neutral-100/80 hover:text-neutral-900'
              }`}
            >
              <span>{cat.label}</span>
              {cat.badge && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isActive
                      ? 'bg-emerald-600 text-white'
                      : 'bg-neutral-100 text-neutral-500'
                  }`}
                >
                  {cat.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Info Widget */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 rounded-2xl p-5 border border-emerald-100 text-neutral-800">
        <h4 className="font-bold text-sm text-neutral-900 mb-1">
          One Ecosystem. Many Possibilities.
        </h4>
        <p className="text-xs text-neutral-600 leading-relaxed">
          Anima Unity brings together identity, health, adoption, and physical-to-digital tools into one platform.
        </p>
      </div>
    </div>
  );
}
