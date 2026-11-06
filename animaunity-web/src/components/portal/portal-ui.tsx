import type { ComponentType, ReactNode } from "react";
import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

type IconType = ComponentType<{ className?: string }>;

/* Presentasi saja (tanpa state/logika). Warna mengikuti onboarding & sidebar. */
export const PORTAL_FIELD =
  "h-11 rounded-xl border-emerald-100 bg-white text-sm text-[#0d3827] shadow-2xs transition-all placeholder:text-neutral-400 hover:border-emerald-200 focus-visible:border-[#14A068] focus-visible:ring-[3px] focus-visible:ring-[#14A068]/15";
export const PORTAL_BTN =
  "h-10 rounded-xl bg-[#083827] text-xs font-bold text-white shadow-md shadow-emerald-950/15 transition-all hover:bg-[#05291c] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2";
export const PORTAL_BTN_OUTLINE =
  "h-9 rounded-xl border-emerald-200 bg-white text-xs font-bold text-[#083827] transition-all hover:border-emerald-300 hover:bg-emerald-50 active:scale-[0.98]";
export const PORTAL_SURFACE =
  "overflow-hidden rounded-2xl border border-emerald-100 bg-white/90 shadow-sm shadow-emerald-950/5 backdrop-blur";

export function initialsOf(name?: string) {
  if (!name) return "AU";
  return name.split(" ").filter(Boolean).map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

export function PortalPageHeader({
  icon: Icon,
  eyebrow,
  title,
  description,
  actions,
}: {
  icon: IconType;
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-900 shadow-2xs">
          <Icon className="h-3.5 w-3.5 text-emerald-700" />
          {eyebrow}
        </span>
        <h1 className="text-2xl font-black tracking-tight text-[#0d3827] sm:text-3xl">{title}</h1>
        <p className="max-w-2xl text-xs leading-relaxed text-neutral-600 sm:text-sm">{description}</p>
      </div>
      {actions}
    </header>
  );
}

const TONES = {
  emerald: "border-emerald-100 bg-emerald-50 text-[#14A068]",
  amber: "border-amber-100 bg-amber-50 text-amber-600",
  rose: "border-rose-100 bg-rose-50 text-rose-600",
  sky: "border-sky-100 bg-sky-50 text-sky-600",
} as const;

export function PortalStatCard({
  icon: Icon,
  label,
  value,
  tone = "emerald",
  loading,
}: {
  icon: IconType;
  label: string;
  value: number | string;
  tone?: keyof typeof TONES;
  loading?: boolean;
}) {
  return (
    <div className={cn(PORTAL_SURFACE, "flex items-center gap-3 p-4")}>
      <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-2xl border", TONES[tone])}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-[11px] font-semibold text-neutral-500">{label}</p>
        <p className="text-xl font-black leading-tight text-[#0d3827]">{loading ? "–" : value}</p>
      </div>
    </div>
  );
}

const STATUS = {
  APPROVED: { label: "Terverifikasi", cls: "border-emerald-200 bg-emerald-50 text-emerald-800", dot: "bg-emerald-500" },
  REJECTED: { label: "Ditolak", cls: "border-rose-200 bg-rose-50 text-rose-700", dot: "bg-rose-500" },
  PENDING: { label: "Menunggu Review", cls: "border-amber-200 bg-amber-50 text-amber-800", dot: "bg-amber-500" },
} as const;

export function StatusBadge({ status }: { status: string }) {
  const key = status === "VERIFIED" ? "APPROVED" : status;
  const s = STATUS[key as keyof typeof STATUS] ?? STATUS.PENDING;
  return (
    <span className={cn("inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold", s.cls)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {s.label}
    </span>
  );
}

export function PortalEmptyState({
  icon: Icon = Inbox,
  title,
  description,
}: {
  icon?: IconType;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-emerald-100 bg-emerald-50 text-[#14A068]">
        <Icon className="h-6 w-6" />
      </span>
      <div className="space-y-1">
        <p className="text-sm font-bold text-[#0d3827]">{title}</p>
        {description && <p className="mx-auto max-w-xs text-xs text-neutral-500">{description}</p>}
      </div>
    </div>
  );
}

export function PortalLoadingRows({ rows = 4 }: { rows?: number }) {
  return (
    <div className="divide-y divide-emerald-100" role="status" aria-label="Memuat data">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-4">
          <div className="h-10 w-10 animate-pulse rounded-full bg-emerald-100/70 motion-reduce:animate-none" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-1/3 animate-pulse rounded bg-emerald-100/70 motion-reduce:animate-none" />
            <div className="h-2.5 w-1/4 animate-pulse rounded bg-emerald-100/50 motion-reduce:animate-none" />
          </div>
        </div>
      ))}
    </div>
  );
}

export const PORTAL_LABEL = "text-xs font-bold tracking-wide text-[#083827]/80";

export type PillTone = "amber" | "sky" | "emerald" | "rose";

const PILL_TONES: Record<PillTone, { cls: string; dot: string }> = {
  amber: { cls: "border-amber-200 bg-amber-50 text-amber-800", dot: "bg-amber-500" },
  sky: { cls: "border-sky-200 bg-sky-50 text-sky-800", dot: "bg-sky-500" },
  emerald: { cls: "border-emerald-200 bg-emerald-50 text-emerald-800", dot: "bg-emerald-500" },
  rose: { cls: "border-rose-200 bg-rose-50 text-rose-700", dot: "bg-rose-500" },
};

export function StatusPill({ tone, children }: { tone: PillTone; children: ReactNode }) {
  const t = PILL_TONES[tone];
  return (
    <span className={cn("inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-bold", t.cls)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", t.dot)} />
      {children}
    </span>
  );
}

export function PortalField({
  id,
  label,
  children,
  className,
}: {
  id: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className={PORTAL_LABEL}>{label}</label>
      {children}
    </div>
  );
}
