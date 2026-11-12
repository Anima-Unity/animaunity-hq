'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  PawPrint,
  Stethoscope,
  CalendarDays
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import type { PostFeedDictionary } from './post-feed.dictionary';

// Data dummy untuk mensimulasikan feed
const MOCK_POSTS = [
  {
    id: 1,
    categoryKey: 'adoption',
    author: {
      name: 'Luna',
      roleColor: 'bg-emerald-50 text-emerald-700',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
    },
    hoursAgo: 2,
    images: [
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=400&auto=format&fit=crop',
    ],
    extraImages: 2,
    stats: { likes: 248, comments: 32, shares: 12 },
    tag: { icon: PawPrint, color: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
    isLiked: true,
    isBookmarked: false,
  },
  {
    id: 2,
    categoryKey: 'health',
    author: {
      name: 'Riko',
      roleColor: 'bg-blue-50 text-blue-700',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    },
    hoursAgo: 4,
    images: [],
    stats: { likes: 186, comments: 45, shares: 8 },
    tag: { icon: Stethoscope, color: 'text-blue-700 bg-blue-50 border-blue-100' },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: 3,
    categoryKey: 'community',
    author: {
      name: 'Sari',
      roleColor: 'bg-neutral-100 text-neutral-600',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    },
    hoursAgo: 6,
    images: [
      'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=400&auto=format&fit=crop',
    ],
    stats: { likes: 120, comments: 18, shares: 6 },
    tag: { icon: CalendarDays, color: 'text-purple-700 bg-purple-50 border-purple-100' },
    isLiked: false,
    isBookmarked: false,
  },
];

type PostKey = keyof PostFeedDictionary['posts'];

const TABS = ['all', 'latest', 'popular', 'following'] as const;
const SORT_OPTIONS = ['recent', 'liked', 'discussed'] as const;

/**
 * Motion hanya sebagai respons atas aksi pengguna: like, bookmark, ganti urutan,
 * buka dropdown/lightbox, dan toast. Semua dimatikan untuk prefers-reduced-motion.
 * (Prefix `pf-` supaya tidak bentrok dengan keyframes komponen lain.)
 */
const FEED_STYLES = `
@keyframes pf-pop { from { opacity: 0; transform: translateY(6px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes pf-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes pf-zoom { from { opacity: 0; transform: scale(.96); } to { opacity: 1; transform: none; } }
@keyframes pf-toast { from { opacity: 0; transform: translateY(12px) scale(.96); } to { opacity: 1; transform: none; } }
@keyframes pf-tick-up { from { opacity: 0; transform: translateY(60%); } to { opacity: 1; transform: none; } }
@keyframes pf-tick-down { from { opacity: 0; transform: translateY(-60%); } to { opacity: 1; transform: none; } }
@keyframes pf-heart { 0% { transform: scale(1); } 30% { transform: scale(1.4); } 60% { transform: scale(.95); } 100% { transform: scale(1); } }
@keyframes pf-bookmark { 0% { transform: scale(1); } 40% { transform: scale(1.3) rotate(-6deg); } 100% { transform: scale(1); } }
@keyframes pf-burst {
  from { opacity: 1; transform: rotate(var(--a)) translateY(-8px) scale(1); }
  to { opacity: 0; transform: rotate(var(--a)) translateY(-20px) scale(.3); }
}
.pf-pop { animation: pf-pop .28s cubic-bezier(.2, .8, .2, 1) both; }
.pf-fade { animation: pf-fade .2s ease-out both; }
.pf-zoom { animation: pf-zoom .25s cubic-bezier(.2, .8, .2, 1) both; }
.pf-toast { animation: pf-toast .25s cubic-bezier(.2, .8, .2, 1) both; }
.pf-tick-up { animation: pf-tick-up .22s ease-out both; }
.pf-tick-down { animation: pf-tick-down .22s ease-out both; }
.pf-heart { animation: pf-heart .45s ease-out; }
.pf-bookmark { animation: pf-bookmark .35s ease-out; }
.pf-burst { animation: pf-burst .55s ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .pf-pop, .pf-fade, .pf-zoom, .pf-toast, .pf-tick-up, .pf-tick-down,
  .pf-heart, .pf-bookmark, .pf-burst { animation: none; }
}
`;

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Gambar di grid memakai w=400; di lightbox diminta versi resolusi lebih tinggi.
const hiRes = (src: string) => src.replace('w=400', 'w=1400');

/* -------------------------------------------------------------------------- */
/*                               Small components                              */
/* -------------------------------------------------------------------------- */

/** Angka yang "berputar" saat nilainya berubah (naik/turun). */
function Count({ value }: { value: number }) {
  const [previousValue, setPreviousValue] = useState(value);
  const changed = previousValue !== value;
  const direction = value > previousValue ? 'up' : 'down';

  useEffect(() => {
    const frame = requestAnimationFrame(() => setPreviousValue(value));
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span
      key={value}
      className={`inline-block tabular-nums ${
        changed ? (direction === 'up' ? 'pf-tick-up' : 'pf-tick-down') : ''
      }`}
    >
      {value}
    </span>
  );
}

/** Avatar dengan fallback inisial jika gambar gagal dimuat. */
function Avatar({
  src,
  name,
  roleColor,
}: {
  src: string;
  name: string;
  roleColor: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ring-2 ring-neutral-50 ${roleColor}`}
      >
        {name.charAt(0)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className="h-11 w-11 rounded-full object-cover ring-2 ring-neutral-50"
    />
  );
}

/** Gambar dengan skeleton + fade-in. Parent harus `relative`. */
function FadeImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && (
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-neutral-200/60"
        />
      )}
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}

/** Viewer gambar layar penuh: ← → / swipe untuk pindah, Esc / klik latar untuk menutup. */
function Lightbox({
  images,
  index,
  alt,
  labels,
  onChange,
  onClose,
}: {
  images: string[];
  index: number;
  alt: string;
  labels: { close: string; previous: string; next: string };
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const count = images.length;

  const go = useCallback(
    (delta: number) => onChange((index + delta + count) % count),
    [index, count, onChange],
  );

  // Lock scroll + kembalikan fokus ke elemen pemicu saat ditutup.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && count > 1) go(1);
      else if (e.key === 'ArrowLeft' && count > 1) go(-1);
      else if (e.key === 'Tab') {
        const nodes = dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled])');
        if (!nodes || !nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [go, onClose, count]);

  const navButton =
    'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-all hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-90';

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null || count < 2) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
      className="pf-fade fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <button
        type="button"
        data-autofocus
        aria-label={labels.close}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-all hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-90"
      >
        <X className="h-5 w-5" />
      </button>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label={labels.previous}
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            className={`${navButton} left-4`}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label={labels.next}
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            className={`${navButton} right-4`}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <img
        key={index}
        src={hiRes(images[index])}
        alt={`${alt} ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
        className="pf-zoom max-h-[85vh] max-w-full select-none rounded-2xl object-contain shadow-2xl"
        draggable={false}
      />

      {count > 1 && (
        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold tabular-nums text-white backdrop-blur">
          {index + 1} / {count}
        </span>
      )}
    </div>,
    document.body,
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Component                                  */
/* -------------------------------------------------------------------------- */

type ToastState = { key: number; text: string; icon: React.ElementType } | null;
type PostState = {
  likes: number;
  isLiked: boolean;
  comments: number;
  shares: number;
  isBookmarked: boolean;
};

export function PostFeed() {
  const { dictionary } = useLocale();
  const t = dictionary.communityPostFeed;

  // Key opsional: tambahkan ke dictionary agar label aksesibilitas ini ikut ter-lokalisasi.
  const extra = t as unknown as Partial<
    Record<'likePost' | 'commentPost' | 'sharePost' | 'close' | 'previous' | 'next', string>
  >;
  const labels = {
    like: extra.likePost ?? 'Like',
    comments: extra.commentPost ?? 'Comments',
    share: extra.sharePost ?? 'Share',
    close: extra.close ?? 'Close',
    previous: extra.previous ?? 'Previous',
    next: extra.next ?? 'Next',
  };

  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('all');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [sortOption, setSortOption] = useState<(typeof SORT_OPTIONS)[number]>('recent');
  const [sortAnim, setSortAnim] = useState(0);

  // State interaktif per post (menggunakan ID sebagai key)
  const [postsState, setPostsState] = useState(
    MOCK_POSTS.reduce((acc, post) => {
      acc[post.id] = {
        likes: post.stats.likes,
        isLiked: post.isLiked,
        comments: post.stats.comments,
        shares: post.stats.shares,
        isBookmarked: post.isBookmarked,
      };
      return acc;
    }, {} as Record<number, PostState>)
  );

  // Pemicu animasi mikro (burst like, pop bookmark) per post
  const [fx, setFx] = useState<Record<number, { like: number; bookmark: number }>>({});
  const [lightbox, setLightbox] = useState<{ postId: number; index: number } | null>(null);
  const [toast, setToast] = useState<ToastState>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const [tabIndicator, setTabIndicator] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);
  const didMountTab = useRef(false);

  const sortRef = useRef<HTMLDivElement>(null);
  const sortTriggerRef = useRef<HTMLButtonElement>(null);
  const sortItemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  /* ------------------------------- Toast -------------------------------- */

  const showToast = useCallback((text: string, icon: React.ElementType) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ key: Date.now(), text, icon });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  /* ------------------------------ Post actions --------------------------- */

  const handleLike = (id: number) => {
    const willLike = !postsState[id]?.isLiked;
    setPostsState(prev => {
      const current = prev[id];
      const isLikedNew = !current.isLiked;
      return {
        ...prev,
        [id]: {
          ...current,
          isLiked: isLikedNew,
          likes: isLikedNew ? current.likes + 1 : current.likes - 1,
        }
      };
    });
    if (willLike) {
      setFx(prev => ({
        ...prev,
        [id]: { bookmark: prev[id]?.bookmark ?? 0, like: (prev[id]?.like ?? 0) + 1 },
      }));
    }
  };

  const handleBookmark = (id: number) => {
    setPostsState(prev => {
      const current = prev[id];
      return {
        ...prev,
        [id]: {
          ...current,
          isBookmarked: !current.isBookmarked,
        }
      };
    });
    setFx(prev => ({
      ...prev,
      [id]: { like: prev[id]?.like ?? 0, bookmark: (prev[id]?.bookmark ?? 0) + 1 },
    }));
  };

  const handleShare = (id: number) => {
    setPostsState(prev => {
      const current = prev[id];
      return {
        ...prev,
        [id]: {
          ...current,
          shares: current.shares + 1,
        }
      };
    });
    // Salin tautan post ke clipboard (diam-diam diabaikan jika browser menolak)
    try {
      const url = `${window.location.origin}${window.location.pathname}#post-${id}`;
      navigator.clipboard?.writeText(url).catch(() => undefined);
    } catch {
      /* noop */
    }
    showToast(t.shareCopied, Check);
  };

  /* ------------------------------- Sorting ------------------------------- */

  // Diurutkan dari data awal (bukan state live) agar kartu tidak melompat saat di-like.
  const sortedPosts = useMemo(() => {
    const list = [...MOCK_POSTS];
    if (sortOption === 'liked') list.sort((a, b) => b.stats.likes - a.stats.likes);
    else if (sortOption === 'discussed') list.sort((a, b) => b.stats.comments - a.stats.comments);
    else list.sort((a, b) => a.hoursAgo - b.hoursAgo);
    return list;
  }, [sortOption]);

  const selectSort = (opt: (typeof SORT_OPTIONS)[number]) => {
    if (opt !== sortOption) {
      setSortOption(opt);
      setSortAnim((n) => n + 1);
    }
    setSortDropdownOpen(false);
    sortTriggerRef.current?.focus();
  };

  // Tutup dropdown: klik di luar / Escape. Fokus ke opsi terpilih saat dibuka.
  useEffect(() => {
    if (!sortDropdownOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!sortRef.current?.contains(e.target as Node)) setSortDropdownOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSortDropdownOpen(false);
        sortTriggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    sortItemRefs.current[SORT_OPTIONS.indexOf(sortOption)]?.focus();

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [sortDropdownOpen, sortOption]);

  const handleSortMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = sortItemRefs.current.filter((el): el is HTMLButtonElement => !!el);
    const current = items.findIndex((el) => el === document.activeElement);
    let next = -1;

    if (e.key === 'ArrowDown') next = (current + 1) % items.length;
    else if (e.key === 'ArrowUp') next = (current - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else return;

    e.preventDefault();
    items[next]?.focus();
  };

  /* --------------------------- Tabs (sliding pill) ------------------------ */

  const measureTab = useCallback(() => {
    const el = tabRefs.current.get(activeTab);
    if (!el) return;
    const next = {
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
    };
    setTabIndicator((prev) =>
      prev &&
      prev.left === next.left &&
      prev.top === next.top &&
      prev.width === next.width &&
      prev.height === next.height
        ? prev
        : next,
    );
  }, [activeTab]);

  useIsomorphicLayoutEffect(() => {
    measureTab();
  }, [measureTab]);

  useEffect(() => {
    const container = tabsRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measureTab);
    observer.observe(container);
    return () => observer.disconnect();
  }, [measureTab]);

  // Pada layar sempit, geser tab aktif ke tengah area scroll.
  useEffect(() => {
    if (!didMountTab.current) {
      didMountTab.current = true;
      return;
    }
    const container = tabsRef.current;
    const el = tabRefs.current.get(activeTab);
    if (!container || !el) return;
    container.scrollTo({
      left: el.offsetLeft - container.clientWidth / 2 + el.offsetWidth / 2,
      behavior: 'smooth',
    });
  }, [activeTab]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const index = TABS.indexOf(activeTab);
    let next = index;

    if (e.key === 'ArrowRight') next = (index + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TABS.length - 1;
    else return;

    e.preventDefault();
    setActiveTab(TABS[next]);
    tabRefs.current.get(TABS[next])?.focus();
  };

  /* --------------------------------- Render ------------------------------- */

  const lightboxPost = lightbox ? MOCK_POSTS.find((p) => p.id === lightbox.postId) : null;
  const ToastIcon = toast?.icon;

  return (
    <main className="lg:col-span-6 space-y-6">
      <style>{FEED_STYLES}</style>

      {/* Filters & Tabs (sticky agar filter selalu terjangkau saat scroll) */}
      <div className="sticky top-6 z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[2rem] bg-white/90 backdrop-blur-md p-2 border border-neutral-100 shadow-sm">
        <div
          ref={tabsRef}
          role="tablist"
          onKeyDown={handleTabKeyDown}
          className="relative -my-1 flex overflow-x-auto no-scrollbar gap-1 px-2 py-1"
        >
          {/* Sliding pill */}
          {tabIndicator && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-0 rounded-full bg-[#093828] shadow-md shadow-emerald-950/20 transition-[transform,width] duration-300 ease-[cubic-bezier(0.34,1.2,0.64,1)] motion-reduce:transition-none"
              style={{
                width: tabIndicator.width,
                height: tabIndicator.height,
                transform: `translate(${tabIndicator.left}px, ${tabIndicator.top}px)`,
              }}
            />
          )}

          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                ref={(el) => {
                  if (el) tabRefs.current.set(tab, el);
                  else tabRefs.current.delete(tab);
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab)}
                className={`relative z-10 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 active:scale-95 ${
                  isActive
                    ? 'text-white'
                    : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
                } ${
                  isActive && !tabIndicator
                    ? 'bg-[#093828] shadow-md shadow-emerald-950/20'
                    : ''
                }`}
              >
                {t.tabs[tab]}
              </button>
            );
          })}
        </div>

        <div ref={sortRef} className="relative pr-2 pl-2 sm:pl-0">
          <button
            ref={sortTriggerRef}
            type="button"
            aria-haspopup="menu"
            aria-expanded={sortDropdownOpen}
            onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' && !sortDropdownOpen) {
                e.preventDefault();
                setSortDropdownOpen(true);
              }
            }}
            className={`flex w-full sm:w-auto items-center justify-between gap-2 rounded-full border bg-white px-4 py-2 text-sm font-semibold text-neutral-700 transition-all hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 active:scale-95 ${
              sortDropdownOpen ? 'border-emerald-500 ring-1 ring-emerald-500' : 'border-neutral-200'
            }`}
          >
            {t.sort[sortOption]}
            <ChevronDown className={`h-4 w-4 text-neutral-400 transition-transform ${sortDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {sortDropdownOpen && (
            <div
              role="menu"
              onKeyDown={handleSortMenuKeyDown}
              className="pf-pop absolute right-2 sm:right-0 mt-2 w-44 origin-top-right rounded-2xl bg-white border border-neutral-100 shadow-xl py-2 z-30"
            >
              {SORT_OPTIONS.map((opt, i) => {
                const selected = sortOption === opt;
                return (
                  <button
                    key={opt}
                    ref={(el) => {
                      sortItemRefs.current[i] = el;
                    }}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    onClick={() => selectSort(opt)}
                    className={`flex w-full items-center justify-between text-left px-4 py-2 text-xs font-semibold hover:bg-neutral-50 focus-visible:bg-neutral-50 focus-visible:outline-none transition-colors ${selected ? 'text-emerald-700 font-bold bg-emerald-50/50' : 'text-neutral-600'}`}
                  >
                    {t.sort[opt]}
                    {selected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Feed List */}
      <div className="space-y-6">
        {sortedPosts.map((post, postIndex) => {
          const TagIcon = post.tag.icon;
          const text = t.posts[post.categoryKey as PostKey];
          const state = postsState[post.id] || { likes: post.stats.likes, isLiked: post.isLiked, comments: post.stats.comments, shares: post.stats.shares, isBookmarked: false };
          const postFx = fx[post.id] ?? { like: 0, bookmark: 0 };
          const imageCount = post.images.length;

          return (
            <article
              // key berubah saat urutan diganti → kartu memainkan animasi masuk singkat
              key={`${post.id}-${sortAnim}`}
              id={`post-${post.id}`}
              style={sortAnim > 0 ? { animationDelay: `${postIndex * 50}ms` } : undefined}
              className={`scroll-mt-28 rounded-[2rem] border border-neutral-100 bg-white p-5 sm:p-6 shadow-sm transition-shadow hover:shadow-md ${sortAnim > 0 ? 'pf-pop' : ''}`}
            >
              {/* Author Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <Avatar
                    src={post.author.avatar}
                    name={post.author.name}
                    roleColor={post.author.roleColor}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-neutral-900">{post.author.name}</h3>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${post.author.roleColor}`}>
                        {text.role}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-neutral-500 mt-0.5">
                      {t.hoursAgo.replace('{n}', String(post.hoursAgo))} <span className="mx-1">•</span> {text.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-neutral-400">
                  <button
                    type="button"
                    onClick={() => handleBookmark(post.id)}
                    aria-pressed={state.isBookmarked}
                    aria-label={t.bookmarkPost}
                    className={`p-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 active:scale-90 ${state.isBookmarked ? 'text-emerald-600 bg-emerald-50' : 'hover:bg-neutral-50 hover:text-neutral-600'}`}
                    title={t.bookmarkPost}
                  >
                    <span
                      key={postFx.bookmark}
                      className={`inline-flex ${state.isBookmarked && postFx.bookmark > 0 ? 'pf-bookmark' : ''}`}
                    >
                      <Bookmark className={`h-4 w-4 ${state.isBookmarked ? 'fill-emerald-600' : ''}`} />
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label={t.moreOptions}
                    className="p-2 hover:bg-neutral-50 hover:text-neutral-600 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 active:scale-90"
                    title={t.moreOptions}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="mt-4">
                <h2 className="text-[17px] font-bold text-neutral-900 leading-snug">
                  {text.title}
                </h2>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  {text.content}
                </p>
              </div>

              {/* Image Grid (If any) — klik untuk membuka lightbox */}
              {imageCount > 0 && (
                <div
                  className={`mt-4 grid gap-2 ${
                    imageCount >= 3
                      ? 'grid-cols-3'
                      : imageCount === 2
                        ? 'grid-cols-2'
                        : 'grid-cols-1'
                  }`}
                >
                  {post.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setLightbox({ postId: post.id, index: idx })}
                      aria-label={`${t.attachmentAlt} ${idx + 1}`}
                      className={`group/img relative cursor-zoom-in overflow-hidden rounded-xl bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
                        imageCount === 1
                          ? 'aspect-[4/3] sm:aspect-video'
                          : 'aspect-square sm:aspect-video'
                      }`}
                    >
                      <FadeImage
                        src={img}
                        alt={`${t.attachmentAlt} ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105 motion-reduce:transform-none"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover/img:bg-black/10"
                      />
                      {/* Overlay for remaining images */}
                      {idx === 2 && post.extraImages && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px] transition-colors group-hover/img:bg-black/50">
                          <span className="text-xl font-bold text-white">+{post.extraImages}</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Actions Footer */}
              <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                <div className="-ml-2.5 flex items-center gap-0.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => handleLike(post.id)}
                    aria-pressed={state.isLiked}
                    aria-label={`${labels.like} ${state.likes}`}
                    className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm font-semibold transition-colors active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 ${state.isLiked ? 'text-pink-500 hover:bg-pink-50' : 'text-neutral-500 hover:text-pink-500 hover:bg-pink-50'}`}
                  >
                    <span className="relative inline-flex">
                      <span
                        key={postFx.like}
                        className={`inline-flex ${state.isLiked && postFx.like > 0 ? 'pf-heart' : ''}`}
                      >
                        <Heart className={`h-5 w-5 transition-transform ${state.isLiked ? 'fill-pink-500 scale-110' : ''}`} />
                      </span>
                      {/* Burst partikel saat like */}
                      {state.isLiked && postFx.like > 0 && (
                        <span
                          key={`burst-${postFx.like}`}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                        >
                          {[0, 60, 120, 180, 240, 300].map((angle) => (
                            <span
                              key={angle}
                              className="pf-burst absolute left-1/2 top-1/2 -ml-[2px] -mt-[2px] h-1 w-1 rounded-full bg-pink-400"
                              style={{ ['--a' as string]: `${angle}deg` }}
                            />
                          ))}
                        </span>
                      )}
                    </span>
                    <Count value={state.likes} />
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast(t.openingComments.replace('{id}', String(post.id)), MessageCircle)}
                    aria-label={`${labels.comments} ${state.comments}`}
                    className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm font-semibold text-neutral-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <Count value={state.comments} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare(post.id)}
                    aria-label={`${labels.share} ${state.shares}`}
                    className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm font-semibold text-neutral-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
                  >
                    <Share2 className="h-5 w-5" />
                    <Count value={state.shares} />
                  </button>
                </div>

                {/* Category Tag Pill */}
                <div className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${post.tag.color}`}>
                  <TagIcon className="h-3 w-3" />
                  {text.tagLabel}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightbox && lightboxPost && lightboxPost.images.length > 0 && (
        <Lightbox
          images={lightboxPost.images}
          index={lightbox.index}
          alt={t.attachmentAlt}
          labels={{ close: labels.close, previous: labels.previous, next: labels.next }}
          onChange={(index) => setLightbox({ postId: lightbox.postId, index })}
          onClose={() => setLightbox(null)}
        />
      )}

      {/* Toast (menggantikan alert() dengan teks yang sama) */}
      {mounted &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4"
          >
            {toast && ToastIcon && (
              <div
                key={toast.key}
                className="pf-toast flex max-w-sm items-center gap-2.5 rounded-full bg-[#093828] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/20"
              >
                <ToastIcon className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                <span>{toast.text}</span>
              </div>
            )}
          </div>,
          document.body,
        )}

    </main>
  );
}
