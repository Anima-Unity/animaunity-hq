'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Star,
  CalendarDays,
  FileText,
  Clock,
  ShieldCheck,
  Building2,
  ShieldAlert,
  LogOut,
  Stethoscope,
  X,
} from 'lucide-react';
import Cookies from 'js-cookie';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface AppSidebarProps {
  userRole?: string;
  userEmail?: string;
  onCloseMobile?: () => void;
}

export function AppSidebar({ userRole = 'ROLE_DOCTOR', userEmail, onCloseMobile }: AppSidebarProps) {
  const pathname = usePathname();

  const isSuperAdmin = ['ROLE_SUPER_ADMIN', 'SUPER_ADMIN', 'ROLE_SUPERADMIN', 'SUPERADMIN', 'ROLE_ADMIN', 'ADMIN'].includes(
    userRole.toUpperCase()
  );

  const doctorNav = [
    { name: 'Janji Temu', href: '/doctor/appointments', icon: CalendarDays },
    { name: 'Jadwal Praktik', href: '/doctor/schedules', icon: Clock },
    { name: 'Rekam Medis', href: '/doctor/medical-records', icon: FileText },
    { name: 'Fasyankes & Rekanan', href: '/doctor/clinic', icon: Building2 },
    { name: 'Ulasan & Rating', href: '/doctor/reviews', icon: Star },
  ];

  const adminNav = [
    { name: 'Verifikasi Dokter', href: '/admin/doctors-verify', icon: ShieldCheck },
    { name: 'Verifikasi Klinik', href: '/admin/clinics-verify', icon: Building2 },
    { name: 'Verifikasi Shelter', href: '/admin/shelters-verify', icon: Building2 },
    { name: 'Audit Logs & Keamanan', href: '/admin/audit-logs', icon: ShieldAlert },
  ];

  const navItems = isSuperAdmin ? adminNav : doctorNav;

  const handleLogout = () => {
    Cookies.remove('access_token', { path: '/' });
    window.location.replace('/login');
  };

  return (
    <div className="flex h-full flex-col justify-between border-r bg-card px-4 py-5">
      {/* Header Sidebar */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg text-white shadow-sm ${
              isSuperAdmin ? 'bg-indigo-600' : 'bg-emerald-600'
            }`}>
              {isSuperAdmin ? <ShieldAlert className="h-5 w-5" /> : <Stethoscope className="h-5 w-5" />}
            </div>
            <div>
              <p className="font-bold text-base leading-tight">
                {isSuperAdmin ? 'Admin Backoffice' : 'Doctor Workspace'}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {isSuperAdmin ? 'Audit & Moderasi' : 'Layanan Medis & Fasyankes'}
              </p>
            </div>
          </div>
          {onCloseMobile && (
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-8 w-8"
              onClick={onCloseMobile}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="flex items-center justify-between border-y border-border/50 py-2.5 px-1">
          <span className="text-xs text-muted-foreground font-medium">Hak Akses:</span>
          <Badge
            className={`text-[10px] px-2 py-0.5 font-semibold ${
              isSuperAdmin
                ? 'bg-indigo-100 text-indigo-800 hover:bg-indigo-100 border-indigo-200'
                : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-emerald-200'
            }`}
            variant="outline"
          >
            {isSuperAdmin ? 'SISTEM AUDITOR' : 'DOKTER HEWAN'}
          </Badge>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Profil & Logout */}
      <div className="space-y-3 border-t border-border/50 pt-4">
        {userEmail && (
          <div className="px-2 truncate">
            <p className="text-[11px] text-muted-foreground">Login sebagai</p>
            <p className="text-xs font-semibold truncate text-foreground">{userEmail}</p>
          </div>
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className="w-full justify-start gap-2 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20 text-xs"
        >
          <LogOut className="h-4 w-4" />
          Keluar
        </Button>
      </div>
    </div>
  );
}
