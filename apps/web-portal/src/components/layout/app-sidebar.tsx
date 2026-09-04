"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays, UserRound,
  Clock,
  FileText,
  Building2,
  Star,
  ShieldCheck,
  ShieldAlert,
  LogOut,
  Stethoscope,
  ChevronRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import Cookies from "js-cookie";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useMyDoctorProfileQuery } from "@/features/clinic-management/services/clinic-management.service";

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

export function AppSidebar({ userRole = "ROLE_DOCTOR", userEmail, onCloseMobile }: AppSidebarProps) {
  const pathname = usePathname();
  const { data: doctorProfile } = useMyDoctorProfileQuery();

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
    <aside className="flex h-full flex-col justify-between border-r border-border/60 bg-card px-3.5 py-4">
      <div className="space-y-6">
        {/* Workspace Brand Header */}
        <div className="flex items-center gap-3 px-2 py-1.5 rounded-xl transition-colors hover:bg-muted/50">
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold shadow-xs",
              isSuperAdmin
                ? "bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-indigo-500/20"
                : "bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-emerald-500/20"
            )}
          >
            {isSuperAdmin ? <ShieldAlert className="h-5 w-5" /> : <Stethoscope className="h-5 w-5" />}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-sm tracking-tight truncate text-foreground">
                AnimaUnity
              </span>
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" />
            </div>
            <p className="text-[11px] text-muted-foreground truncate font-medium">
              {isSuperAdmin ? "Admin Control" : doctorProfile?.clinicName || "Doctor Workspace"}
            </p>
          </div>
        </div>

        {/* Status Chip */}
        <div className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2 border border-border/40">
          <span className="text-[11px] font-medium text-muted-foreground">Otoritas Sesi</span>
          <Badge
            variant="outline"
            className={cn(
              "text-[10px] px-2 py-0 font-medium rounded-full border",
              isSuperAdmin
                ? "bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800/60"
                : "bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60"
            )}
          >
            {isSuperAdmin ? "Super Admin" : "Dokter Hewan"}
          </Badge>
        </div>

        {/* Grouped Navigation */}
        <div className="space-y-5">
          {menuGroups.map((group, idx) => (
            <div key={idx} className="space-y-1.5">
              <h3 className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                {group.title}
              </h3>
              <nav className="space-y-0.5">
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
                      className={cn(
                        "group relative flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-all duration-150",
                        isActive
                          ? "bg-primary/10 text-primary font-semibold shadow-xs"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-105",
                            isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                          )}
                        />
                        <span className="truncate">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {item.badge && (
                          <span className="flex items-center gap-1 rounded-full bg-primary/15 px-1.5 py-0.5 text-[9px] font-bold text-primary">
                            <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
                            {item.badge}
                          </span>
                        )}
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        )}
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Profile & Logout Bar */}
      <div className="pt-4 border-t border-border/50 space-y-2">
        <div className="flex items-center gap-3 px-2 py-1.5 rounded-xl bg-muted/30 border border-border/30">
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarImage src={doctorProfile?.photoUrl || undefined} alt={doctorProfile?.fullName} />
            <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
              {getInitials(doctorProfile?.fullName || userEmail)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate text-foreground">
              {doctorProfile?.fullName || userEmail?.split("@")[0] || "Dokter"}
            </p>
            <p className="text-[10px] text-muted-foreground truncate">{userEmail}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-destructive/80 transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Keluar Sesi</span>
        </button>
      </div>
    </aside>
  );
}
