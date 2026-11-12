'use client';

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  CheckCheck,
  CheckCircle2,
  Clock,
  Loader2,
  PawPrint,
  X,
  XCircle,
} from 'lucide-react';
import { useAppointmentLiveSync } from '@/features/appointments/hooks/useAppointmentLiveSync';
import { useMyDoctorProfileQuery } from '@/features/clinic-management/services/clinic-management.service';
import {
  useDoctorAppointments,
  useUpdateAppointmentStatusMutation,
  useCreateMedicalRecordMutation,
} from '@/features/appointments/services/appointment.service';
import type {
  AppointmentItem,
  AppointmentStatus,
  MedicalRecordType,
} from '@/features/appointments/types/appointment.types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  PORTAL_BTN,
  PORTAL_BTN_OUTLINE,
  PORTAL_FIELD,
  PORTAL_SURFACE,
  PortalEmptyState,
  PortalField,
  PortalLoadingRows,
  PortalPageHeader,
  PortalStatCard,
  StatusPill,
  type PillTone,
} from '@/components/portal/portal-ui';
import { cn } from '@/lib/utils';

/* Logika (state, query, mutation, handler) tidak diubah.
 * Hanya lapisan UI yang mengikuti desain onboarding, sidebar, dan admin. */

type Row = NonNullable<ReturnType<typeof useDoctorAppointments>['data']>[number];

const STATUS_ITEMS = [
  { value: 'ALL', label: 'Semua Status' },
  { value: 'PENDING', label: 'Menunggu Konfirmasi' },
  { value: 'CONFIRMED', label: 'Terkonfirmasi' },
  { value: 'COMPLETED', label: 'Selesai' },
  { value: 'CANCELLED', label: 'Dibatalkan' },
];

const STATUS_PILL: Record<string, { label: string; tone: PillTone }> = {
  PENDING: { label: 'Menunggu Konfirmasi', tone: 'amber' },
  CONFIRMED: { label: 'Terkonfirmasi', tone: 'sky' },
  COMPLETED: { label: 'Selesai', tone: 'emerald' },
  CANCELLED: { label: 'Dibatalkan', tone: 'rose' },
};

const TH = 'text-[11px] font-bold uppercase tracking-wide text-[#083827]/70';

function apiMessage(err: unknown, fallback: string): string {
  if (typeof err !== 'object' || err === null) return fallback;

  const error = err as {
    message?: unknown;
    response?: { data?: { message?: unknown } };
  };
  const backendMessage = error.response?.data?.message;
  if (typeof backendMessage === 'string' && backendMessage.length > 0) return backendMessage;
  return typeof error.message === 'string' ? error.message : fallback;
}

function PetIdentity({ item }: { item: Row }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-emerald-100 bg-emerald-50 text-[#14A068]">
        <PawPrint className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-[#0d3827]">{item.petName}</p>
        <p className="truncate text-xs text-neutral-500">
          {item.petSpecies || 'Hewan'} {item.petBreed ? `• ${item.petBreed}` : ''}
        </p>
      </div>
    </div>
  );
}

function ScheduleInfo({ item }: { item: Row }) {
  return (
    <div className="space-y-0.5 text-xs">
      <p className="font-semibold text-[#0d3827]">{item.appointmentDate}</p>
      <p className="flex items-center gap-1 text-neutral-500">
        <Clock className="h-3 w-3" />
        {item.startTime.substring(0, 5)} - {item.endTime.substring(0, 5)}
      </p>
    </div>
  );
}

export default function DoctorAppointmentsPage() {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const { data: doctorProfile } = useMyDoctorProfileQuery();
  const profileWithUser = doctorProfile as (typeof doctorProfile & {
    userId?: string;
    user?: { id?: string };
  });
  const doctorUserId = profileWithUser?.userId || profileWithUser?.user?.id || doctorProfile?.id;
  useAppointmentLiveSync(doctorUserId);
  const { data: rawAppointments = [], isLoading } = useDoctorAppointments(doctorProfile?.id);

  const appointments = rawAppointments.filter((item) => {
    if (statusFilter === 'ALL') return true;
    return item.status === statusFilter;
  });
  const updateStatusMutation = useUpdateAppointmentStatusMutation();
  const createMedicalRecordMutation = useCreateMedicalRecordMutation();
  const { reset: resetRecordMutation } = createMedicalRecordMutation;

  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentItem | null>(null);
  const [recordForm, setRecordForm] = useState({
    type: 'CHECKUP' as MedicalRecordType,
    title: 'Pemeriksaan Klinis Rutin',
    diagnosis: '',
    prescription: '',
    weightKg: '',
    notes: '',
  });

  // UI saja: bersihkan pesan error lama saat dialog dibuka untuk janji temu lain
  useEffect(() => {
    resetRecordMutation();
  }, [selectedAppointment?.id, resetRecordMutation]);

  const handleOpenCompleteModal = (item: AppointmentItem) => {
    setSelectedAppointment(item);
    setRecordForm({
      type: 'CHECKUP',
      title: 'Konsultasi ' + (item.petName || 'Pasien'),
      diagnosis: '',
      prescription: '',
      weightKg: '',
      notes: item.notes || '',
    });
  };

  const handleSaveMedicalRecord = async () => {
    if (!selectedAppointment) return;
    try {
      await createMedicalRecordMutation.mutateAsync({
        appointmentId: selectedAppointment.id,
        type: recordForm.type,
        title: recordForm.title,
        diagnosis: recordForm.diagnosis,
        prescription: recordForm.prescription,
        weightKg: recordForm.weightKg ? parseFloat(recordForm.weightKg) : undefined,
        notes: recordForm.notes,
        autoSetCompleted: true,
      });
      setSelectedAppointment(null);
    } catch (err) {
      console.error('Gagal menerbitkan rekam medis:', err);
    }
  };

  const handleStatusChange = (appointmentId: string, status: AppointmentStatus) => {
    updateStatusMutation.mutate({ appointmentId, status });
  };

  const countOf = (s: AppointmentStatus) => rawAppointments.filter((i) => i.status === s).length;

  const renderStatus = (status: AppointmentStatus) => {
    const s = STATUS_PILL[status] ?? STATUS_PILL.PENDING;
    return <StatusPill tone={s.tone}>{s.label}</StatusPill>;
  };

  const renderActions = (item: Row) => (
    <div className="flex flex-wrap items-center justify-end gap-1.5">
      {item.status === 'PENDING' && (
        <>
          <Button
            size="sm"
            variant="default"
            className={cn(PORTAL_BTN, 'h-8 gap-1 px-3')}
            disabled={updateStatusMutation.isPending}
            onClick={() => handleStatusChange(item.id, 'CONFIRMED')}
          >
            {updateStatusMutation.isPending ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
            Konfirmasi
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-8 gap-1 rounded-xl border-rose-200 bg-white px-3 text-xs font-bold text-rose-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            disabled={updateStatusMutation.isPending}
            onClick={() => handleStatusChange(item.id, 'CANCELLED')}
          >
            <XCircle className="h-3.5 w-3.5" />
            Tolak
          </Button>
        </>
      )}

      {item.status === 'CONFIRMED' && (
        <Button
          size="sm"
          variant="outline"
          className={cn(PORTAL_BTN_OUTLINE, 'h-8 gap-1 border-emerald-300 px-3 text-emerald-700')}
          disabled={updateStatusMutation.isPending}
          onClick={() => handleOpenCompleteModal(item)}
        >
          <CheckCheck className="h-3.5 w-3.5" />
          Selesaikan
        </Button>
      )}

      {['COMPLETED', 'CANCELLED'].includes(item.status) && (
        <span className="pr-2 text-xs italic text-neutral-500">Selesai</span>
      )}
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <PortalPageHeader
        icon={CalendarDays}
        eyebrow="Klinis & Pasien"
        title="Janji Temu & Antrean Pasien"
        description="Kelola jadwal reservasi pemeriksaan hewan dan perbarui status konsultasi."
        actions={
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#083827] shadow-2xs">
            <CalendarDays className="h-3.5 w-3.5 text-[#14A068]" />
            Total Reservasi: {appointments.length}
          </span>
        }
      />

      {updateStatusMutation.isError && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="flex-1 leading-snug">
            <p className="font-semibold">Status janji temu gagal diperbarui</p>
            <p className="font-medium">
              {apiMessage(updateStatusMutation.error, 'Terjadi kesalahan saat menghubungi server.')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateStatusMutation.reset()}
            aria-label="Tutup pesan kesalahan"
            className="-m-1 grid h-6 w-6 shrink-0 place-items-center rounded-lg text-rose-500 transition-colors hover:bg-rose-100 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Ringkasan (dihitung dari seluruh data, bukan yang terfilter) */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <PortalStatCard icon={Clock} tone="amber" label="Menunggu Konfirmasi" value={countOf('PENDING')} loading={isLoading} />
        <PortalStatCard icon={CheckCircle2} tone="sky" label="Terkonfirmasi" value={countOf('CONFIRMED')} loading={isLoading} />
        <PortalStatCard icon={CheckCheck} tone="emerald" label="Selesai" value={countOf('COMPLETED')} loading={isLoading} />
      </div>

      {/* Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Select items={STATUS_ITEMS} value={statusFilter} onValueChange={(val) => setStatusFilter(val ?? 'ALL')}>
          <SelectTrigger aria-label="Filter status antrean" className={cn(PORTAL_FIELD, 'w-full justify-between sm:w-56')}>
            <SelectValue placeholder="Status Antrean" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border border-emerald-100 bg-white shadow-lg">
            {STATUS_ITEMS.map((s) => (
              <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {!isLoading && (
          <p className="text-xs font-medium text-neutral-500 sm:ml-auto" aria-live="polite">
            {appointments.length} dari {rawAppointments.length} janji temu
          </p>
        )}
      </div>

      {/* Antrean */}
      <div className={PORTAL_SURFACE}>
        {isLoading ? (
          <PortalLoadingRows />
        ) : appointments.length === 0 ? (
          <PortalEmptyState
            icon={CalendarDays}
            title="Belum ada janji temu"
            description="Belum ada janji temu pada kategori ini."
          />
        ) : (
          <>
            {/* Mobile: kartu */}
            <ul className="divide-y divide-emerald-100 xl:hidden">
              {appointments.map((item) => (
                <li key={item.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <PetIdentity item={item} />
                    {renderStatus(item.status)}
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-neutral-500">Pemilik</p>
                      <p className="truncate font-semibold text-[#0d3827]">{item.ownerName}</p>
                      <p className="truncate text-neutral-500">{item.ownerPhone || '-'}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-neutral-500">Jadwal</p>
                      <ScheduleInfo item={item} />
                    </div>
                  </div>
                  {item.notes && (
                    <p className="line-clamp-2 rounded-xl bg-emerald-50/60 px-3 py-2 text-xs text-neutral-600">
                      {item.notes}
                    </p>
                  )}
                  {renderActions(item)}
                </li>
              ))}
            </ul>

            {/* Desktop: tabel */}
            <div className="hidden w-full overflow-x-auto xl:block">
              <Table className="min-w-[760px]">
                <TableHeader>
                  <TableRow className="border-emerald-100 bg-emerald-50/60 hover:bg-emerald-50/60">
                    <TableHead className={TH}>Pasien / Hewan</TableHead>
                    <TableHead className={TH}>Pemilik</TableHead>
                    <TableHead className={TH}>Jadwal</TableHead>
                    <TableHead className={TH}>Keluhan / Catatan</TableHead>
                    <TableHead className={TH}>Status</TableHead>
                    <TableHead className={cn(TH, 'text-right')}>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((item) => (
                    <TableRow key={item.id} className="border-emerald-100 transition-colors hover:bg-emerald-50/40">
                      <TableCell><PetIdentity item={item} /></TableCell>
                      <TableCell>
                        <p className="text-sm font-semibold text-[#0d3827]">{item.ownerName}</p>
                        <p className="text-xs text-neutral-500">{item.ownerPhone || '-'}</p>
                      </TableCell>
                      <TableCell><ScheduleInfo item={item} /></TableCell>
                      <TableCell className="max-w-[200px] truncate text-xs text-neutral-600">
                        {item.notes || '-'}
                      </TableCell>
                      <TableCell>{renderStatus(item.status)}</TableCell>
                      <TableCell className="text-right">{renderActions(item)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </div>

      {/* Dialog Rekam Medis & Penyelesaian Sesi */}
      <Dialog open={!!selectedAppointment} onOpenChange={(open) => !open && setSelectedAppointment(null)}>
        <DialogContent className="max-h-[90dvh] max-w-md overflow-y-auto rounded-3xl border border-emerald-100 bg-white text-[#0d3827] shadow-2xl shadow-emerald-950/20 sm:max-w-md">
          <DialogHeader className="space-y-2 pr-6">
            <DialogTitle className="text-xl font-black tracking-tight text-[#0d3827]">
              Rekam Medis & Selesaikan Sesi
            </DialogTitle>
            <DialogDescription className="text-xs leading-relaxed text-neutral-600 sm:text-sm">
              Terbitkan rekam medis untuk <strong className="font-bold text-[#0d3827]">{selectedAppointment?.petName}</strong> milik{' '}
              <strong className="font-bold text-[#0d3827]">{selectedAppointment?.ownerName}</strong>.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-1">
            <PortalField id="rec-type" label="Tipe Tindakan">
              <select
                id="rec-type"
                value={recordForm.type}
                onChange={(e) => setRecordForm({
                  ...recordForm,
                  type: e.target.value as MedicalRecordType,
                })}
                className={cn(PORTAL_FIELD, 'w-full border px-3 outline-none')}
              >
                <option value="CHECKUP">Pemeriksaan Umum (Checkup)</option>
                <option value="TREATMENT">Tindakan / Pengobatan (Treatment)</option>
                <option value="VACCINE">Vaksinasi</option>
                <option value="SURGERY">Operasi / Bedah</option>
                <option value="WEIGHT">Penimbangan / Diet</option>
              </select>
            </PortalField>

            <PortalField id="rec-title" label="Judul Pemeriksaan">
              <Input
                id="rec-title"
                className={PORTAL_FIELD}
                value={recordForm.title}
                onChange={(e) => setRecordForm({ ...recordForm, title: e.target.value })}
                placeholder="Contoh: Pemeriksaan Flu & Batuk"
              />
            </PortalField>

            <PortalField id="rec-weight" label="Berat Badan Saat Ini (kg)">
              <Input
                id="rec-weight"
                type="number"
                step="0.01"
                className={PORTAL_FIELD}
                value={recordForm.weightKg}
                onChange={(e) => setRecordForm({ ...recordForm, weightKg: e.target.value })}
                placeholder="Contoh: 4.2"
              />
            </PortalField>

            <PortalField id="rec-diagnosis" label="Diagnosa Klinis">
              <Textarea
                id="rec-diagnosis"
                rows={2}
                className={cn(PORTAL_FIELD, 'h-auto min-h-20 resize-none py-3')}
                value={recordForm.diagnosis}
                onChange={(e) => setRecordForm({ ...recordForm, diagnosis: e.target.value })}
                placeholder="Contoh: Infeksi saluran napas atas, demam ringan..."
              />
            </PortalField>

            <PortalField id="rec-prescription" label="Resep / Anjuran Dokter">
              <Textarea
                id="rec-prescription"
                rows={2}
                className={cn(PORTAL_FIELD, 'h-auto min-h-20 resize-none py-3')}
                value={recordForm.prescription}
                onChange={(e) => setRecordForm({ ...recordForm, prescription: e.target.value })}
                placeholder="Contoh: Obat antibiotik 2x sehari setelah makan..."
              />
            </PortalField>

            {createMedicalRecordMutation.isError && (
              <div role="alert" className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-bold">Rekam medis gagal diterbitkan</p>
                  <p className="mt-0.5 font-medium">
                    {apiMessage(createMedicalRecordMutation.error, 'Terjadi kesalahan saat menghubungi server.')}
                  </p>
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="gap-2 border-emerald-100 bg-emerald-50/60 sm:gap-2">
            <Button
              variant="outline"
              className={cn(PORTAL_BTN_OUTLINE, 'h-10')}
              onClick={() => setSelectedAppointment(null)}
            >
              Batal
            </Button>
            <Button
              className={PORTAL_BTN}
              onClick={handleSaveMedicalRecord}
              disabled={createMedicalRecordMutation.isPending || !recordForm.title}
            >
              {createMedicalRecordMutation.isPending ? (
                <>
                  <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                  Menerbitkan...
                </>
              ) : (
                'Terbitkan & Selesaikan'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
