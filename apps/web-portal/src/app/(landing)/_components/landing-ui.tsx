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
  line: string;
}

/* Aksen pilar mengikuti token brand mobile: emerald, sand, blue, ink netral. */
export const THEME: Record<NodeId, Theme> = {
  identity: {
    text: 'text-primary-ink',
    dot: 'bg-primary',
    soft: 'bg-primary-soft',
    border: 'border-primary',
    hoverBorder: 'hover:border-primary',
    glow: 'shadow-flat',
    wash: 'bg-primary-soft',
    line: 'text-primary',
  },
  relationships: {
    text: 'text-sand-ink',
    dot: 'bg-sand',
    soft: 'bg-sand-soft',
    border: 'border-sand',
    hoverBorder: 'hover:border-sand',
    glow: 'shadow-flat',
    wash: 'bg-sand-soft',
    line: 'text-sand',
  },
  integration: {
    text: 'text-info-ink',
    dot: 'bg-info',
    soft: 'bg-info-soft',
    border: 'border-info',
    hoverBorder: 'hover:border-info',
    glow: 'shadow-flat',
    wash: 'bg-info-soft',
    line: 'text-info',
  },
  community: {
    text: 'text-foreground',
    dot: 'bg-foreground',
    soft: 'bg-muted',
    border: 'border-foreground/40',
    hoverBorder: 'hover:border-foreground/40',
    glow: 'shadow-flat',
    wash: 'bg-muted',
    line: 'text-foreground',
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
