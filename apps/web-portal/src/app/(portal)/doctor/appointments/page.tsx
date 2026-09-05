'use client';

import { useAppointmentLiveSync } from "@/features/appointments/hooks/useAppointmentLiveSync";
import { useMyDoctorProfileQuery } from '@/features/clinic-management/services/clinic-management.service';

import { useState } from 'react';
import { 
  CalendarDays, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  CheckCheck, 
  Filter, 
  Loader2,
  PawPrint
} from 'lucide-react';
import { 
  useDoctorAppointments, 
  useUpdateAppointmentStatusMutation,
  useCreateMedicalRecordMutation 
} from '@/features/appointments/services/appointment.service';
import type { AppointmentStatus } from '@/features/appointments/types/appointment.types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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

export default function DoctorAppointmentsPage() {
  
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const { data: doctorProfile } = useMyDoctorProfileQuery();
  const doctorUserId = (doctorProfile as any)?.userId || (doctorProfile as any)?.user?.id || (doctorProfile as any)?.id;
  useAppointmentLiveSync(doctorUserId);
  const { data: rawAppointments = [], isLoading } = useDoctorAppointments(doctorProfile?.id);

  const appointments = rawAppointments.filter((item) => {
    if (statusFilter === 'ALL') return true;
    return item.status === statusFilter;
  });
  const updateStatusMutation = useUpdateAppointmentStatusMutation();
  const createMedicalRecordMutation = useCreateMedicalRecordMutation();

  const [selectedAppointment, setSelectedAppointment] = useState<any | null>(null);
  const [recordForm, setRecordForm] = useState({
    type: 'CHECKUP',
    title: 'Pemeriksaan Klinis Rutin',
    diagnosis: '',
    prescription: '',
    weightKg: '',
    notes: '',
  });

  const handleOpenCompleteModal = (item: any) => {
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
        type: recordForm.type as any,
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

  const getStatusBadge = (status: AppointmentStatus) => {
    switch (status) {
      case 'CONFIRMED':
        return <Badge className="bg-blue-600 hover:bg-blue-700">Terkonfirmasi</Badge>;
      case 'COMPLETED':
        return <Badge variant="default" className="bg-emerald-600 hover:bg-emerald-700">Selesai</Badge>;
      case 'CANCELLED':
        return <Badge variant="destructive">Dibatalkan</Badge>;
      case 'PENDING':
      default:
        return <Badge variant="secondary">Menunggu Konfirmasi</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Janji Temu & Antrean Pasien</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Kelola jadwal reservasi pemeriksaan hewan dan perbarui status konsultasi.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="px-3 py-1 gap-1.5 text-xs">
            <CalendarDays className="w-3.5 h-3.5 text-primary" />
            Total Reservasi: {appointments.length}
          </Badge>
        </div>
      </div>

      {/* Filter Control */}
      <div className="flex items-center gap-3">
        <Filter className="w-4 h-4 text-muted-foreground" />
        <Select value={statusFilter} onValueChange={(val) => setStatusFilter(val ?? "ALL")}>
          <SelectTrigger className="w-48 text-sm">
            <SelectValue placeholder="Status Antrean" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Semua Status</SelectItem>
            <SelectItem value="PENDING">Menunggu Konfirmasi</SelectItem>
            <SelectItem value="CONFIRMED">Terkonfirmasi</SelectItem>
            <SelectItem value="COMPLETED">Selesai</SelectItem>
            <SelectItem value="CANCELLED">Dibatalkan</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table Antrean */}
      <div className="rounded-lg border bg-card overflow-x-auto w-full">
        <Table className="min-w-[760px]">
          <TableHeader>
            <TableRow>
              <TableHead>Pasien / Hewan</TableHead>
              <TableHead>Pemilik</TableHead>
              <TableHead>Jadwal</TableHead>
              <TableHead>Keluhan / Catatan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  Memuat daftar antrean janji temu...
                </TableCell>
              </TableRow>
            ) : appointments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  Belum ada janji temu pada kategori ini.
                </TableCell>
              </TableRow>
            ) : (
              appointments.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                        <PawPrint className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{item.petName}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.petSpecies || 'Hewan'} {item.petBreed ? `• ${item.petBreed}` : ''}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-medium">{item.ownerName}</p>
                    <p className="text-xs text-muted-foreground">{item.ownerPhone || '-'}</p>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs space-y-0.5">
                      <p className="font-medium text-foreground">{item.appointmentDate}</p>
                      <p className="text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.startTime.substring(0, 5)} - {item.endTime.substring(0, 5)}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate text-xs text-muted-foreground">
                    {item.notes || '-'}
                  </TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {item.status === 'PENDING' && (
                        <>
                          <Button
                            size="sm"
                            variant="default"
                            className="h-8 gap-1 text-xs"
                            disabled={updateStatusMutation.isPending}
                            onClick={() => handleStatusChange(item.id, 'CONFIRMED')}
                          >
                            {updateStatusMutation.isPending ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            )}
                            Konfirmasi
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            className="h-8 gap-1 text-xs"
                            disabled={updateStatusMutation.isPending}
                            onClick={() => handleStatusChange(item.id, 'CANCELLED')}
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Tolak
                          </Button>
                        </>
                      )}

                      {item.status === 'CONFIRMED' && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 gap-1 text-xs text-emerald-600 border-emerald-600/30 hover:bg-emerald-50"
                          disabled={updateStatusMutation.isPending}
                          onClick={() => handleOpenCompleteModal(item)}
                        >
                          <CheckCheck className="w-3.5 h-3.5" />
                          Selesaikan
                        </Button>
                      )}

                      {['COMPLETED', 'CANCELLED'].includes(item.status) && (
                        <span className="text-xs text-muted-foreground italic pr-2">Selesai</span>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      {/* Dialog Rekam Medis & Penyelesaian Sesi */}
      <Dialog open={!!selectedAppointment} onOpenChange={(open) => !open && setSelectedAppointment(null)}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Rekam Medis & Selesaikan Sesi</DialogTitle>
            <DialogDescription>
              Terbitkan rekam medis untuk <b>{selectedAppointment?.petName}</b> milik <b>{selectedAppointment?.ownerName}</b>.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2 text-sm">
            <div>
              <Label>Tipe Tindakan</Label>
              <select
                value={recordForm.type}
                onChange={(e) => setRecordForm({ ...recordForm, type: e.target.value })}
                className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus:outline-none"
              >
                <option value="CHECKUP">Pemeriksaan Umum (Checkup)</option>
                <option value="TREATMENT">Tindakan / Pengobatan (Treatment)</option>
                <option value="VACCINE">Vaksinasi</option>
                <option value="SURGERY">Operasi / Bedah</option>
                <option value="WEIGHT">Penimbangan / Diet</option>
              </select>
            </div>

            <div>
              <Label>Judul Pemeriksaan</Label>
              <Input
                value={recordForm.title}
                onChange={(e) => setRecordForm({ ...recordForm, title: e.target.value })}
                placeholder="Contoh: Pemeriksaan Flu & Batuk"
              />
            </div>

            <div>
              <Label>Berat Badan Saat Ini (kg)</Label>
              <Input
                type="number"
                step="0.01"
                value={recordForm.weightKg}
                onChange={(e) => setRecordForm({ ...recordForm, weightKg: e.target.value })}
                placeholder="Contoh: 4.2"
              />
            </div>

            <div>
              <Label>Diagnosa Klinis</Label>
              <Textarea
                rows={2}
                value={recordForm.diagnosis}
                onChange={(e) => setRecordForm({ ...recordForm, diagnosis: e.target.value })}
                placeholder="Contoh: Infeksi saluran napas atas, demam ringan..."
              />
            </div>

            <div>
              <Label>Resep / Anjuran Dokter</Label>
              <Textarea
                rows={2}
                value={recordForm.prescription}
                onChange={(e) => setRecordForm({ ...recordForm, prescription: e.target.value })}
                placeholder="Contoh: Obat antibiotik 2x sehari setelah makan..."
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setSelectedAppointment(null)}>
              Batal
            </Button>
            <Button
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
              onClick={handleSaveMedicalRecord}
              disabled={createMedicalRecordMutation.isPending || !recordForm.title}
            >
              {createMedicalRecordMutation.isPending ? 'Menerbitkan...' : 'Terbitkan & Selesaikan'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}