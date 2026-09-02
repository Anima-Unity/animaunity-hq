'use client';

import Link from 'next/link';
import { ShieldCheck, Building2, ShieldAlert, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 border-b pb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-indigo-600 ring-4 ring-indigo-100" />
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Pusat Audit & Verifikasi Ekosistem</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Tinjau dokumen legalitas fasyankes, keabsahan SIP dokter, dan pantau log aktivitas sistem.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-indigo-100 bg-gradient-to-br from-white to-indigo-50/40 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">Verifikasi Fasyankes</CardTitle>
            <Building2 className="h-4 w-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">Audit Klinik</div>
            <p className="text-xs text-muted-foreground mt-1">Tinjau izin dan status persetujuan fasyankes</p>
            <Button asChild variant="link" className="p-0 h-auto text-xs text-indigo-600 mt-3">
              <Link href="/admin/clinics-verify" className="flex items-center gap-1">
                Tinjau Pengajuan <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-slate-100 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">Verifikasi Praktisi</CardTitle>
            <ShieldCheck className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">Audit SIP</div>
            <p className="text-xs text-muted-foreground mt-1">Cek legalitas nomor izin praktik dokter</p>
            <Button asChild variant="link" className="p-0 h-auto text-xs text-slate-700 mt-3">
              <Link href="/admin/doctors-verify" className="flex items-center gap-1">
                Buka Antrean SIP <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-slate-100 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">Log Keamanan</CardTitle>
            <ShieldAlert className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">Sistem Audit</div>
            <p className="text-xs text-muted-foreground mt-1">Rekam jejak tindakan admin dan perizinan</p>
            <Button asChild variant="link" className="p-0 h-auto text-xs text-slate-700 mt-3">
              <Link href="/admin/audit-logs" className="flex items-center gap-1">
                Lihat Log Aktivitas <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
