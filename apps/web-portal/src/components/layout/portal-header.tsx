"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Menu, LogOut, User, Building2, Bell, ShieldCheck, ChevronDown } from "lucide-react";
import Cookies from "js-cookie";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useMyDoctorProfileQuery } from "@/features/clinic-management/services/clinic-management.service";

interface PortalHeaderProps {
  onOpenMobile: () => void;
  userEmail?: string;
  userRole?: string;
}

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/doctor": { title: "Profil Dokter", subtitle: "Kelola identitas, foto profil, dan kredensial praktik" },
  "/doctor/appointments": { title: "Janji Temu", subtitle: "Daftar konsultasi & appointment pasien" },
  "/doctor/schedules": { title: "Jadwal Praktik", subtitle: "Atur jam operasional layanan dokter" },
  "/doctor/medical-records": { title: "Rekam Medis", subtitle: "Histori diagnosa & resep pasien hewan" },
  "/doctor/clinic": { title: "Profil Fasyankes", subtitle: "Kelola identitas, dokter rekanan & banner fasyankes" },
  "/doctor/reviews": { title: "Ulasan & Rating", subtitle: "Feedback langsung dari pemilik hewan" },
  "/admin/doctors-verify": { title: "Verifikasi Dokter", subtitle: "Audit STR, SIP, dan legalitas dokter hewan" },
  "/admin/clinics-verify": { title: "Verifikasi Klinik", subtitle: "Persetujuan izin operasional fasyankes" },
  "/admin/shelters-verify": { title: "Verifikasi Shelter", subtitle: "Pemeriksaan data penampungan hewan" },
  "/admin/audit-logs": { title: "Audit Logs", subtitle: "Aktivitas keamanan dan riwayat transaksi sistem" },
};

export function PortalHeader({ onOpenMobile, userEmail, userRole }: PortalHeaderProps) {
  const pathname = usePathname();
  const { data: doctorProfile } = useMyDoctorProfileQuery();

  const currentPage = pageTitles[pathname] || {
    title: "Portal AnimaUnity",
    subtitle: "Sistem Manajemen Fasyankes Hewan",
  };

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
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-border/60 bg-background/80 px-4 sm:px-6 backdrop-blur-md">
      {/* Kiri: Mobile Hamburger + Breadcrumb/Title */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMobile}
          className="lg:hidden h-9 w-9 rounded-xl border border-border/50 text-muted-foreground hover:text-foreground"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Buka Navigasi</span>
        </Button>

        <div className="hidden sm:block">
          <h1 className="text-sm font-semibold text-foreground tracking-tight">
            {currentPage.title}
          </h1>
          <p className="text-[11px] text-muted-foreground">{currentPage.subtitle}</p>
        </div>

        <div className="sm:hidden font-semibold text-sm truncate max-w-[180px]">
          {currentPage.title}
        </div>
      </div>

      {/* Kanan: Fasyankes Badge, Notification & User Dropdown */}
      <div className="flex items-center gap-2.5">
        {doctorProfile?.clinicName && (
          <Badge
            variant="outline"
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-muted/40 border-border/60"
          >
            <Building2 className="h-3.5 w-3.5 text-emerald-600" />
            <span className="truncate max-w-[140px]">{doctorProfile.clinicName}</span>
          </Badge>
        )}

        {/* User Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 rounded-full p-1 transition-colors hover:bg-muted/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/20">
            <Avatar className="h-8 w-8 ring-1 ring-border/60">
              <AvatarImage src={doctorProfile?.photoUrl || undefined} alt={doctorProfile?.fullName} />
              <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                {getInitials(doctorProfile?.fullName || userEmail)}
              </AvatarFallback>
            </Avatar>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-semibold leading-tight text-foreground truncate max-w-[120px]">
                {doctorProfile?.fullName || userEmail?.split("@")[0] || "Akun"}
              </span>
              <span className="text-[10px] text-muted-foreground">
                {doctorProfile?.licenseNumber || "Dokter Praktik"}
              </span>
            </div>
            <ChevronDown className="hidden sm:block h-3.5 w-3.5 text-muted-foreground" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56 rounded-xl p-1.5 shadow-lg border-border/60">
            <DropdownMenuLabel className="px-2 py-1.5">
              <p className="text-xs font-semibold text-foreground truncate">
                {doctorProfile?.fullName || userEmail}
              </p>
              <p className="text-[11px] font-normal text-muted-foreground truncate">{userEmail}</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer rounded-lg text-xs"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Keluar Sesi
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
