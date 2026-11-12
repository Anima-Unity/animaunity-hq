'use client';

import React from 'react';
import { Building2, Megaphone, PawPrint, UsersRound, TrendingUp } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

/**
 * ImpactMetrics — redesign interaktif.
 * - Konten, key i18n (t.items, t.growthTemplate, doodle), design token, dan struktur grid tidak berubah.
 * - Tanpa dependency baru: hanya React + lucide-react.
 * - Satu entrance berurutan saat kartu masuk viewport; selebihnya interaksi hanya
 *   sebagai respons hover (metrik yang disorot, metrik lain meredup).
 * - Menghormati prefers-reduced-motion.
 */

// Teks (label, deskripsi, template growth) ada di impact-metrics.dictionary.ts.
// Urutan harus sama dengan dictionary.items.
const metrics = [
  {
    icon: PawPrint,
    value: '120K+',
    growth: '32%',
    iconClass: 'bg-emerald-100/80 text-emerald-600',
    growthClass: 'text-emerald-600',
    washClass: 'bg-emerald-50/70',
    barClass: 'bg-emerald-400',
  },
  {
    icon: UsersRound,
    value: '45K+',
    growth: '28%',
    iconClass: 'bg-pink-100/80 text-pink-500',
    growthClass: 'text-emerald-600',
    washClass: 'bg-pink-50/70',
    barClass: 'bg-pink-400',
  },
  {
    icon: Building2,
    value: '1,2K+',
    growth: '41%',
    iconClass: 'bg-sky-100/80 text-sky-600',
    growthClass: 'text-emerald-600',
    washClass: 'bg-sky-50/70',
    barClass: 'bg-sky-400',
  },
  {
    icon: Megaphone,
    value: '850+',
    growth: '56%',
    iconClass: 'bg-orange-100/80 text-orange-500',
    growthClass: 'text-emerald-600',
    washClass: 'bg-orange-50/70',
    barClass: 'bg-orange-400',
  },
];

/* ------------------------------------------------------------------ */
/* UTIL                                                                */
/* ------------------------------------------------------------------ */

const rise = (on: boolean) => (on ? 'metrics-rise' : 'opacity-0');
const stagger = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

const METRICS_CSS = `
@keyframes metrics-rise{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.metrics-rise{animation:metrics-rise .8s cubic-bezier(.22,1,.36,1) var(--d,0ms) backwards}
@media (prefers-reduced-motion:reduce){
  .metrics-rise{animation:none!important}
}
`;

/**
 * Memecah nilai berformat "120K+", "1,2K+", "850+" menjadi angka, jumlah desimal,
 * pemisah desimal asli (koma/titik), dan sufiks — agar count-up mempertahankan format aslinya.
 * Catatan: untuk nilai seperti "1,2K+" koma dibaca sebagai desimal.
 */
function parseMetric(raw: string) {
  const m = raw.match(/^(\d+)(?:([.,])(\d+))?(.*)$/);
  if (!m) return null;
  const [, int, sep = ',', frac = '', suffix = ''] = m;
  return { value: parseFloat(`${int}.${frac || '0'}`), decimals: frac.length, sep, suffix };
}

function useInView<T extends Element>(threshold = 0.2) {
  const ref = React.useRef<T | null>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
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
      { threshold, rootMargin: '0px 0px -4% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

function AnimatedMetric({
  raw,
  active,
  wait = 0,
  duration = 1500,
  className,
}: {
  raw: string;
  active: boolean;
  wait?: number;
  duration?: number;
  className?: string;
}) {
  const parsed = React.useMemo(() => parseMetric(raw), [raw]);
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!parsed || !active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setDisplay(parsed.value));
      return () => cancelAnimationFrame(frame);
    }
    let raf = 0;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        setDisplay(parsed.value * (1 - Math.pow(1 - p, 4))); // easeOutQuart
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, wait);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [parsed, active, wait, duration]);

  if (!parsed) return <span className={className}>{raw}</span>;

  const shown = display.toFixed(parsed.decimals).replace('.', parsed.sep);

  return (
    <span className={className}>
      <span className="sr-only">{raw}</span>
      <span aria-hidden="true" className="tabular-nums">
        {shown}
        {parsed.suffix}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* KOMPONEN UTAMA                                                      */
/* ------------------------------------------------------------------ */

export function ImpactMetrics() {
  const { dictionary } = useLocale();
  const t = dictionary.impactMetrics;
  const [cardRef, inView] = useInView<HTMLDivElement>();
  const [hovered, setHovered] = React.useState<number | null>(null);

  // Template growth dipecah di {value} supaya angkanya bisa dianimasikan
  // tanpa mengubah teks akhir yang dihasilkan.
  const growthParts = t.growthTemplate.split('{value}');

  return (
    <section className="relative z-20 -mt-10 sm:-mt-16 px-4 sm:px-6 lg:px-8">
      <style>{METRICS_CSS}</style>

      <div
        ref={cardRef}
        style={stagger(0)}
        className={`relative mx-auto max-w-7xl rounded-[28px] sm:rounded-[36px] border border-white/90 bg-white/95 p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(6,78,59,0.08)] backdrop-blur-xl ${rise(inView)}`}
      >
        {/* Decorative Floating Leaves */}
        <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 hidden sm:flex flex-col gap-2 opacity-60">
          <span className="text-xl rotate-[-20deg]">🍃</span>
          <span className="text-sm rotate-[15deg] ml-2">🌿</span>
        </div>
        <div className="pointer-events-none absolute right-4 bottom-4 hidden sm:flex flex-col gap-1 opacity-60">
          <span className="text-lg rotate-[35deg]">🍃</span>
        </div>

        {/* Floating Doodle Text */}
        <div
          className="absolute right-6 top-4 sm:top-6 rotate-[6deg] text-right font-handwriting font-black pointer-events-none select-none z-10"
          style={{ color: 'var(--color-brand-dark, #064E3B)' }}
        >
          <span className="block text-sm sm:text-base lg:text-lg leading-tight">{t.doodleLine1}</span>
          <span className="block text-base sm:text-lg lg:text-xl font-black leading-tight">
            {t.doodleLine2}
          </span>
          <div className="flex items-center justify-end gap-1 text-rose-400 text-xs sm:text-sm font-normal -mt-0.5">
            <span>↓</span> <span>♡</span>
          </div>
        </div>

        {/* Grid Metrics */}
        <div className="grid gap-6 md:gap-0 md:grid-cols-2 lg:grid-cols-4 pt-2">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            const item = t.items[index];
            const wait = 250 + index * 120;
            const growthBar = Math.min(100, Math.max(0, parseMetric(metric.growth)?.value ?? 0));
            const isActive = hovered === index;
            const dimmed = hovered !== null && !isActive;

            return (
              <div
                key={metric.value}
                onPointerEnter={() => setHovered(index)}
                onPointerLeave={() => setHovered(null)}
                style={stagger(180 + index * 110)}
                className={[
                  'group/metric relative isolate flex flex-col justify-between px-2 sm:px-4 py-2 lg:px-6 transition-opacity duration-300',
                  index !== 0
                    ? 'border-t border-slate-100/80 md:border-t-0 md:border-l md:border-slate-100/80'
                    : '',
                  rise(inView),
                  dimmed ? 'opacity-60' : '',
                ].join(' ')}
              >
                {/* sorot warna metrik aktif */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-1 inset-y-0 -z-10 rounded-2xl transition-opacity duration-300 ${metric.washClass} ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div>
                  <div
                    className={`mb-4 grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-300 group-hover/metric:-rotate-3 group-hover/metric:scale-105 ${metric.iconClass}`}
                  >
                    <Icon className="h-6 w-6 stroke-[2.2]" />
                  </div>

                  <div
                    className="text-3xl sm:text-4xl font-black tracking-tight"
                    style={{ color: 'var(--color-neutral-900, #0F172A)' }}
                  >
                    <AnimatedMetric raw={metric.value} active={inView} wait={wait} />
                  </div>

                  <div
                    className="mt-1 text-sm font-bold tracking-wide"
                    style={{ color: 'var(--color-brand-dark, #064E3B)' }}
                  >
                    {item.label}
                  </div>

                  <p
                    className="mt-2.5 max-w-xs text-xs sm:text-sm leading-relaxed font-medium"
                    style={{ color: 'var(--color-neutral-600, #64748B)' }}
                  >
                    {item.description}
                  </p>
                </div>

                <div className="mt-4">
                  <div className={`inline-flex items-center gap-1.5 text-xs font-bold ${metric.growthClass}`}>
                    <TrendingUp className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-300 group-hover/metric:-translate-y-0.5 group-hover/metric:translate-x-0.5" />
                    <span>
                      {growthParts.length === 2 ? (
                        <>
                          {growthParts[0]}
                          <AnimatedMetric raw={metric.growth} active={inView} wait={wait + 200} />
                          {growthParts[1]}
                        </>
                      ) : (
                        t.growthTemplate.replace('{value}', metric.growth)
                      )}
                    </span>
                  </div>

                  {/* bar pertumbuhan: panjang = persentase growth (skala 0–100%) */}
                  <div
                    aria-hidden="true"
                    className="mt-2.5 h-1 w-full max-w-[10rem] overflow-hidden rounded-full bg-slate-100"
                  >
                    <div
                      className={`h-full rounded-full ${metric.barClass}`}
                      style={{
                        width: inView ? `${growthBar}%` : '0%',
                        transition: `width 1000ms cubic-bezier(.22,1,.36,1) ${wait + 200}ms`,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ImpactMetrics;
