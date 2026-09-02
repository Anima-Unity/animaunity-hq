'use client';

import { useState, useEffect } from 'react';
import { Clock, Calendar, Save, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  useMyDoctorProfileQuery,
  useDoctorSchedulesQuery,
  useUpdateDoctorSchedulesMutation,
} from '@/features/clinic-management/services/clinic-management.service';
import type { DoctorSchedulePayload } from '@/features/clinic-management/types/clinic-management.types';

const DAYS_OF_WEEK = [
  { key: 'MONDAY', label: 'Senin' },
  { key: 'TUESDAY', label: 'Selasa' },
  { key: 'WEDNESDAY', label: 'Rabu' },
  { key: 'THURSDAY', label: 'Kamis' },
  { key: 'FRIDAY', label: 'Jumat' },
  { key: 'SATURDAY', label: 'Sabtu' },
  { key: 'SUNDAY', label: 'Minggu' },
] as const;

const DEFAULT_SCHEDULES: Record<string, { startTime: string; endTime: string; isActive: boolean }> = {
  MONDAY: { startTime: '09:00', endTime: '17:00', isActive: false },
  TUESDAY: { startTime: '09:00', endTime: '17:00', isActive: false },
  WEDNESDAY: { startTime: '09:00', endTime: '17:00', isActive: false },
  THURSDAY: { startTime: '09:00', endTime: '17:00', isActive: false },
  FRIDAY: { startTime: '09:00', endTime: '17:00', isActive: false },
  SATURDAY: { startTime: '09:00', endTime: '14:00', isActive: false },
  SUNDAY: { startTime: '09:00', endTime: '14:00', isActive: false },
};

export default function DoctorSchedulesPage() {
  const { data: doctorProfile, isLoading: isProfileLoading } = useMyDoctorProfileQuery();
  const doctorId = doctorProfile?.id;

  const { data: existingSchedules = [], isLoading: isSchedulesLoading } = useDoctorSchedulesQuery(doctorId);
  const updateMutation = useUpdateDoctorSchedulesMutation(doctorId);

  const [schedules, setSchedules] = useState(DEFAULT_SCHEDULES);
  const [statusFeedback, setStatusFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    if (existingSchedules && existingSchedules.length > 0) {
      setSchedules((prev) => {
        const next = { ...prev };
        // Reset dulu semua hari ke non-aktif
        Object.keys(next).forEach((k) => {
          next[k] = { ...next[k], isActive: false };
        });

        // Setel hari yang benar-benar ada di database menjadi aktif
        existingSchedules.forEach((item: any) => {
          const dayKey = item.dayOfWeek?.toUpperCase();
          if (next[dayKey]) {
            next[dayKey] = {
              startTime: (item.startTime || '09:00').substring(0, 5),
              endTime: (item.endTime || '17:00').substring(0, 5),
              isActive: true,
            };
          }
        });
        return next;
      });
    }
  }, [existingSchedules]);

  const handleToggleDay = (day: string) => {
    setSchedules((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        isActive: !prev[day].isActive,
      },
    }));
  };

  const handleTimeChange = (day: string, field: 'startTime' | 'endTime', value: string) => {
    setSchedules((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }));
  };

  const handleSubmit = () => {
    if (!doctorId) {
      setStatusFeedback({ type: 'error', message: 'Profil dokter belum siap atau ID tidak ditemukan.' });
      return;
    }

    setStatusFeedback(null);

    // Hanya kirim jadwal untuk hari yang statusnya aktif ke backend
    const activePayload: DoctorSchedulePayload[] = Object.entries(schedules)
      .filter(([_, cfg]) => cfg.isActive)
      .map(([dayOfWeek, cfg]) => ({
        dayOfWeek,
        startTime: cfg.startTime,
        endTime: cfg.endTime,
      }));

    updateMutation.mutate(activePayload, {
      onSuccess: () => {
        setStatusFeedback({ type: 'success', message: 'Jadwal operasional praktik berhasil diperbarui.' });
      },
      onError: (err: any) => {
        const backendMessage = err?.response?.data?.message || err?.message || 'Gagal memperbarui jadwal operasional.';
        setStatusFeedback({
          type: 'error',
          message: backendMessage,
        });
      },
    });
  };

  if (isProfileLoading || isSchedulesLoading) {
    return (
      <div className="flex items-center justify-center p-12 text-muted-foreground text-sm">
        <Loader2 className="w-5 h-5 animate-spin mr-2" />
        Memuat konfigurasi jadwal praktik...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Jadwal Operasional Praktik</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Atur ketersediaan jam praktik mingguan untuk janji temu pasien dan telemedisin.
          </p>
        </div>
        <Button onClick={handleSubmit} disabled={updateMutation.isPending || !doctorId} className="gap-2">
          {updateMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Simpan Perubahan
        </Button>
      </div>

      {statusFeedback && (
        <div
          className={`flex items-center gap-2 p-3 rounded-lg border text-sm ${
            statusFeedback.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          {statusFeedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{statusFeedback.message}</span>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            Hari & Jam Praktik Mingguan
          </CardTitle>
          <CardDescription>
            Tentukan hari aktif praktik Anda beserta rentang jam mulai hingga selesai.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="divide-y divide-border/60">
            {DAYS_OF_WEEK.map(({ key, label }) => {
              const current = schedules[key];
              return (
                <div key={key} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 w-40">
                    <Button
                      type="button"
                      size="sm"
                      variant={current.isActive ? 'default' : 'outline'}
                      className="w-24 text-xs"
                      onClick={() => handleToggleDay(key)}
                    >
                      {current.isActive ? 'Aktif' : 'Libur'}
                    </Button>
                    <span className={`text-sm font-medium ${!current.isActive ? 'text-muted-foreground' : ''}`}>
                      {label}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                      <Input
                        type="time"
                        value={current.startTime}
                        disabled={!current.isActive}
                        onChange={(e) => handleTimeChange(key, 'startTime', e.target.value)}
                        className="w-28 text-xs h-8"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">sampai</span>
                    <div className="flex items-center gap-1.5">
                      <Input
                        type="time"
                        value={current.endTime}
                        disabled={!current.isActive}
                        onChange={(e) => handleTimeChange(key, 'endTime', e.target.value)}
                        className="w-28 text-xs h-8"
                      />
                    </div>
                  </div>

                  <div className="w-28 text-right">
                    {current.isActive ? (
                      <Badge variant="outline" className="text-emerald-700 bg-emerald-50 border-emerald-200 text-xs">
                        Buka Praktik
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-xs">
                        Tutup / Off
                      </Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
