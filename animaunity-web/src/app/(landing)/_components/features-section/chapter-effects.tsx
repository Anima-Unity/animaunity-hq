'use client';

import React, { useEffect, useRef, useState } from 'react';

/** Helper agar CSS custom property (--x) lolos type-check pada prop style. */
export const vars = (v: Record<string, string | number>) => v as unknown as React.CSSProperties;

/** Mengembalikan [ref, inView]. Sekali terlihat → tetap true (reveal sekali saja). */
export function useInView<T extends HTMLElement = HTMLElement>(threshold = 0.12) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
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

/** Animasi hitung "120K+" → 0..120 + "K+" (mendukung desimal, mis. "1.2K+"). */
export function useCountUp(raw: string, active: boolean, duration = 1400) {
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : NaN;
  const suffix = match ? match[2] : '';
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!active || Number.isNaN(target)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setN(target));
      return () => cancelAnimationFrame(frame);
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setN(target * (1 - Math.pow(1 - p, 3))); // easeOutCubic
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  if (Number.isNaN(target)) return raw;
  return `${(active ? n : 0).toFixed(decimals)}${suffix}`;
}

/** Spotlight mengikuti kursor + tilt 3D halus (hanya untuk mouse, bukan touch). */
export function handleSpotlight(e: React.PointerEvent<HTMLElement>, tilt = 6) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  el.style.setProperty('--mx', `${x}px`);
  el.style.setProperty('--my', `${y}px`);
  el.style.setProperty('--rx', `${((0.5 - y / r.height) * tilt).toFixed(2)}deg`);
  el.style.setProperty('--ry', `${((x / r.width - 0.5) * tilt).toFixed(2)}deg`);
}

export function resetSpotlight(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--rx', '0deg');
  e.currentTarget.style.setProperty('--ry', '0deg');
}

const CSS = `
/* ---------- Reveal berurutan (dipicu data-in pada section) ---------- */
.ch-reveal{opacity:0;transform:translateY(22px) scale(.98);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1);transition-delay:var(--d,0ms)}
[data-in='true'] .ch-reveal{opacity:1;transform:none}

/* ---------- Doodle underline "tergambar" ---------- */
.ch-draw{stroke-dasharray:1 1;stroke-dashoffset:1;transition:stroke-dashoffset 1s cubic-bezier(.22,1,.36,1) .55s}
[data-in='true'] .ch-draw{stroke-dashoffset:0}

/* ---------- Tilt 3D + spotlight ---------- */
.ch-tilt{transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .2s ease-out,translate .3s ease,scale .2s ease,box-shadow .3s ease,border-color .3s ease,background-color .3s ease;will-change:transform}
.ch-spot{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(240px circle at var(--mx,50%) var(--my,50%),var(--spot,rgba(20,160,104,.16)),transparent 65%)}
.ch-tilt:hover .ch-spot,.ch-tilt:focus-visible .ch-spot{opacity:1}

/* ---------- Tombol: sapuan kilau ---------- */
.ch-shine{position:absolute;top:0;bottom:0;left:-60%;width:45%;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg)}
a:hover>.ch-shine,button:hover>.ch-shine{animation:ch-shine .9s ease}
@keyframes ch-shine{to{left:135%}}

/* ---------- Micro-interaction ---------- */
@keyframes ch-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes ch-beat{0%,100%{transform:scale(1)}14%{transform:scale(1.25)}28%{transform:scale(1)}42%{transform:scale(1.18)}70%{transform:scale(1)}}
@keyframes ch-nudge{0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}}
@keyframes ch-pop{0%{transform:scale(1)}40%{transform:scale(1.28) rotate(-8deg)}100%{transform:scale(1)}}
@keyframes ch-fade-up{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes ch-hop{0%,100%{transform:translateY(0) scale(1)}30%{transform:translateY(-16px) scale(1.05,.97)}55%{transform:translateY(0) scale(.97,1.04)}}
@keyframes ch-hop-b{0%,100%{transform:translateY(0) scale(1)}30%{transform:translateY(-16px) scale(1.05,.97)}55%{transform:translateY(0) scale(.97,1.04)}}
@keyframes ch-heart{0%{opacity:0;transform:translate(-50%,0) scale(.4)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--x,0px)),-150px) scale(var(--s,1))}}
@keyframes ch-ground{0%,100%{transform:scaleX(1);opacity:.9}50%{transform:scaleX(.8);opacity:.6}}

.ch-float{animation:ch-float 6s ease-in-out infinite}
.ch-beat{display:inline-block;animation:ch-beat 2.4s ease-in-out infinite}
.ch-nudge{display:inline-block;animation:ch-nudge 1.8s ease-in-out infinite}
.ch-ground{animation:ch-ground 6s ease-in-out infinite}
.ch-hop-a{animation:ch-hop .55s ease}
.ch-hop-b{animation:ch-hop-b .55s ease}
.ch-fade-up{animation:ch-fade-up .35s ease both}
.ch-heart{position:absolute;pointer-events:none;animation:ch-heart 1.4s ease-out both}
[data-active='true'] .ch-ico{animation:ch-pop .5s ease}

/* ---------- Hormati prefers-reduced-motion ---------- */
@media (prefers-reduced-motion:reduce){
  .ch-reveal{opacity:1!important;transform:none!important;transition:none!important}
  .ch-draw{stroke-dashoffset:0!important;transition:none!important}
  .ch-tilt{transform:none!important}
  .ch-float,.ch-beat,.ch-nudge,.ch-ground,.ch-hop-a,.ch-hop-b,.ch-fade-up,[data-active='true'] .ch-ico{animation:none!important}
  .ch-heart{animation:none!important;opacity:0}
}
`;

export function ChapterStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
