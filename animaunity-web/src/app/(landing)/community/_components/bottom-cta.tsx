'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

/**
 * Satu momen terorkestrasi: saat section masuk viewport, kartu kiri → mascot → kartu kanan
 * → teks melayang muncul berurutan (hanya sekali). Setelah itu motion hanya merespons aksi
 * pengguna: parallax mascot mengikuti pointer, hover pada CTA, dan hati yang berdenyut.
 * Semua dimatikan untuk prefers-reduced-motion. Prefix `bc-` agar tidak bentrok.
 *
 * Sebelum JS aktif (SSR / tanpa JS) konten tetap terlihat penuh: state tersembunyi
 * hanya diterapkan setelah hydration lewat atribut data-reveal.
 */
const CTA_STYLES = `
@keyframes bc-rise {
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: none; }
}
@keyframes bc-mascot {
  from { opacity: 0; transform: translateY(40px) scale(.94); }
  to { opacity: 1; transform: none; }
}
@keyframes bc-pop {
  0% { opacity: 0; transform: scale(.5); }
  70% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: none; }
}
@keyframes bc-shine {
  from { transform: translateX(-140%) skewX(-20deg); }
  to { transform: translateX(480%) skewX(-20deg); }
}
[data-reveal="hidden"] .bc-item { opacity: 0; }
[data-reveal="shown"] .bc-rise { animation: bc-rise .7s cubic-bezier(.2, .8, .2, 1) both; animation-delay: var(--d, 0ms); }
[data-reveal="shown"] .bc-mascot { animation: bc-mascot .9s cubic-bezier(.2, .8, .2, 1) both; animation-delay: var(--d, 0ms); }
[data-reveal="shown"] .bc-pop { animation: bc-pop .5s cubic-bezier(.34, 1.56, .64, 1) both; animation-delay: var(--d, 0ms); }
.bc-parallax {
  transform: translate3d(calc(var(--px, 0) * 14px), calc(var(--py, 0) * 8px), 0);
  transition: transform .4s ease-out;
  will-change: transform;
}
.bc-shine { transform: translateX(-140%) skewX(-20deg); }
.bc-cta:hover .bc-shine { animation: bc-shine .9s ease; }
@media (prefers-reduced-motion: reduce) {
  [data-reveal] .bc-item { opacity: 1 !important; animation: none !important; }
  .bc-parallax { transform: none; transition: none; }
  .bc-cta:hover .bc-shine { animation: none; }
}
`;

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/** Avatar dengan fallback inisial jika gambar gagal dimuat. */
function Avatar({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-sm font-bold text-emerald-700 ring-2 ring-white shadow-sm">
        {name.charAt(0)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-10 w-10 rounded-full bg-neutral-200 object-cover ring-2 ring-white shadow-sm"
    />
  );
}

export function BottomCTA() {
  const { dictionary } = useLocale();
  const t = dictionary.communityBottomCta;

  const mascotBackUrl = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/a783081e-02a6-4506-b186-207ab1f69bf9.png";
  const avatarDewi = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop";

  const sectionRef = useRef<HTMLElement>(null);
  const [reveal, setReveal] = useState<'idle' | 'hidden' | 'shown'>('idle');

  // Reveal sekali saat section mendekati viewport.
  useIsomorphicLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      setReveal('shown');
      return;
    }

    setReveal('hidden');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReveal('shown');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -20% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Parallax mascot mengikuti pointer di seluruh section (diabaikan di layar sentuh).
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--px', ((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    el.style.setProperty('--py', ((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  return (
    <section
      ref={sectionRef}
      data-reveal={reveal}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#e1f3fe] to-[#cbeafc] pt-24 pb-16 lg:pt-32 lg:pb-24"
    >
      <style>{CTA_STYLES}</style>
      
      {/* Top Wave Separator */}
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 z-10 w-full overflow-hidden leading-none rotate-180">
        <svg className="relative block h-10 w-full text-white sm:h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Decorative Background Elements */}
      <div className="pointer-events-none absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />

      <div className="container relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-3 lg:gap-6">
          
          {/* ============ LEFT: TESTIMONIAL CARD ============ */}
          <div className="bc-item bc-rise rounded-[2rem] bg-white/95 p-8 shadow-xl shadow-emerald-900/5 backdrop-blur-sm border border-white/40 transition-shadow duration-300 hover:shadow-2xl hover:shadow-emerald-900/10 lg:mb-8">
            <span aria-hidden="true" className="block font-serif text-5xl font-black leading-none text-[#093828] opacity-80">
              “
            </span>
            <p className="mt-2 text-[15px] font-medium leading-relaxed text-neutral-600">
              {t.quote}
            </p>
            <div className="mt-8 flex items-center gap-3">
              <Avatar src={avatarDewi} name="Dewi Lestari" />
              <div>
                <h4 className="text-sm font-bold text-[#093828]">Dewi Lestari</h4>
                <p className="text-[11px] font-semibold text-neutral-400">{t.testimonialRole}</p>
              </div>
            </div>
          </div>

          {/* ============ CENTER: MASCOT & FLOATING TEXT ============ */}
          <div className="group/mascot relative flex h-full min-h-[280px] flex-col items-center justify-end">
            
            {/* Inner Wrapper: Mengunci posisi teks agar selalu relatif terhadap ukuran maskot */}
            <div className="relative flex w-full max-w-[320px] flex-col items-center justify-end">
              
              {/* Floating Text (muncul terakhir dengan efek pegas) */}
              <div
                className="bc-item bc-pop absolute -top-12 right-2 sm:-top-8 sm:-right-2 lg:-top-16 lg:right-2 z-30"
                style={{ ['--d' as string]: '520ms' }}
              >
                <div className="-rotate-6 select-none text-center font-handwriting">
                  <span className="block whitespace-pre-line text-xl font-bold leading-[1.1] text-[#0f2e21] sm:text-2xl">{t.floatingText}</span>
                  <span className="absolute -right-6 top-5 rotate-12 text-2xl text-pink-500 transition-transform duration-300 group-hover/mascot:scale-125 motion-reduce:transform-none sm:-right-8 sm:top-6 sm:text-3xl">
                    ♡
                  </span>
                </div>
              </div>

              {/* Mascot Image: reveal (naik) → parallax pointer → hover */}
              <div
                className="bc-item bc-mascot relative z-20 w-full"
                style={{ ['--d' as string]: '160ms' }}
              >
                <span className="bc-parallax block">
                  <img 
                    src={mascotBackUrl} 
                    alt={t.mascotAlt} 
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="relative z-20 w-full select-none object-contain drop-shadow-2xl transition-transform duration-500 hover:-translate-y-1 hover:scale-105 motion-reduce:transform-none"
                  />
                </span>
              </div>
            </div>
            
          </div>


          {/* ============ RIGHT: CTA CARD ============ */}
          <div
            className="bc-item bc-rise rounded-[2rem] bg-white/95 p-8 shadow-xl shadow-emerald-900/5 backdrop-blur-sm border border-white/40 transition-shadow duration-300 hover:shadow-2xl hover:shadow-emerald-900/10 lg:mb-8"
            style={{ ['--d' as string]: '320ms' }}
          >
            <h3 className="whitespace-pre-line font-handwriting text-4xl font-black leading-[1.1] text-[#0f2e21]">{t.ctaTitle}</h3>
            <p className="mt-3 text-sm font-medium leading-relaxed text-neutral-500">
              {t.ctaDescription}
            </p>
            <div className="mt-8">
              <Link
                href="#join"
                className="bc-cta group/cta relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#093828] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#06291d] hover:shadow-xl hover:shadow-emerald-950/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:translate-y-0 active:scale-95 motion-reduce:transform-none"
              >
                <span
                  aria-hidden="true"
                  className="bc-shine pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-white/20"
                />
                <span className="relative">{t.ctaButton}</span>
                <ArrowRight className="relative h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1 motion-reduce:transform-none" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
