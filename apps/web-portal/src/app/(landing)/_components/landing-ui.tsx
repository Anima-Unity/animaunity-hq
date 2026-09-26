'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Clock } from 'lucide-react';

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

/* Aksen pilar mengikuti token brand */
export const THEME: Record<NodeId, Theme> = {
  identity: {
    text: 'text-primary',
    dot: 'bg-primary',
    soft: 'bg-primary/10',
    border: 'border-primary',
    hoverBorder: 'hover:border-primary',
    glow: 'shadow-xs',
    wash: 'bg-primary/10',
    line: 'text-primary',
  },
  relationships: {
    text: 'text-amber-700',
    dot: 'bg-amber-500',
    soft: 'bg-amber-500/10',
    border: 'border-amber-500',
    hoverBorder: 'hover:border-amber-500',
    glow: 'shadow-xs',
    wash: 'bg-amber-500/10',
    line: 'text-amber-500',
  },
  integration: {
    text: 'text-sky-700',
    dot: 'bg-sky-500',
    soft: 'bg-sky-500/10',
    border: 'border-sky-500',
    hoverBorder: 'hover:border-sky-500',
    glow: 'shadow-xs',
    wash: 'bg-sky-500/10',
    line: 'text-sky-500',
  },
  community: {
    text: 'text-neutral-900',
    dot: 'bg-neutral-900',
    soft: 'bg-neutral-100',
    border: 'border-neutral-300',
    hoverBorder: 'hover:border-neutral-400',
    glow: 'shadow-xs',
    wash: 'bg-neutral-100',
    line: 'text-neutral-900',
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

/* Badge kecil untuk fitur yang rute-nya belum dibangun di web-portal. */
export function ComingSoonTag({ isId }: { isId: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/60 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">
      <Clock className="h-3 w-3" />
      {isId ? 'Segera hadir' : 'Coming soon'}
    </span>
  );
}

/**
 * CTA yang otomatis jadi link aktif jika `available`, atau non-klik (span disabled)
 * jika rute belum ada — supaya tidak ada link mati di landing.
 */
export function CtaAction({
  href,
  available,
  children,
  className = '',
  isId,
}: {
  href: string;
  available: boolean;
  children: React.ReactNode;
  className?: string;
  isId: boolean;
}) {
  if (available) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <span
      aria-disabled="true"
      role="link"
      title={isId ? 'Segera hadir' : 'Coming soon'}
      className={`${className} cursor-not-allowed opacity-60 saturate-50`}
    >
      {children}
    </span>
  );
}
