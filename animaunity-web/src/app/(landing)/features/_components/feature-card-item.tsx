'use client';

import React, { memo, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Heart, Cross, Link2, Users } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import type { FeatureCardItemDictionary } from './feature-card-item.dictionary';

type BadgeColor = 'emerald' | 'pink' | 'purple' | 'blue';

// ============================================================================
// DATA CARD (edit konten di sini)
// ============================================================================
type FeatureSlug = keyof FeatureCardItemDictionary['cards'];

interface FeatureData {
  slug: FeatureSlug;
  badgeColor: BadgeColor;
  imageUrl: string;
  imageClassName?: string;
  badgeIcon: React.ReactNode;
  floatingBadgeIcon?: React.ReactNode;
}

// Ukuran maskot. Default untuk semua card, bisa ditimpa per card lewat `imageClassName`.
const IMAGE_DEFAULT =
  'max-h-[210px] max-w-[190px] scale-110 group-hover:scale-[1.15] sm:max-h-[230px]';

const FEATURES: FeatureData[] = [
  {
    slug: 'relationships',
    badgeColor: 'pink',
    imageUrl:
      'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ff1ca728-5cfe-444d-8633-eb3cf2c56fe4.png',
    badgeIcon: <Heart className="h-4 w-4" />,
  },
  {
    slug: 'health',
    badgeColor: 'emerald',
    imageUrl:
      'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/06c7dcad-8b61-4806-9fcc-a4e8194eda7a.png',
    badgeIcon: <Cross className="h-4 w-4" />,
  },
  {
    slug: 'integration',
    badgeColor: 'blue',
    imageUrl:
      'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/493b117f-2141-4e50-aff4-b1df02617530.png',
    badgeIcon: <Link2 className="h-4 w-4" />,
  },
  {
    slug: 'community',
    badgeColor: 'purple',
    imageUrl:
      'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/2d751d03-d573-427b-b36d-3e2006d5ad4d.png',
    badgeIcon: <Users className="h-4 w-4" />,
  },
];

// ============================================================================
// DESIGN TOKEN
// Token lama dipertahankan utuh. Empat token di bagian bawah adalah ekstensi
// untuk lapisan interaksi (glow kursor, shadow hover, focus ring, chip check).
// ============================================================================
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
    // --- ekstensi interaksi ---
    glow: string; // triplet RGB untuk spotlight & border glow
    hoverShadow: string;
    focusRing: string;
    checkFill: string;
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
    glow: '16 185 129',
    hoverShadow: 'group-hover:shadow-emerald-200/60',
    focusRing: 'has-[:focus-visible]:ring-emerald-400',
    checkFill: 'group-hover/item:border-emerald-500 group-hover/item:bg-emerald-500',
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
    glow: '244 63 94',
    hoverShadow: 'group-hover:shadow-rose-200/60',
    focusRing: 'has-[:focus-visible]:ring-rose-400',
    checkFill: 'group-hover/item:border-rose-500 group-hover/item:bg-rose-500',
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
    glow: '168 85 247',
    hoverShadow: 'group-hover:shadow-purple-200/60',
    focusRing: 'has-[:focus-visible]:ring-purple-400',
    checkFill: 'group-hover/item:border-purple-500 group-hover/item:bg-purple-500',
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
    glow: '14 165 233',
    hoverShadow: 'group-hover:shadow-sky-200/60',
    focusRing: 'has-[:focus-visible]:ring-sky-400',
    checkFill: 'group-hover/item:border-sky-500 group-hover/item:bg-sky-500',
  },
};

// ============================================================================
// KONFIGURASI INTERAKSI
// ============================================================================
const MAX_TILT_DEG = 5; // kemiringan maksimum card mengikuti kursor
const PARALLAX_MASCOT = { x: 10, y: 6 }; // px, maskot bergerak searah kursor
const PARALLAX_DOODLE = { x: -6, y: -4 }; // px, doodle berlawanan arah (kesan kedalaman)

const REVEAL_OBSERVER_OPTIONS: IntersectionObserverInit = {
  rootMargin: '0px 0px -8% 0px',
  threshold: 0.12,
};

type PointerMode = 'off' | 'spotlight' | 'tilt';

// ============================================================================
// HOOK: reveal sekali saat card masuk viewport
// ============================================================================
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, REVEAL_OBSERVER_OPTIONS);

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, inView] as const;
}

// ============================================================================
// FEATURE CARD
// Lapisan interaksi (satu momen utama: card yang bereaksi pada kursor):
//  1. Spotlight lembut mengikuti kursor di dalam card
//  2. Cahaya tipis menyorot border card di titik kursor
//  3. Card miring halus (tilt), maskot & doodle bergeser berlawanan (parallax)
// Hanya aktif untuk mouse & menghormati prefers-reduced-motion.
// Seluruh card bisa diklik (stretched link) dan fokus keyboard terlihat jelas.
// ============================================================================
interface FeatureCardProps {
  feature: FeatureData;
  index: number;
  dimmed: boolean;
  onActiveChange: (slug: FeatureSlug | null) => void;
}

const FeatureCard = memo(function FeatureCard({
  feature,
  index,
  dimmed,
  onActiveChange,
}: FeatureCardProps) {
  const styles = colorStyles[feature.badgeColor];
  const { dictionary } = useLocale();
  const c = dictionary.featureCardItem.cards[feature.slug];

  const [revealRef, inView] = useInView<HTMLDivElement>();
  const cardRef = useRef<HTMLElement>(null);
  const modeRef = useRef<PointerMode>('off');
  const frameRef = useRef<number | null>(null);
  const titleId = `feature-${feature.slug}-title`;

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') {
      modeRef.current = 'off';
      return;
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    modeRef.current = reduceMotion ? 'spotlight' : 'tilt';
    onActiveChange(feature.slug);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (modeRef.current === 'off') return;
    const host = e.currentTarget;
    const card = cardRef.current;
    if (!card) return;

    const { clientX, clientY } = e;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      // Diukur dari host (tidak ikut miring) supaya tepi card tidak "berkedip".
      const rect = host.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;

      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);

      if (modeRef.current === 'tilt') {
        card.style.setProperty('--px', ((x - 0.5) * 2).toFixed(3));
        card.style.setProperty('--py', ((y - 0.5) * 2).toFixed(3));
        card.style.setProperty('--rx', `${((0.5 - y) * 2 * MAX_TILT_DEG).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((x - 0.5) * 2 * MAX_TILT_DEG).toFixed(2)}deg`);
      }
    });
  };

  const handlePointerLeave = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    const card = cardRef.current;
    if (card) {
      ['--rx', '--ry', '--px', '--py'].forEach((name) => card.style.removeProperty(name));
    }
    modeRef.current = 'off';
    onActiveChange(null);
  };

  const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    if (e.target.matches(':focus-visible')) onActiveChange(feature.slug);
  };

  return (
    <div
      ref={revealRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onFocusCapture={handleFocus}
      onBlurCapture={() => onActiveChange(null)}
      style={{ transitionDelay: `${(index % 2) * 120}ms` }}
      className={`group h-full transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <article
        ref={cardRef}
        aria-labelledby={titleId}
        style={{
          transform: 'perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
        }}
        className={`relative flex h-full min-h-[260px] select-none overflow-hidden rounded-[28px] border bg-gradient-to-br ${styles.cardBg} ${styles.cardBorder} p-5 shadow-xs transition-all duration-300 ease-out group-hover:shadow-lg active:scale-[0.99] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-offset-2 sm:p-6 ${styles.hoverShadow} ${styles.focusRing} ${
          dimmed ? 'opacity-70 saturate-[.8]' : ''
        }`}
      >
        {/* Spotlight mengikuti kursor */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgb(${styles.glow} / 0.16), transparent 65%)`,
          }}
        />

        {/* Cahaya di border card pada titik kursor */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 rounded-[27px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            padding: 1,
            background: `radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgb(${styles.glow} / 0.6), transparent 70%)`,
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        <div className="relative z-10 grid w-full grid-cols-12 gap-2">
          {/* ================= KIRI: TEKS & DETAIL ================= */}
          <div className="z-10 col-span-7 flex min-w-0 flex-col justify-between pr-1">
            <div>
              {/* Icon tile + badge pill */}
              <div className="mb-3 flex items-center gap-2">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${styles.tileBg} ${styles.badgeText}`}
                >
                  {feature.badgeIcon}
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${styles.badgeBg} ${styles.badgeText} ${styles.badgeBorder}`}
                >
                  {c.badge}
                </span>
              </div>

              <h3
                id={titleId}
                className="mb-2 text-lg font-extrabold leading-tight tracking-tight text-slate-900 sm:text-xl"
              >
                {c.title}
              </h3>

              <p className="mb-3 line-clamp-4 text-[11px] font-medium leading-relaxed text-slate-500 transition-colors duration-300 group-hover:text-slate-600 sm:text-xs">
                {c.description}
              </p>

              <ul className="mb-4 space-y-1.5">
                {c.items.map((item, idx) => (
                  <li
                    key={idx}
                    style={{ transitionDelay: `${300 + idx * 80}ms` }}
                    className={`group/item transition-all duration-500 ease-out motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                      inView ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-600 transition-all duration-300 group-hover/item:translate-x-1 group-hover/item:text-slate-900 sm:text-xs">
                      <span
                        className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border border-slate-200 bg-white shadow-xs transition-all duration-300 group-hover/item:scale-110 ${styles.checkFill}`}
                      >
                        <Check
                          className={`h-2.5 w-2.5 stroke-[3.5] transition-colors duration-300 group-hover/item:text-white ${styles.checkColor}`}
                        />
                      </span>
                      <span>{item}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA pill outline. Pseudo-element `after` membuat seluruh card bisa diklik. */}
            <Link
              href={`/features/${feature.slug}`}
              aria-describedby={titleId}
              className={`mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/80 py-1.5 pl-4 pr-1.5 text-xs font-bold text-slate-800 shadow-xs transition-all duration-300 after:absolute after:inset-0 after:z-30 hover:bg-white hover:shadow-sm focus-visible:outline-none ${styles.ctaHover}`}
            >
              <span>{c.cta}</span>
              <span
                className={`grid h-6 w-6 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 ${styles.tileBg} ${styles.badgeText}`}
              >
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>

          {/* ================= KANAN: MASKOT, DOODLE, FLOATING ICON ================= */}
          <div className="pointer-events-none relative col-span-5 flex min-w-0 items-end justify-center">
            {/* Glow lembut di belakang maskot */}
            <div aria-hidden className="absolute inset-x-0 bottom-3 flex justify-center">
              <span
                className={`h-28 w-28 rounded-full opacity-60 blur-2xl transition-all duration-500 group-hover:scale-125 group-hover:opacity-90 sm:h-32 sm:w-32 ${styles.tileBg}`}
              />
            </div>

            {c.doodle && (
              <div
                className={`font-handwriting absolute right-0 top-0 z-20 -rotate-6 whitespace-pre-line text-center text-xs font-extrabold leading-tight transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110 sm:text-sm ${styles.doodleColor}`}
              >
                <div
                  className="transition-transform duration-200 ease-out"
                  style={{
                    transform: `translate3d(calc(var(--px, 0) * ${PARALLAX_DOODLE.x}px), calc(var(--py, 0) * ${PARALLAX_DOODLE.y}px), 0)`,
                  }}
                >
                  <span
                    className={`inline-block transition-opacity delay-500 duration-500 motion-reduce:opacity-100 ${
                      inView ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {c.doodle}
                  </span>
                </div>
              </div>
            )}

            <div
              className="relative z-10 flex w-full items-end justify-center transition-transform duration-200 ease-out"
              style={{
                transform: `translate3d(calc(var(--px, 0) * ${PARALLAX_MASCOT.x}px), calc(var(--py, 0) * ${PARALLAX_MASCOT.y}px), 0)`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={feature.imageUrl}
                alt={c.title}
                loading="lazy"
                decoding="async"
                draggable={false}
                className={`relative z-10 -mb-2 -mr-2 h-auto w-full origin-bottom object-contain drop-shadow-md transition-transform duration-300 ${feature.imageClassName ?? IMAGE_DEFAULT}`}
              />
            </div>

            {feature.floatingBadgeIcon && (
              <div
                className={`absolute bottom-0 right-0 z-20 grid h-12 w-12 place-items-center rounded-full border bg-white/90 shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${styles.floatingBadgeText} ${styles.floatingBadgeBorder}`}
              >
                {feature.floatingBadgeIcon}
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
});

export function FeatureCardItems() {
  // Card yang sedang disorot; card lain diredupkan sedikit agar fokus jelas.
  const [activeSlug, setActiveSlug] = useState<FeatureSlug | null>(null);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {FEATURES.map((feature, index) => (
        <div key={feature.slug} id={feature.slug} className="h-full scroll-mt-28">
          <FeatureCard
            feature={feature}
            index={index}
            dimmed={activeSlug !== null && activeSlug !== feature.slug}
            onActiveChange={setActiveSlug}
          />
        </div>
      ))}
    </div>
  );
}

export default FeatureCardItems;
