'use client';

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
  useUpdateAppointmentStatusMutation 
} from '@/features/appointments/services/appointment.service';
import type { AppointmentStatus } from '@/features/appointments/types/appointment.types';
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
  const { data: appointments = [], isLoading } = useDoctorAppointments(statusFilter);
  const updateStatusMutation = useUpdateAppointmentStatusMutation();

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
      <div className="rounded-lg border bg-card">
        <Table>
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
                          onClick={() => handleStatusChange(item.id, 'COMPLETED')}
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
    </div>
  );
}
