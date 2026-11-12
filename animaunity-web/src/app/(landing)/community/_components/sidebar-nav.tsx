'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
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
  ArrowRight,
  X,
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

/**
 * Motion hanya untuk: mascot (satu-satunya gerak ambient), parallax saat pointer
 * bergerak, kilau tombol saat hover, dan empty state saat mencari.
 * Semua dimatikan otomatis untuk pengguna dengan prefers-reduced-motion.
 * (Jika proyek Anda punya tailwind.config, keyframes ini bisa dipindahkan ke sana.)
 */
const SIDEBAR_STYLES = `
@keyframes sn-float {
  0%, 100% { transform: translateY(0) rotate(-1.5deg); }
  50% { transform: translateY(-6px) rotate(1.5deg); }
}
@keyframes sn-shine {
  from { transform: translateX(-140%) skewX(-20deg); }
  to { transform: translateX(380%) skewX(-20deg); }
}
@keyframes sn-pop {
  from { opacity: 0; transform: translateY(6px) scale(.98); }
  to { opacity: 1; transform: none; }
}
.sn-float { animation: sn-float 4.5s ease-in-out infinite; }
.sn-pop { animation: sn-pop .25s cubic-bezier(.2, .8, .2, 1) both; }
.sn-shine { transform: translateX(-140%) skewX(-20deg); }
.sn-cta:hover .sn-shine { animation: sn-shine .9s ease; }
.sn-parallax {
  transform: translate3d(calc(var(--px, 0) * 10px), calc(var(--py, 0) * 6px), 0);
  transition: transform .3s ease-out;
  will-change: transform;
}
.sn-parallax-rev {
  transform: translate3d(calc(var(--px, 0) * -8px), calc(var(--py, 0) * -6px), 0);
  transition: transform .3s ease-out;
}
.sn-scroll { scrollbar-width: thin; scrollbar-color: #e5e5e5 transparent; }
@media (prefers-reduced-motion: reduce) {
  .sn-float, .sn-pop, .sn-cta:hover .sn-shine { animation: none; }
  .sn-parallax, .sn-parallax-rev { transform: none; transition: none; }
}
`;

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Menandai bagian label yang cocok dengan kata pencarian. */
function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;

  // split dengan capturing group → bagian yang cocok selalu ada di index ganjil
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, 'ig'));
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            className="rounded bg-emerald-200/70 px-0.5 text-inherit"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

type Indicator = { top: number; height: number; visible: boolean };

export function SidebarNav() {
  const { dictionary } = useLocale();
  const t = dictionary.communitySidebarNav;

  // Key opsional: tambahkan `clearSearch` ke dictionary agar label ini ikut ter-lokalisasi.
  const clearLabel =
    (t as unknown as { clearSearch?: string }).clearSearch ?? 'Clear';

  const promoMascotUrl = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/3ae3aa4f-7df8-4e45-a250-a6d2d9446891.png";

  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<NavId>(
    NAV_ITEMS.find((item) => item.active)?.id ?? NAV_ITEMS[0].id,
  );
  const [indicator, setIndicator] = useState<Indicator | null>(null);
  const [isMac, setIsMac] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const promoRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<NavId, HTMLAnchorElement>());

  /* ------------------------------ Filtering ------------------------------ */

  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(
    () =>
      normalizedQuery
        ? NAV_ITEMS.filter((item) =>
            t.nav[item.id].toLowerCase().includes(normalizedQuery),
          )
        : NAV_ITEMS,
    [normalizedQuery, t.nav],
  );

  /* ------------------------ Sliding active indicator ---------------------- */

  const measureIndicator = useCallback(() => {
    const el = itemRefs.current.get(activeId);
    setIndicator((prev) => {
      if (!el) return prev && prev.visible ? { ...prev, visible: false } : prev;
      const next = { top: el.offsetTop, height: el.offsetHeight, visible: true };
      return prev &&
        prev.visible &&
        prev.top === next.top &&
        prev.height === next.height
        ? prev
        : next;
    });
  }, [activeId]);

  useIsomorphicLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator, filteredItems]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measureIndicator);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [measureIndicator]);

  /* ------------------------- Hash sync + scroll-spy ----------------------- */

  useEffect(() => {
    const syncFromHash = () => {
      const match = NAV_ITEMS.find((item) => item.href === window.location.hash);
      if (match) setActiveId(match.id);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);

    // Scroll-spy: aktif otomatis mengikuti section yang sedang terlihat (jika section-nya ada).
    const targets = NAV_ITEMS.map((item) => ({
      id: item.id,
      el: document.getElementById(item.href.slice(1)),
    })).filter((target): target is { id: NavId; el: HTMLElement } => !!target.el);

    let observer: IntersectionObserver | undefined;
    if (targets.length && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = targets.find((tg) => tg.el === entry.target);
            if (target) setActiveId(target.id);
          });
        },
        { rootMargin: '-25% 0px -65% 0px' },
      );
      targets.forEach((target) => observer!.observe(target.el));
    }

    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      observer?.disconnect();
    };
  }, []);

  /* ---------------------------- Keyboard shortcuts ------------------------ */

  useEffect(() => {
    requestAnimationFrame(() => setIsMac(/Mac|iPhone|iPad/i.test(navigator.userAgent)));

    const onKeyDown = (e: KeyboardEvent) => {
      const input = inputRef.current;
      // Sidebar disembunyikan di bawah breakpoint lg → jangan bajak shortcut browser.
      if (!input || input.offsetParent === null) return;

      const target = e.target as HTMLElement | null;
      const isTyping =
        !!target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.focus();
        input.select();
      } else if (e.key === '/' && !isTyping) {
        e.preventDefault();
        input.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  /* -------------------------------- Handlers ------------------------------ */

  const clearSearch = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const first = filteredItems[0];

    if (e.key === 'Escape') {
      e.preventDefault();
      if (query) setQuery('');
      else inputRef.current?.blur();
    } else if (e.key === 'ArrowDown' && first) {
      e.preventDefault();
      itemRefs.current.get(first.id)?.focus();
    } else if (e.key === 'Enter' && first) {
      e.preventDefault();
      const el = itemRefs.current.get(first.id);
      el?.click();
      el?.focus();
    }
  };

  const handleNavKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;

    const anchors = filteredItems
      .map((item) => itemRefs.current.get(item.id))
      .filter((el): el is HTMLAnchorElement => !!el);
    if (!anchors.length) return;

    e.preventDefault();
    const current = anchors.findIndex((el) => el === document.activeElement);

    if (e.key === 'Home') anchors[0].focus();
    else if (e.key === 'End') anchors[anchors.length - 1].focus();
    else if (e.key === 'ArrowDown')
      anchors[Math.min(current + 1, anchors.length - 1)].focus();
    else if (current <= 0) inputRef.current?.focus();
    else anchors[current - 1].focus();
  };

  const handlePromoMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = promoRef.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--px', ((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    el.style.setProperty('--py', ((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };

  const handlePromoLeave = () => {
    const el = promoRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  /* --------------------------------- Render ------------------------------- */

  return (
    <aside className="hidden lg:col-span-3 lg:block">
      <style>{SIDEBAR_STYLES}</style>

      <div className="sn-scroll sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto overflow-x-hidden overscroll-contain rounded-[2rem] border border-neutral-100 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md">

        {/* Search Input */}
        <div
          role="search"
          className="group/search relative flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-4 py-3 shadow-sm transition-all duration-200 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 focus-within:shadow-[0_0_0_4px_rgba(16,185,129,0.12)]"
        >
          <Search className="h-4 w-4 shrink-0 text-neutral-400 transition-colors duration-200 group-focus-within/search:text-emerald-600" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-sm text-neutral-800 outline-none placeholder:text-neutral-400 [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={clearSearch}
              aria-label={clearLabel}
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 transition-all hover:bg-neutral-200 hover:text-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 active:scale-90"
            >
              <X className="h-3 w-3" strokeWidth={2.5} />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="shrink-0 rounded-md border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-400 transition-opacity group-focus-within/search:opacity-0"
            >
              {isMac ? '⌘' : 'Ctrl'} K
            </kbd>
          )}
        </div>

        {/* Navigation List */}
        <nav
          ref={navRef}
          onKeyDown={handleNavKeyDown}
          className="relative mt-6 flex flex-col gap-1"
        >
          {/* Sliding active indicator */}
          {indicator && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-0 z-0 rounded-2xl bg-[#eef8f4] transition-[transform,height,opacity] duration-300 ease-[cubic-bezier(0.34,1.2,0.64,1)] motion-reduce:transition-none"
              style={{
                height: indicator.height,
                opacity: indicator.visible ? 1 : 0,
                transform: `translateY(${indicator.top}px)`,
              }}
            >
              <span className="absolute left-1.5 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-emerald-600" />
            </span>
          )}

          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeId;
            return (
              <Link
                key={item.id}
                ref={(el: HTMLAnchorElement | null) => {
                  if (el) itemRefs.current.set(item.id, el);
                  else itemRefs.current.delete(item.id);
                }}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`group/item relative z-10 flex items-center justify-between gap-3 rounded-2xl px-3 py-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-emerald-500/60 ${
                  isActive
                    ? 'text-[#093828]'
                    : 'text-neutral-600 hover:bg-neutral-50'
                } ${isActive && !indicator ? 'bg-[#eef8f4]' : ''}`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-white text-[#093828] shadow-sm ring-1 ring-emerald-900/5'
                        : 'bg-neutral-50 text-neutral-500 group-hover/item:bg-white group-hover/item:text-emerald-700 group-hover/item:shadow-sm'
                    }`}
                  >
                    <Icon
                      className="h-5 w-5 transition-transform duration-200 group-hover/item:-rotate-6 group-hover/item:scale-110 motion-reduce:transform-none"
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                  </span>
                  <span
                    className={`text-sm transition-transform duration-200 group-hover/item:translate-x-0.5 motion-reduce:transform-none ${
                      isActive
                        ? 'font-bold'
                        : 'font-semibold text-neutral-600 group-hover/item:text-[#093828]'
                    }`}
                  >
                    <Highlight text={t.nav[item.id]} query={query} />
                  </span>
                </div>
                {item.count && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums transition-all duration-200 group-hover/item:scale-105 motion-reduce:transform-none ${
                      isActive
                        ? 'bg-pink-500 text-white shadow-sm shadow-pink-500/30'
                        : 'bg-pink-100 text-pink-600 group-hover/item:bg-pink-200'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Empty state (tanpa teks baru: menampilkan kata yang dicari + tombol hapus) */}
        {filteredItems.length === 0 && (
          <div
            role="status"
            className="sn-pop mt-1 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-neutral-200 bg-neutral-50/60 px-4 py-7 text-center"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-neutral-400 shadow-sm ring-1 ring-neutral-100">
              <Search className="h-5 w-5" />
            </span>
            <p className="max-w-full break-words text-sm font-semibold text-neutral-600">
              “{query.trim()}”
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#093828] shadow-sm ring-1 ring-neutral-200 transition-all hover:ring-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 active:scale-95"
            >
              <X className="h-3 w-3" strokeWidth={2.5} />
              {clearLabel}
            </button>
          </div>
        )}

        {/* Promo Banner */}
        <div
          ref={promoRef}
          onPointerMove={handlePromoMove}
          onPointerLeave={handlePromoLeave}
          className="group/promo relative mt-8 flex flex-col items-center overflow-hidden rounded-[1.5rem] border border-[#faecd8] bg-[#fef6ee] px-4 pb-5 pt-6 text-center shadow-sm transition-shadow duration-300 hover:shadow-md"
        >

          {/* Decorative Doodles (bergeser berlawanan arah dengan pointer) */}
          <span aria-hidden="true" className="sn-parallax-rev absolute left-4 top-5">
            <svg className="h-4 w-4 -rotate-12 text-emerald-700 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L15 8L22 9L17 14L18 21L12 17L6 21L7 14L2 9L9 8Z" strokeLinejoin="round" strokeLinecap="round"/>
            </svg>
          </span>
          <span aria-hidden="true" className="sn-parallax-rev absolute right-4 top-8">
            <svg className="h-5 w-5 rotate-12 text-pink-500 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinejoin="round" strokeLinecap="round"/>
            </svg>
          </span>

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
            <span className="sn-parallax relative z-20 -mb-2.5 block">
              <span className="block transition-transform duration-300 group-hover/promo:-rotate-2 group-hover/promo:scale-105 motion-reduce:transform-none">
                <img
                  src={promoMascotUrl}
                  alt={t.mascotAlt}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="sn-float w-[110px] select-none object-contain drop-shadow-md"
                />
              </span>
            </span>

            {/* Button */}
            <button
              type="button"
              className="sn-cta group/cta relative z-10 flex w-full items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#093828] px-4 py-2.5 text-[11px] font-bold text-white shadow-md shadow-emerald-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#06291d] hover:shadow-lg hover:shadow-emerald-950/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fef6ee] active:translate-y-0 active:scale-95 motion-reduce:transform-none"
            >
              <span
                aria-hidden="true"
                className="sn-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/20"
              />
              <span className="relative">{t.createPost}</span>
              <ArrowRight className="relative h-3 w-3 transition-transform duration-200 group-hover/cta:translate-x-1 motion-reduce:transform-none" />
            </button>

          </div>
        </div>

      </div>
    </aside>
  );
}
