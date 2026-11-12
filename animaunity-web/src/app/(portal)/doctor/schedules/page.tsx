'use client';

import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { Clock, Calendar, Save, CheckCircle2, AlertCircle, Loader2, Users, ChevronDown, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  useMyDoctorProfileQuery,
  useDoctorSchedulesQuery,
  useUpdateDoctorSchedulesMutation,
} from '@/features/clinic-management/services/clinic-management.service';
import type {
  DoctorInClinic,
  DoctorScheduleItem,
  DoctorSchedulePayload,
} from '@/features/clinic-management/types/clinic-management.types';

const DAYS_OF_WEEK = [
  { key: 'MONDAY', label: 'Senin' },
  { key: 'TUESDAY', label: 'Selasa' },
  { key: 'WEDNESDAY', label: 'Rabu' },
  { key: 'THURSDAY', label: 'Kamis' },
  { key: 'FRIDAY', label: 'Jumat' },
  { key: 'SATURDAY', label: 'Sabtu' },
  { key: 'SUNDAY', label: 'Minggu' },
] as const;

const createDefaultSchedules = () => ({
  MONDAY: { startTime: '09:00', endTime: '17:00', isActive: false },
  TUESDAY: { startTime: '09:00', endTime: '17:00', isActive: false },
  WEDNESDAY: { startTime: '09:00', endTime: '17:00', isActive: false },
  THURSDAY: { startTime: '09:00', endTime: '17:00', isActive: false },
  FRIDAY: { startTime: '09:00', endTime: '17:00', isActive: false },
  SATURDAY: { startTime: '09:00', endTime: '14:00', isActive: false },
  SUNDAY: { startTime: '09:00', endTime: '14:00', isActive: false },
});

export default function DoctorSchedulesPage() {
    const { data: doctorProfile, isLoading: isProfileLoading } = useMyDoctorProfileQuery();

  // Ambil data klinik dokter saat ini
  const clinicId = doctorProfile?.clinicId || doctorProfile?.clinic?.id;

  // Query dokter di klinik dokter tersebut, atau fallback list seluruh dokter fasyankes
  const { data: clinicDoctors = [] } = useQuery<DoctorInClinic[]>({
    queryKey: ['portal-clinic-doctors', clinicId],
    queryFn: async () => {
      if (clinicId) {
        const response = await apiClient.get<DoctorInClinic[]>(
          `/vets/clinics/${clinicId}/doctors`,
        );
        return response.data;
      }

      const clinicResponse = await apiClient.get<Array<{
        id: string;
        leadDoctorId?: string;
        doctors?: Array<{ id: string }>;
      }>>('/vets');

      const myClinic = clinicResponse.data.find((clinic) =>
        clinic.doctors?.some((doctor) => doctor.id === doctorProfile?.id) ||
        clinic.leadDoctorId === doctorProfile?.id
      ) ?? clinicResponse.data[0];

      if (!myClinic?.id) return [];

      const response = await apiClient.get<DoctorInClinic[]>(
        `/vets/clinics/${myClinic.id}/doctors`,
      );
      return response.data;
    },
    enabled: !!doctorProfile?.id,
  });

  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  const [isDoctorModalOpen, setIsDoctorModalOpen] = useState<boolean>(false);

  const targetDoctorId = selectedDoctorId || doctorProfile?.id;

  const { data: existingSchedules, isLoading: isSchedulesLoading } = useDoctorSchedulesQuery(targetDoctorId);
  const updateMutation = useUpdateDoctorSchedulesMutation(targetDoctorId);

  type ScheduleGrid = ReturnType<typeof createDefaultSchedules>;

  const schedulesKey = `${targetDoctorId ?? ''}:${JSON.stringify(existingSchedules ?? [])}`;

  const schedulesFromQuery = useMemo(() => {
    const next = createDefaultSchedules();

    existingSchedules?.forEach((item: DoctorScheduleItem) => {
      next[item.dayOfWeek] = {
        startTime: (item.startTime || '09:00').substring(0, 5),
        endTime: (item.endTime || '17:00').substring(0, 5),
        isActive: item.isActive ?? true,
      };
    });

    return next;
  }, [existingSchedules]);

  const [scheduleOverride, setScheduleOverride] = useState<{
    key: string;
    value: ScheduleGrid;
  } | null>(null);

  const schedules =
    scheduleOverride?.key === schedulesKey
      ? scheduleOverride.value
      : schedulesFromQuery;

  const setSchedules = (updater: (previous: ScheduleGrid) => ScheduleGrid) => {
    setScheduleOverride({
      key: schedulesKey,
      value: updater(schedules),
    });
  };

  const [statusFeedback, setStatusFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleToggleDay = (day: keyof ScheduleGrid) => {
    setSchedules((prev) => ({
      ...prev,
      [day]: {
        ...prev[day as keyof typeof prev],
        isActive: !prev[day as keyof typeof prev].isActive,
      },
    }));
  };

  const handleTimeChange = (day: keyof ScheduleGrid, field: 'startTime' | 'endTime', value: string) => {
    setSchedules((prev) => ({
      ...prev,
      [day]: {
        ...prev[day as keyof typeof prev],
        [field]: value,
      },
    }));
  };

  const handleSubmit = () => {
    if (!targetDoctorId) {
      setStatusFeedback({ type: 'error', message: 'Target dokter belum ditentukan.' });
      return;
    }

    setStatusFeedback(null);

    const activePayload: DoctorSchedulePayload[] = Object.entries(schedules)
      .filter(([, cfg]) => cfg.isActive)
      .map(([dayOfWeek, cfg]) => ({
        dayOfWeek,
        startTime: cfg.startTime,
        endTime: cfg.endTime,
      }));

    updateMutation.mutate(activePayload, {
      onSuccess: () => {
        setStatusFeedback({ type: 'success', message: 'Jadwal operasional praktik berhasil diperbarui.' });
      },
      onError: (err: unknown) => {
        const error = typeof err === 'object' && err !== null
          ? err as {
              message?: unknown;
              response?: { data?: { message?: unknown } };
            }
          : null;
        const backendMessage = error?.response?.data?.message;

        setStatusFeedback({
          type: 'error',
          message: typeof backendMessage === 'string'
            ? backendMessage
            : typeof error?.message === 'string'
              ? error.message
              : 'Gagal memperbarui jadwal operasional.',
        });
      },
    });
  };

  if (isProfileLoading) {
    return (
      <div className="flex items-center justify-center p-12 text-muted-foreground text-sm">
        <Loader2 className="w-5 h-5 animate-spin mr-2" />
        Memuat data profil dokter...
      </div>
    );
  }

  const selectedDoctorObj = clinicDoctors.find((doctor) => doctor.id === targetDoctorId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Jadwal Operasional Praktik</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Atur ketersediaan hari dan jam buka praktik dokter hewan untuk janji temu pasien fasyankes.
          </p>
        </div>
        <Button onClick={handleSubmit} disabled={updateMutation.isPending || !targetDoctorId} className="gap-2">
          {updateMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Simpan Perubahan
        </Button>
      </div>

      {/* Selector Dokter jika klinik memiliki dokter rekanan */}
      {/* Selector Dokter Custom Dialog */}
      {clinicDoctors && clinicDoctors.length > 1 && (
        <>
          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardContent className="py-3 px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-950 dark:text-emerald-200">
                <Users className="w-4 h-4 text-emerald-600" />
                <span>Kelola Jadwal Praktik Dokter:</span>
              </div>
              <button
                type="button"
                onClick={() => setIsDoctorModalOpen(true)}
                className="w-full sm:w-auto flex items-center justify-between gap-3 bg-background border border-border/80 hover:border-emerald-500/50 rounded-lg px-3.5 py-2 text-sm font-medium shadow-sm transition-all"
              >
                <span className="truncate">
                  {selectedDoctorObj?.fullName || 'Pilih Dokter'} {selectedDoctorObj?.isLeadDoctor ? '★ (Kepala Fasyankes)' : '(Dokter Rekanan)'}
                </span>
                <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
              </button>
            </CardContent>
          </Card>

          {/* Custom Bottom Sheet / Centered Modal */}
          {isDoctorModalOpen && (
            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
              <div 
                className="w-full max-w-md bg-background rounded-t-2xl sm:rounded-2xl border border-border shadow-xl overflow-hidden animate-in slide-in-from-bottom sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-200"
              >
                <div className="flex items-center justify-between p-4 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-600" />
                    <h3 className="font-semibold text-sm">Pilih Dokter Fasyankes</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsDoctorModalOpen(false)}
                    className="p-1 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-3 space-y-2 max-h-[60vh] overflow-y-auto">
                  {clinicDoctors.map((doc) => {
                    const isSelected = (selectedDoctorId || doctorProfile?.id) === doc.id;
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => {
                          setSelectedDoctorId(doc.id);
                          setStatusFeedback(null);
                          setIsDoctorModalOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-200 font-semibold'
                            : 'border-border/70 hover:bg-muted/60 text-foreground'
                        }`}
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm">{doc.fullName}</span>
                          <span className="text-xs text-muted-foreground font-normal">
                            {doc.isLeadDoctor ? 'Kepala Fasyankes' : 'Dokter Rekanan'}
                          </span>
                        </div>
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                          isSelected
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-muted-foreground/40'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </>
      )}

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
          <CardTitle className="text-base flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Hari & Jam Praktik Mingguan {selectedDoctorObj ? `— ${selectedDoctorObj.fullName}` : ''}
            </span>
            {isSchedulesLoading && (
              <span className="flex items-center text-xs text-muted-foreground font-normal">
                <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
                Sinkronisasi data jadwal...
              </span>
            )}
          </CardTitle>
          <CardDescription>
            Aktifkan hari kerja dan tentukan jam operasional konsultasi. Slot hari libur otomatis tidak dapat dibooking oleh pasien.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="divide-y divide-border/60">
            {DAYS_OF_WEEK.map(({ key, label }) => {
              const current = schedules[key as keyof typeof schedules];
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
