'use client';

import Link from 'next/link';
import { CalendarDays, Clock, Building2, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DoctorDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 border-b pb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Workspace Dokter Praktik</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Kelola reservasi konsultasi, jadwal praktik, serta manajemen fasyankes rekanan Anda.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-emerald-100 bg-gradient-to-br from-white to-emerald-50/40 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">Janji Temu Hari Ini</CardTitle>
            <CalendarDays className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">-</div>
            <p className="text-xs text-muted-foreground mt-1">Antrean konsultasi aktif</p>
            <Button asChild variant="link" className="p-0 h-auto text-xs text-emerald-600 mt-3">
              <Link href="/doctor/appointments" className="flex items-center gap-1">
                Buka Antrean <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-slate-100 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">Jadwal Praktik</CardTitle>
            <Clock className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">Operasional</div>
            <p className="text-xs text-muted-foreground mt-1">Status ketersediaan slot waktu</p>
            <Button asChild variant="link" className="p-0 h-auto text-xs text-slate-700 mt-3">
              <Link href="/doctor/schedules" className="flex items-center gap-1">
                Atur Slot Waktu <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-slate-100 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">Fasyankes & Rekanan</CardTitle>
            <Building2 className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">Maks. 2 Dokter</div>
            <p className="text-xs text-muted-foreground mt-1">Manajemen klinik dan dokter rekanan</p>
            <Button asChild variant="link" className="p-0 h-auto text-xs text-slate-700 mt-3">
              <Link href="/doctor/clinic" className="flex items-center gap-1">
                Kelola Klinik <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
