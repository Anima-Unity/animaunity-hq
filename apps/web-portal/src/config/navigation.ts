import {
  CalendarDays,
  FileText,
  Clock, UserRound,
  UserCheck,
  Building2,
  ShieldAlert,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  roles: string[];
}

export const portalNavItems: NavItem[] = [
  // Navigasi Dokter / Staf Klinik
  {
    title: 'Janji Temu & Antrean',
    href: '/doctor/appointments',
    icon: CalendarDays,
    roles: ['DOCTOR', 'ROLE_DOCTOR', 'CLINIC_ADMIN', 'ROLE_CLINIC_ADMIN'],
  },
  {
    title: 'Rekam Medis (EHR)',
    href: '/doctor/medical-records',
    icon: FileText,
    roles: ['DOCTOR', 'ROLE_DOCTOR', 'CLINIC_ADMIN', 'ROLE_CLINIC_ADMIN'],
  },
  {
    title: 'Jadwal Praktik',
    href: '/doctor/schedules',
    icon: Clock,
    roles: ['DOCTOR', 'ROLE_DOCTOR', 'CLINIC_ADMIN', 'ROLE_CLINIC_ADMIN'],
  },

  {
    title: 'Fasyankes & Rekanan',
    href: '/doctor/clinic',
    icon: Building2,
    roles: ['DOCTOR', 'ROLE_DOCTOR', 'CLINIC_ADMIN', 'ROLE_CLINIC_ADMIN'],
  },
  // Navigasi Admin Backoffice
  {
    title: 'Verifikasi Dokter',
    href: '/admin/doctors-verify',
    icon: UserCheck,
    roles: ['SUPERADMIN', 'ROLE_SUPERADMIN', 'ROLE_SUPER_ADMIN', 'ADMIN', 'ROLE_ADMIN'],
  },
  {
    title: 'Verifikasi Fasyankes',
    href: '/admin/clinics-verify',
    icon: Building2,
    roles: ['SUPERADMIN', 'ROLE_SUPERADMIN', 'ROLE_SUPER_ADMIN', 'ADMIN', 'ROLE_ADMIN'],
  },
  {
    title: 'Verifikasi Shelter',
    href: '/admin/shelters-verify',
    icon: Building2,
    roles: ['SUPERADMIN', 'ROLE_SUPERADMIN', 'ROLE_SUPER_ADMIN', 'ADMIN', 'ROLE_ADMIN'],
  },
  {
    title: 'Audit Logs & Keamanan',
    href: '/admin/audit-logs',
    icon: ShieldAlert,
    roles: ['SUPERADMIN', 'ROLE_SUPERADMIN', 'ROLE_SUPER_ADMIN', 'ADMIN', 'ROLE_ADMIN'],
  },
];
