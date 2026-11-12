'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Heart,
  ArrowRight,
  Globe,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

// Safe standalone SVG components for Social Media Icons
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function XTwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" />
    </svg>
  );
}

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export function Footer() {
  const { dictionary } = useLocale();
  const { regional } = dictionary;
  const t = dictionary.footer;

  const socialLinks = [
    { name: 'Instagram', icon: InstagramIcon, href: 'https://instagram.com', color: 'hover:text-pink-500' },
    { name: 'X', icon: XTwitterIcon, href: 'https://x.com', color: 'hover:text-sky-500' },
    { name: 'LinkedIn', icon: LinkedinIcon, href: 'https://linkedin.com', color: 'hover:text-blue-600' },
    { name: 'YouTube', icon: YoutubeIcon, href: 'https://youtube.com', color: 'hover:text-red-500' },
    { name: 'Discord', icon: DiscordIcon, href: 'https://discord.com', color: 'hover:text-indigo-500' },
  ];

  const footerNavigation = {
    ecosystem: [
      { name: t.links.ecosystem.passport, href: '#identity' },
      { name: t.links.ecosystem.healthLogs, href: '#health' },
      { name: t.links.ecosystem.adoption, href: '#adoption' },
      { name: t.links.ecosystem.clinics, href: '#vets' },
      { name: t.links.ecosystem.shelters, href: '#shelters' },
    ],
    solutions: [
      { name: t.links.solutions.owners, href: '/solutions/owners' },
      { name: t.links.solutions.shelters, href: '/solutions/shelters' },
      { name: t.links.solutions.vets, href: '/solutions/vets' },
      { name: t.links.solutions.tnr, href: '/solutions/community' },
    ],
    community: [
      { name: t.links.community.stories, href: '/stories' },
      { name: t.links.community.guides, href: '/guides' },
      { name: t.links.community.volunteers, href: '/volunteers' },
      { name: t.links.community.events, href: '/events' },
    ],
    company: [
      { name: t.links.company.about, href: '/about' },
      { name: t.links.company.impact, href: '/impact' },
      { name: t.links.company.partners, href: '/partners' },
      { name: t.links.company.careers, href: '/careers' },
    ],
    legal: [
      { name: t.links.legal.privacy, href: '/privacy' },
      { name: t.links.legal.terms, href: '/terms' },
      { name: t.links.legal.security, href: '/security' },
      { name: t.links.legal.welfare, href: '/welfare' },
    ],
  };

  return (
    <footer className="border-t border-emerald-100 bg-gradient-to-b from-white to-[#eef8f3] text-neutral-600 text-xs select-none">
      
      {/* TOP SECTION: NEWSLETTER & IDENTITY SUMMARY */}
      <div className="border-b border-emerald-100 bg-white/70 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            
            <div className="lg:col-span-6 space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                <Heart className="h-3.5 w-3.5 fill-emerald-500 text-emerald-500" />
                <span>{t.newsletter.badge}</span>
              </div>
              <h3 className="font-handwriting text-3xl font-bold text-[#0F2E21] tracking-tight">
                {t.newsletter.title}
              </h3>
              <p className="text-neutral-600 text-xs max-w-md leading-relaxed">
                {t.newsletter.description}
              </p>
            </div>

            {/* NEWSLETTER INPUT */}
            <div className="lg:col-span-6 flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                placeholder={t.newsletter.placeholder}
                className="w-full rounded-2xl bg-white border border-emerald-100 px-4 py-3 text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              />
              <button
                type="button"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#093828] px-6 py-3 text-xs font-bold text-white transition-all hover:bg-[#06291d] active:scale-[0.98]"
              >
                <span>{t.newsletter.subscribe}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION GRID */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-16">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-12">
          
          {/* BRAND COLUMN + SOCIAL MEDIA */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-4 space-y-5 pr-0 lg:pr-8">
            <Link href="/" className="inline-flex items-center gap-2.5">
  <div className="h-10 w-10 overflow-hidden rounded-2xl shadow-md">
    <img
      src="https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/279f20ce-1a0a-47e2-9389-ec149ac90333.png"
      alt="Anima Unity"
      className="h-full w-full scale-150 object-cover object-center"
    />
  </div>
  <div className="flex flex-col">
    <span className="font-sans text-base font-bold text-emerald-950 tracking-tight">
      Anima Unity<sup>®</sup>
    </span>
    <span className="text-[10px] text-emerald-700 font-medium">
      {t.brand.tagline}
    </span>
  </div>
</Link>

            <p className="text-neutral-600 text-xs leading-relaxed max-w-sm">
              {t.brand.description}
            </p>

            {/* SOCIAL MEDIA ICONS */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-semibold text-neutral-500 block uppercase tracking-wider">
                {t.brand.follow}
              </span>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={idx}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-emerald-100 text-neutral-500 transition-all hover:bg-emerald-50 hover:border-emerald-200 ${item.color}`}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* REGION / LOCALE BADGE */}
            <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-medium text-neutral-600 border border-emerald-100">
              <Globe className="h-3.5 w-3.5 text-emerald-600" />
              <span>
                {t.regionLabel}: <strong className="text-emerald-950">{regional.regionName}</strong> ({regional.currency})
              </span>
            </div>
          </div>

          {/* COLUMN 1: ECOSYSTEM */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-950">{t.columns.ecosystem}</h4>
            <ul className="space-y-2">
              {footerNavigation.ecosystem.map((item, idx) => (
                <li key={idx}>
                  <Link href={item.href} className="text-neutral-600 hover:text-emerald-700 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 2: SOLUTIONS */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-950">{t.columns.solutions}</h4>
            <ul className="space-y-2">
              {footerNavigation.solutions.map((item, idx) => (
                <li key={idx}>
                  <Link href={item.href} className="text-neutral-600 hover:text-emerald-700 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: COMMUNITY */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-950">{t.columns.community}</h4>
            <ul className="space-y-2">
              {footerNavigation.community.map((item, idx) => (
                <li key={idx}>
                  <Link href={item.href} className="text-neutral-600 hover:text-emerald-700 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: COMPANY & LEGAL */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-950">{t.columns.companyLegal}</h4>
            <ul className="space-y-2">
              {footerNavigation.company.map((item, idx) => (
                <li key={idx}>
                  <Link href={item.href} className="text-neutral-600 hover:text-emerald-700 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
              {footerNavigation.legal.map((item, idx) => (
                <li key={idx}>
                  <Link href={item.href} className="text-neutral-600 hover:text-emerald-700 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* BOTTOM LEGAL & CREDITS */}
      <div className="border-t border-emerald-100 bg-white/80 py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>© 2026 Anima Unity Ecosystem. {t.rights}</span>
          </div>

          <p className="font-handwriting text-emerald-800 text-sm">
            {t.slogan}
          </p>

        </div>
      </div>

    </footer>
  );
}
