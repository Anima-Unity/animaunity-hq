'use client';

import React, { useEffect, useRef, useState } from 'react';

export type NodeId = 'identity' | 'relationships' | 'integration' | 'community';

export interface Theme {
  text: string;
  dot: string;
  soft: string;
  border: string;
  hoverBorder: string;
  glow: string;
  wash: string;
}

/* Aksen pilar, sama dengan hero. Ganti di sini kalau token brand sudah ada. */
export const THEME: Record<NodeId, Theme> = {
  identity: {
    text: 'text-amber-500',
    dot: 'bg-amber-500',
    soft: 'bg-amber-500/10',
    border: 'border-amber-500/60',
    hoverBorder: 'hover:border-amber-500/50',
    glow: 'shadow-amber-500/20',
    wash: 'bg-amber-400/10',
  },
  relationships: {
    text: 'text-rose-500',
    dot: 'bg-rose-500',
    soft: 'bg-rose-500/10',
    border: 'border-rose-500/60',
    hoverBorder: 'hover:border-rose-500/50',
    glow: 'shadow-rose-500/20',
    wash: 'bg-rose-400/10',
  },
  integration: {
    text: 'text-sky-500',
    dot: 'bg-sky-500',
    soft: 'bg-sky-500/10',
    border: 'border-sky-500/60',
    hoverBorder: 'hover:border-sky-500/50',
    glow: 'shadow-sky-500/20',
    wash: 'bg-sky-400/10',
  },
  community: {
    text: 'text-violet-500',
    dot: 'bg-violet-500',
    soft: 'bg-violet-500/10',
    border: 'border-violet-500/60',
    hoverBorder: 'hover:border-violet-500/50',
    glow: 'shadow-violet-500/20',
    wash: 'bg-violet-400/10',
  },
};

/* Scroll reveal: muncul sekali saat masuk viewport. Murni visual. */
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        shown
          ? 'translate-y-0 opacity-100'
          : 'translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* Hitung naik ke nilai akhir saat terlihat. Nilai akhir selalu sama dengan aslinya. */
export function CountUp({
  value,
  format,
  duration = 1400,
}: {
  value: number;
  format: (n: number) => string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    setCurrent(0);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setCurrent(value * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
          else setCurrent(value);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return <span ref={ref}>{format(Math.round(current))}</span>;
}
