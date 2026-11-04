"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  UserRound,
  Clock,
  FileText,
  Building2,
  Star,
  ShieldCheck,
  ShieldAlert,
  LogOut,
  Stethoscope,
  X,
} from "lucide-react";
import Cookies from "js-cookie";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useMyDoctorProfileQuery } from "@/features/clinic-management/services/clinic-management.service";

/* ════════════════════════════════════════════════════════════════
 * Props, daftar menu, logika aktif, logout, dan data profil tidak
 * diubah. Hanya lapisan UI yang mengikuti panel brand halaman auth.
 * ════════════════════════════════════════════════════════════════ */

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

interface MenuGroup {
  title: string;
  items: NavItem[];
}

interface AppSidebarProps {
  userRole?: string;
  userEmail?: string;
  onCloseMobile?: () => void;
}

/* CSS custom (prefix "sdb-") → self-contained, sama pola dengan login & onboarding */
const CSS = `
.sdb-panel{--mx:50%;--my:30%}
.sdb-spot{opacity:0;transition:opacity .5s ease}
.sdb-panel[data-active='true'] .sdb-spot{opacity:1}
@media (prefers-reduced-motion: reduce){
  .sdb-spot{transition:none!important}
}
`;

const SPOT_MASK =
  "radial-gradient(200px circle at var(--mx) var(--my), #000 0%, transparent 100%)";

export function AppSidebar({ userRole = "ROLE_DOCTOR", userEmail, onCloseMobile }: AppSidebarProps) {
  const pathname = usePathname();
  const { data: doctorProfile } = useMyDoctorProfileQuery();

  const panelRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  /* Cahaya dot grid mengikuti kursor di dalam sidebar (tanpa re-render) */
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = panelRef.current;
    if (!el) return;
    const { clientX, clientY } = e;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - r.left}px`);
      el.style.setProperty("--my", `${clientY - r.top}px`);
      el.dataset.active = "true";
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    const el = panelRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.dataset.active = "false";
  }, []);

  const isSuperAdmin = [
    "ROLE_SUPER_ADMIN",
    "SUPER_ADMIN",
    "ROLE_SUPERADMIN",
    "SUPERADMIN",
    "ROLE_ADMIN",
    "ADMIN",
  ].includes(userRole.toUpperCase());

  const doctorGroups: MenuGroup[] = [
    {
      title: "Klinis & Pasien",
      items: [
        { name: "Profil Saya", href: "/doctor", icon: UserRound },
        { name: "Janji Temu", href: "/doctor/appointments", icon: CalendarDays, badge: "Live" },
        { name: "Rekam Medis", href: "/doctor/medical-records", icon: FileText },
        { name: "Jadwal Praktik", href: "/doctor/schedules", icon: Clock },
      ],
    },
    {
      title: "Fasyankes",
      items: [
        { name: "Profil & Banner Klinik", href: "/doctor/clinic", icon: Building2 },
        { name: "Ulasan & Reputasi", href: "/doctor/reviews", icon: Star },
      ],
    },
  ];

  const adminGroups: MenuGroup[] = [
    {
      title: "Audit & Verifikasi",
      items: [
        { name: "Verifikasi Dokter", href: "/admin/doctors-verify", icon: ShieldCheck },
        { name: "Verifikasi Klinik", href: "/admin/clinics-verify", icon: Building2 },
        { name: "Verifikasi Shelter", href: "/admin/shelters-verify", icon: ShieldAlert },
      ],
    },
    {
      title: "Sistem & Keamanan",
      items: [
        { name: "Audit Logs", href: "/admin/audit-logs", icon: ShieldAlert },
      ],
    },
  ];

  const menuGroups = isSuperAdmin ? adminGroups : doctorGroups;

  const handleLogout = () => {
    Cookies.remove("access_token", { path: "/" });
    window.location.replace("/login");
  };

  const getInitials = (name?: string) => {
    if (!name) return "AU";
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div
      ref={panelRef}
      data-active="false"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="sdb-panel relative isolate flex h-full flex-col overflow-hidden border-r border-emerald-900/60 bg-gradient-to-b from-[#0a3a28] via-[#083827] to-[#05291c] px-3.5 py-4 text-emerald-50"
    >
      <style>{CSS}</style>

      {/* Dekorasi: dot grid dasar, cahaya hijau, dan dot yang menyala di bawah kursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#14A068_0.75px,transparent_0.75px)] [background-size:16px_16px] opacity-20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-16 -z-10 h-56 w-56 rounded-full bg-teal-400/15 blur-3xl"
      />
      <div
        aria-hidden
        className="sdb-spot pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(52,211,153,.75) 1.2px, transparent 1.2px)",
          backgroundSize: "16px 16px",
          WebkitMaskImage: SPOT_MASK,
          maskImage: SPOT_MASK,
        }}
      />

      <div className="flex min-h-0 flex-1 flex-col gap-5">
        {/* Brand header */}
        <div className="flex shrink-0 items-center gap-3 px-1.5 py-1">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/10 text-emerald-100 shadow-lg shadow-black/10 backdrop-blur">
            {isSuperAdmin ? <ShieldAlert className="h-5 w-5" /> : <Stethoscope className="h-5 w-5" />}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-base font-bold tracking-tight text-white">AnimaUnity</span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 ring-2 ring-emerald-400/25" />
            </div>
            <p className="truncate text-[11px] font-medium text-emerald-100/60">
              {isSuperAdmin ? "Admin Control" : doctorProfile?.clinicName || "Doctor Workspace"}
            </p>
          </div>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Tutup navigasi"
              className="-mr-1 grid h-8 w-8 shrink-0 place-items-center rounded-xl text-emerald-100/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Status chip */}
        <div className="flex shrink-0 items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 backdrop-blur">
          <span className="text-[11px] font-medium text-emerald-100/60">Otoritas Sesi</span>
          <Badge
            variant="outline"
            className={cn(
              "rounded-full border px-2.5 py-0 text-[10px] font-bold",
              isSuperAdmin
                ? "border-indigo-300/30 bg-indigo-400/15 text-indigo-100"
                : "border-emerald-300/30 bg-emerald-400/15 text-emerald-100"
            )}
          >
            {isSuperAdmin ? "Super Admin" : "Dokter Hewan"}
          </Badge>
        </div>

        {/* Navigasi per grup */}
        <div className="-mx-1 min-h-0 flex-1 space-y-5 overflow-y-auto px-1 pb-2">
          {menuGroups.map((group, idx) => (
            <div key={idx} className="space-y-1.5">
              <h3 className="px-3 text-[11px] font-bold tracking-wide text-emerald-100/45">
                {group.title}
              </h3>
              <nav className="space-y-0.5" aria-label={group.title}>
                {group.items.map((item) => {
                  const isActive = item.href === "/doctor" || item.href === "/admin"
                    ? pathname === item.href
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onCloseMobile}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group relative flex items-center justify-between rounded-2xl py-1.5 pl-2 pr-3 text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60",
                        isActive
                          ? "bg-white/10 font-semibold text-white shadow-sm shadow-black/10"
                          : "text-emerald-100/70 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      {isActive && (
                        <span
                          aria-hidden
                          className="absolute -left-1 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-emerald-300"
                        />
                      )}
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={cn(
                            "grid h-8 w-8 shrink-0 place-items-center rounded-xl transition-all duration-200 group-hover:scale-105",
                            isActive
                              ? "bg-[#14A068] text-white shadow-md shadow-emerald-950/30"
                              : "bg-white/5 text-emerald-200/70 group-hover:bg-white/10 group-hover:text-white"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="truncate">{item.name}</span>
                      </div>
                      {item.badge && (
                        <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-400/20 px-2 py-0.5 text-[9px] font-bold text-emerald-100">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300 motion-reduce:animate-none" />
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </div>

      {/* Footer profil & keluar */}
      <div className="mt-3 shrink-0 space-y-2 border-t border-white/10 pt-3">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-2.5 py-2 backdrop-blur">
          <Avatar className="h-9 w-9 shrink-0 ring-1 ring-emerald-300/30">
            <AvatarImage src={doctorProfile?.photoUrl || undefined} alt={doctorProfile?.fullName} />
            <AvatarFallback className="bg-white/10 text-xs font-bold text-emerald-50">
              {getInitials(doctorProfile?.fullName || userEmail)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">
              {doctorProfile?.fullName || userEmail?.split("@")[0] || "Dokter"}
            </p>
            <p className="truncate text-[10px] text-emerald-100/55">{userEmail}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-2xl px-3 py-2.5 text-xs font-bold text-rose-200/80 transition-colors hover:bg-rose-400/10 hover:text-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/50"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Keluar Sesi</span>
        </button>
      </div>
    </div>
  );
}
