'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Heart, Cross, Link2, Users } from 'lucide-react';

type BadgeColor = 'emerald' | 'pink' | 'purple' | 'blue';

// ============================================================================
// DATA CARD (edit konten di sini)
// ============================================================================
interface FeatureData {
  slug: string;
  badge: string;
  badgeColor: BadgeColor;
  title: string;
  description: string;
  items: string[];
  cta: string;
  imageUrl: string;
  imageClassName?: string;
  badgeIcon: React.ReactNode;
  floatingBadgeIcon?: React.ReactNode;
  doodleText?: string;
}

// Ukuran maskot. Default untuk semua card, bisa ditimpa per card lewat `imageClassName`.
const IMAGE_DEFAULT =
  'max-h-[210px] max-w-[190px] scale-110 group-hover:scale-[1.15] sm:max-h-[230px]';

const FEATURES: FeatureData[] = [
  {
    slug: 'relationships',
    badge: 'RELATIONSHIPS',
    badgeColor: 'pink',
    title: 'Build Meaningful Connections',
    description: 'Find the right home, build lasting bonds, and be part of a caring community.',
    items: ['Adoption matching', 'Foster & volunteer', 'Community events'],
    cta: 'Explore Relationships',
    imageUrl:
      'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ff1ca728-5cfe-444d-8633-eb3cf2c56fe4.png',
    badgeIcon: <Heart className="h-4 w-4" />,
    doodleText: 'Find a home,\nfind a friend ♡',
  },
  {
    slug: 'health',
    badge: 'HEALTH',
    badgeColor: 'emerald',
    title: 'Healthier Pets, Happier Lives',
    description:
      'Access trusted veterinary care, track health records, and keep them in the best shape.',
    items: ['Vet appointments', 'Health records', 'Vaccination reminders'],
    cta: 'Explore Health',
    imageUrl:
      'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/06c7dcad-8b61-4806-9fcc-a4e8194eda7a.png',
    badgeIcon: <Cross className="h-4 w-4" />,
    doodleText: 'Healthy pets,\nhappy hearts ♡',
  },
  {
    slug: 'integration',
    badge: 'INTEGRATION',
    badgeColor: 'blue',
    title: 'Physical to Digital Connectivity',
    description:
      'Use QR technology to bridge the real world and digital world for every animal.',
    items: ['QR pet tags', 'Shelter & clinic integration', 'Government partnership'],
    cta: 'Explore Integration',
    imageUrl:
      'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/493b117f-2141-4e50-aff4-b1df02617530.png',
    badgeIcon: <Link2 className="h-4 w-4" />,
    doodleText: 'Scan\nConnect\nCare ♡',
  },
  {
    slug: 'community',
    badge: 'COMMUNITY',
    badgeColor: 'purple',
    title: 'Stronger Together',
    description:
      'A growing community of animal lovers, organizations, and changemakers working for a kinder world.',
    items: ['Share stories', 'Join campaigns', 'Support each other'],
    cta: 'Explore Community',
    imageUrl:
      'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/2d751d03-d573-427b-b36d-3e2006d5ad4d.png',
    badgeIcon: <Users className="h-4 w-4" />,
    doodleText: 'Real people.\nReal impact. ♡',
  },
];

const colorStyles: Record<
  BadgeColor,
  {
    tileBg: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    checkColor: string;
    cardBg: string;
    cardBorder: string;
    floatingBadgeText: string;
    floatingBadgeBorder: string;
    doodleColor: string;
    ctaHover: string;
  }
> = {
  emerald: {
    tileBg: 'bg-emerald-100',
    badgeBg: 'bg-emerald-100/70',
    badgeText: 'text-emerald-700',
    badgeBorder: 'border-emerald-200/80',
    checkColor: 'text-emerald-500',
    cardBg: 'from-emerald-50/50 via-white to-white',
    cardBorder: 'border-emerald-100/80',
    floatingBadgeText: 'text-emerald-600',
    floatingBadgeBorder: 'border-emerald-100',
    doodleColor: 'text-emerald-700',
    ctaHover: 'hover:border-emerald-300 hover:text-emerald-700',
  },
  pink: {
    tileBg: 'bg-rose-100',
    badgeBg: 'bg-rose-100/70',
    badgeText: 'text-rose-600',
    badgeBorder: 'border-rose-200/80',
    checkColor: 'text-rose-500',
    cardBg: 'from-rose-50/50 via-white to-white',
    cardBorder: 'border-rose-100/80',
    floatingBadgeText: 'text-rose-500',
    floatingBadgeBorder: 'border-rose-100',
    doodleColor: 'text-rose-500',
    ctaHover: 'hover:border-rose-300 hover:text-rose-600',
  },
  purple: {
    tileBg: 'bg-purple-100',
    badgeBg: 'bg-purple-100/70',
    badgeText: 'text-purple-700',
    badgeBorder: 'border-purple-200/80',
    checkColor: 'text-purple-500',
    cardBg: 'from-purple-50/50 via-white to-white',
    cardBorder: 'border-purple-100/80',
    floatingBadgeText: 'text-purple-600',
    floatingBadgeBorder: 'border-purple-100',
    doodleColor: 'text-purple-700',
    ctaHover: 'hover:border-purple-300 hover:text-purple-700',
  },
  blue: {
    tileBg: 'bg-sky-100',
    badgeBg: 'bg-sky-100/70',
    badgeText: 'text-sky-700',
    badgeBorder: 'border-sky-200/80',
    checkColor: 'text-sky-500',
    cardBg: 'from-sky-50/50 via-white to-white',
    cardBorder: 'border-sky-100/80',
    floatingBadgeText: 'text-sky-600',
    floatingBadgeBorder: 'border-sky-100',
    doodleColor: 'text-emerald-700',
    ctaHover: 'hover:border-sky-300 hover:text-sky-700',
  },
};

function FeatureCard({ feature }: { feature: FeatureData }) {
  const styles = colorStyles[feature.badgeColor];

  return (
    <div
      className={`group relative flex min-h-[260px] select-none overflow-hidden rounded-[28px] border bg-gradient-to-br ${styles.cardBg} ${styles.cardBorder} p-5 shadow-xs transition-all duration-300 hover:shadow-md sm:p-6`}
    >
      <div className="grid w-full grid-cols-12 gap-2">
        {/* ================= KIRI: TEKS & DETAIL ================= */}
        <div className="z-10 col-span-7 flex flex-col justify-between pr-1">
          <div>
            {/* Icon tile + badge pill */}
            <div className="mb-3 flex items-center gap-2">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${styles.tileBg} ${styles.badgeText}`}
              >
                {feature.badgeIcon}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${styles.badgeBg} ${styles.badgeText} ${styles.badgeBorder}`}
              >
                {feature.badge}
              </span>
            </div>

            <h3 className="mb-2 text-lg font-extrabold leading-tight tracking-tight text-slate-900 sm:text-xl">
              {feature.title}
            </h3>

            <p className="mb-3 line-clamp-4 text-[11px] font-medium leading-relaxed text-slate-500 sm:text-xs">
              {feature.description}
            </p>

            <ul className="mb-4 space-y-1.5">
              {feature.items.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2 text-[11px] font-semibold text-slate-600 sm:text-xs"
                >
                  <Check className={`h-3.5 w-3.5 shrink-0 stroke-[3] ${styles.checkColor}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA pill outline */}
          <Link
            href={`/features/${feature.slug}`}
            className={`mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-bold text-slate-800 shadow-xs transition-all hover:bg-white hover:shadow-sm ${styles.ctaHover}`}
          >
            <span>{feature.cta}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ================= KANAN: MASKOT, DOODLE, FLOATING ICON ================= */}
        <div className="pointer-events-none relative col-span-5 flex items-end justify-center">
          {feature.doodleText && (
            <div
              className={`font-handwriting absolute right-0 top-0 z-20 -rotate-6 whitespace-pre-line text-center text-xs font-extrabold leading-tight sm:text-sm ${styles.doodleColor}`}
            >
              {feature.doodleText}
            </div>
          )}

          <img
            src={feature.imageUrl}
            alt={feature.title}
            className={`relative z-10 -mb-2 -mr-2 h-auto w-full origin-bottom object-contain drop-shadow-md transition-transform duration-300 ${feature.imageClassName ?? IMAGE_DEFAULT}`}
          />

          {feature.floatingBadgeIcon && (
            <div
              className={`absolute bottom-0 right-0 z-20 grid h-12 w-12 place-items-center rounded-full border bg-white/90 shadow-md ${styles.floatingBadgeText} ${styles.floatingBadgeBorder}`}
            >
              {feature.floatingBadgeIcon}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function FeatureCardItems() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {FEATURES.map((feature) => (
        <div key={feature.slug} id={feature.slug} className="scroll-mt-28">
          <FeatureCard feature={feature} />
        </div>
      ))}
    </div>
  );
}

export default FeatureCardItems;
