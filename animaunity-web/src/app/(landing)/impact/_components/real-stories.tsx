'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React from 'react';
import { ArrowLeft, ArrowRight, PawPrint } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

/**
 * RealStories — redesign interaktif.
 * - Konten, key i18n (badge, titleLine1, titleHighlight, description, cta, prev/next, stories[].quote/role),
 *   design token, dan komposisi 3/12 + 9/12 tidak berubah.
 * - Tanpa dependency baru: hanya React + lucide-react.
 * - Carousel nyata: scroll-snap (swipe, trackpad, keyboard), tombol prev/next, dan indikator posisi.
 * - Satu entrance berurutan saat section masuk viewport; selebihnya interaksi hanya respons aksi pengguna.
 * - Menghormati prefers-reduced-motion.
 */

// Quote dan role ada di real-stories.dictionary.ts (urutan sama dengan array ini).
const stories = [
  {
    image:
      'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=600&q=80',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    name: 'Sarah L.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=600&q=80',
    avatar:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=150&q=80',
    name: 'Dr. Andi Pratama',
  },
  {
    image:
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=600&q=80',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    name: 'Rina S.',
  },
];

/* ------------------------------------------------------------------ */
/* UTIL                                                                */
/* ------------------------------------------------------------------ */

const rise = (on: boolean) => (on ? 'stories-rise' : 'opacity-0');
const stagger = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

const STORIES_CSS = `
@keyframes stories-rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
.stories-rise{animation:stories-rise .8s cubic-bezier(.22,1,.36,1) var(--d,0ms) backwards}
@media (prefers-reduced-motion:reduce){
  .stories-rise{animation:none!important}
  .stories-sweep{transition:none!important}
}
`;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useInView<T extends Element>(threshold = 0.15) {
  const ref = React.useRef<T | null>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
      const frame = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

/** Status muat gambar: fade-in saat siap, dan fallback bila URL gagal dimuat. */
function useImageStatus() {
  const [status, setStatus] = React.useState<'loading' | 'loaded' | 'error'>('loading');
  const ref = React.useCallback((img: HTMLImageElement | null) => {
    // Gambar yang sudah ter-cache bisa selesai sebelum hydration, sehingga onLoad tidak terpanggil.
    if (img && img.complete && img.naturalWidth > 0) setStatus('loaded');
  }, []);
  return {
    status,
    ref,
    onLoad: () => setStatus('loaded'),
    onError: () => setStatus('error'),
  };
}

function StoryImage({ src, alt }: { src: string; alt: string }) {
  const { status, ref: imageRef, onLoad, onError } = useImageStatus();
  return (
    <div className="relative h-24 sm:h-28 w-full overflow-hidden rounded-[18px] bg-slate-100">
      {status === 'error' ? (
        <div className="grid h-full w-full place-items-center text-emerald-300">
          <PawPrint className="h-8 w-8" />
        </div>
      ) : (
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          onLoad={onLoad}
          onError={onError}
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

function StoryAvatar({ src, name }: { src: string; name: string }) {
  const { status, ref: imageRef, onLoad, onError } = useImageStatus();
  const initial = name.replace(/^Dr\.?\s*/i, '').charAt(0).toUpperCase();

  if (status === 'error') {
    return (
      <span
        aria-hidden="true"
        className="grid h-7 w-7 place-items-center rounded-full border border-emerald-200/80 bg-emerald-100 text-[10px] font-bold text-emerald-700 shadow-2xs"
      >
        {initial}
      </span>
    );
  }

  return (
    <img
      ref={imageRef}
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      draggable={false}
      onLoad={onLoad}
      onError={onError}
      className={`h-7 w-7 rounded-full object-cover border border-emerald-200/80 shadow-2xs transition-opacity duration-500 ${
        status === 'loaded' ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}

/* ------------------------------------------------------------------ */
/* KOMPONEN UTAMA                                                      */
/* ------------------------------------------------------------------ */

const NAV_BTN_DESKTOP =
  'group/nav hidden lg:grid shrink-0 h-10 w-10 place-items-center rounded-full border border-slate-200/90 bg-white/90 text-slate-600 shadow-2xs backdrop-blur-xs outline-none transition-all hover:bg-white hover:text-emerald-700 hover:shadow-xs focus-visible:ring-2 focus-visible:ring-emerald-400 active:scale-95 disabled:pointer-events-none disabled:opacity-40';

const NAV_BTN_MOBILE =
  'group/nav grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-2xs outline-none transition-all focus-visible:ring-2 focus-visible:ring-emerald-400 active:scale-95 disabled:pointer-events-none disabled:opacity-40';

export function RealStories() {
  const { dictionary } = useLocale();
  const t = dictionary.impactStories;

  const [rootRef, inView] = useInView<HTMLDivElement>();
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [nav, setNav] = React.useState({ canPrev: false, canNext: false, overflowing: false, active: 0 });

  // Hitung posisi carousel dari scroll native — satu sumber kebenaran untuk tombol, dots, dan keyboard.
  const measure = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const overflowing = max > 2;
    const canPrev = el.scrollLeft > 2;
    const canNext = el.scrollLeft < max - 2;

    let active = 0;
    if (overflowing && !canNext) {
      active = el.children.length - 1;
    } else {
      let best = Infinity;
      Array.from(el.children).forEach((child, i) => {
        const d = Math.abs((child as HTMLElement).offsetLeft - el.scrollLeft);
        if (d < best) {
          best = d;
          active = i;
        }
      });
    }

    setNav((prev) =>
      prev.canPrev === canPrev &&
      prev.canNext === canNext &&
      prev.overflowing === overflowing &&
      prev.active === active
        ? prev
        : { canPrev, canNext, overflowing, active },
    );
  }, []);

  React.useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener('scroll', onScroll, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('scroll', onScroll);
      ro?.disconnect();
    };
  }, [measure]);

  const behavior = (): ScrollBehavior => (prefersReducedMotion() ? 'auto' : 'smooth');

  // Geser satu kartu (jarak antar kartu = lebar kartu + gap).
  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el || !el.children[0]) return;
    const a = el.children[0] as HTMLElement;
    const b = el.children[1] as HTMLElement | undefined;
    const distance = b ? b.offsetLeft - a.offsetLeft : a.offsetWidth;
    el.scrollBy({ left: dir * distance, behavior: behavior() });
  };

  const goTo = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const i = Math.min(el.children.length - 1, Math.max(0, index));
    const child = el.children[i] as HTMLElement;
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    el.scrollTo({ left: child.offsetLeft - pad, behavior: behavior() });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(stories.length - 1);
    }
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#eaf8f5] via-[#f2faf7] to-[#e6f7f3] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <style>{STORIES_CSS}</style>

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 h-96 w-96 -translate-y-1/2 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-sky-200/20 blur-3xl" />
      </div>

      <div ref={rootRef} className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* ===== 1. KIRI: INTRO & CTA (3/12) ===== */}
          <div className="relative lg:col-span-3 flex flex-col items-start">
            <div
              className={`mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-xs shadow-2xs ${rise(inView)}`}
              style={{ ...stagger(0), color: 'var(--color-brand-dark, #064E3B)' }}
            >
              <PawPrint className="h-3.5 w-3.5 text-emerald-600 fill-emerald-600" />
              <span>{t.badge}</span>
            </div>

            <h2
              className={`font-handwriting text-3xl sm:text-4xl lg:text-[40px] font-black leading-[1.1] tracking-tight ${rise(inView)}`}
              style={{ ...stagger(90), color: 'var(--color-brand-dark, #064E3B)' }}
            >
              {t.titleLine1}
              <br />
              <span className="relative inline-block mt-1">
                {t.titleHighlight}
                <span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full opacity-80 -rotate-1 pointer-events-none">
                  <span
                    className="stories-sweep block h-full w-full origin-left rounded-full"
                    style={{
                      backgroundColor: 'var(--color-brand-mint, #34D399)',
                      transform: inView ? 'scaleX(1)' : 'scaleX(0)',
                      transition: 'transform 900ms cubic-bezier(.22,1,.36,1) 550ms',
                    }}
                  />
                </span>
              </span>
              <span className="ml-1 text-rose-400 font-normal text-2xl sm:text-3xl">♡</span>
            </h2>

            <p
              className={`mt-3.5 text-xs sm:text-sm leading-relaxed font-medium ${rise(inView)}`}
              style={{ ...stagger(180), color: 'var(--color-neutral-600, #64748B)' }}
            >
              {t.description}
            </p>

            <div className={`mt-5 ${rise(inView)}`} style={stagger(270)}>
              <button
                type="button"
                className="group/cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold text-white shadow-xs outline-none transition-all duration-300 hover:shadow-md hover:scale-105 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 active:scale-95"
                style={{
                  backgroundImage: 'linear-gradient(to bottom, var(--color-brand-dark, #064E3B), #052317)',
                }}
              >
                <span>{t.cta}</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-300 group-hover/cta:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* ===== 2. KANAN: CAROUSEL WITH NAV ARROWS (9/12) ===== */}
          <div className="relative lg:col-span-9 flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-label={t.prev}
              disabled={!nav.canPrev}
              onClick={() => step(-1)}
              className={NAV_BTN_DESKTOP}
            >
              <ArrowLeft className="h-4 w-4 stroke-[2.5] transition-transform duration-300 group-hover/nav:-translate-x-0.5" />
            </button>

            <div
              ref={trackRef}
              role="region"
              aria-roledescription="carousel"
              aria-label={`${t.titleLine1} ${t.titleHighlight}`}
              tabIndex={nav.overflowing ? 0 : undefined}
              onKeyDown={onKeyDown}
              className="relative -mx-2 -mb-10 -mt-3 flex min-w-0 flex-1 snap-x snap-mandatory gap-4 sm:gap-5 overflow-x-auto overscroll-x-contain scroll-px-2 px-2 pb-10 pt-3 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:ring-2 focus-visible:ring-emerald-300/70 focus-visible:rounded-[28px]"
            >
              {stories.map((story, index) => {
                const copy = t.stories[index];
                const isActive = nav.active === index;
                return (
                  <article
                    key={story.name}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} / ${stories.length}`}
                    style={stagger(300 + index * 120)}
                    className={`group flex shrink-0 snap-start basis-[88%] sm:basis-[calc((100%-1.25rem)/2)] md:basis-[calc((100%-2.5rem)/3)] flex-col justify-between overflow-hidden rounded-[24px] border border-white/90 bg-white/95 p-3.5 sm:p-4 shadow-[0_10px_30px_rgba(6,78,59,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200/70 hover:shadow-md ${rise(
                      inView,
                    )} ${nav.overflowing && !isActive ? 'max-sm:opacity-60' : ''}`}
                  >
                    <div>
                      <StoryImage src={story.image} alt={story.name} />

                      <p
                        className="mt-3.5 px-0.5 text-xs leading-relaxed font-medium min-h-[60px]"
                        style={{ color: 'var(--color-neutral-700, #334155)' }}
                      >
                        &ldquo;{copy.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-3 flex items-center gap-2.5 px-0.5 pt-2 border-t border-slate-100/80">
                      <StoryAvatar src={story.avatar} name={story.name} />
                      <div>
                        <div
                          className="text-[11px] font-bold leading-tight"
                          style={{ color: 'var(--color-brand-dark, #064E3B)' }}
                        >
                          — {story.name}
                        </div>
                        <div className="text-[10px] font-semibold text-slate-400">{copy.role}</div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <button
              type="button"
              aria-label={t.next}
              disabled={!nav.canNext}
              onClick={() => step(1)}
              className={NAV_BTN_DESKTOP}
            >
              <ArrowRight className="h-4 w-4 stroke-[2.5] transition-transform duration-300 group-hover/nav:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Controls */}
        <div className="flex lg:hidden items-center justify-center gap-3 w-full mt-6">
          <button
            type="button"
            aria-label={t.prev}
            disabled={!nav.canPrev}
            onClick={() => step(-1)}
            className={NAV_BTN_MOBILE}
          >
            <ArrowLeft className="h-4 w-4 stroke-[2.5] transition-transform duration-300 group-hover/nav:-translate-x-0.5" />
          </button>

          {nav.overflowing && (
            <div className="flex items-center gap-1.5">
              {stories.map((story, i) => (
                <button
                  key={story.name}
                  type="button"
                  aria-label={`${i + 1} / ${stories.length}`}
                  aria-current={nav.active === i ? 'true' : undefined}
                  onClick={() => goTo(i)}
                  className={`relative h-1.5 rounded-full outline-none transition-all duration-300 before:absolute before:-inset-2 focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    nav.active === i ? 'w-5 bg-emerald-600' : 'w-1.5 bg-slate-300 hover:bg-emerald-300'
                  }`}
                />
              ))}
            </div>
          )}

          <button
            type="button"
            aria-label={t.next}
            disabled={!nav.canNext}
            onClick={() => step(1)}
            className={NAV_BTN_MOBILE}
          >
            <ArrowRight className="h-4 w-4 stroke-[2.5] transition-transform duration-300 group-hover/nav:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default RealStories;
