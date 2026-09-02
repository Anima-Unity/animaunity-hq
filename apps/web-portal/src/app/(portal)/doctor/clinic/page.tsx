'use client';

import { useState } from 'react';
import {
  Building2,
  Users,
  ShieldCheck,
  UserPlus,
  UserMinus,
  Crown,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowRightLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  useMyDoctorProfileQuery,
  useClinicDoctorsQuery,
  useCreateClinicMutation,
  useAddDoctorToClinicMutation,
  useRemoveDoctorFromClinicMutation,
  useHandoverLeadDoctorMutation,
} from '@/features/clinic-management/services/clinic-management.service';
import type { CreateClinicPayload } from '@/features/clinic-management/types/clinic-management.types';

export default function DoctorClinicPage() {
  const { data: doctorProfile, isLoading: isProfileLoading, refetch: refetchProfile } = useMyDoctorProfileQuery();
  const clinicId = doctorProfile?.clinicId;

  const { data: doctors = [], isLoading: isDoctorsLoading, refetch: refetchDoctors } = useClinicDoctorsQuery(clinicId);

  const createClinicMutation = useCreateClinicMutation();
  const addDoctorMutation = useAddDoctorToClinicMutation(clinicId);
  const removeDoctorMutation = useRemoveDoctorFromClinicMutation(clinicId);
  const handoverMutation = useHandoverLeadDoctorMutation(clinicId);

  // Form State Registrasi Klinik
  const [clinicForm, setClinicForm] = useState<CreateClinicPayload>({
    name: '',
    address: '',
    city: '',
    phoneNumber: '',
    email: '',
    description: '',
    facilities: '',
  });

  // Modal State
  const [isAddDoctorOpen, setIsAddDoctorOpen] = useState(false);
  const [targetDoctorId, setTargetDoctorId] = useState('');

  const [isHandoverOpen, setIsHandoverOpen] = useState(false);
  const [selectedNewLeadId, setSelectedNewLeadId] = useState('');

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleCreateClinic = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    createClinicMutation.mutate(
      { ...clinicForm, leadDoctorId: doctorProfile?.id },
      {
      onSuccess: () => {
        setFeedback({ type: 'success', message: 'Klinik berhasil didaftarkan dan sedang menunggu verifikasi admin.' });
        refetchProfile();
      },
      onError: (err: any) => {
        setFeedback({
          type: 'error',
          message: err?.response?.data?.message || 'Gagal mendaftarkan fasyankes.',
        });
      },
    });
  };

  const handleAddDoctor = () => {
    if (!targetDoctorId.trim()) return;
    setFeedback(null);
    addDoctorMutation.mutate(targetDoctorId.trim(), {
      onSuccess: () => {
        setFeedback({ type: 'success', message: 'Dokter rekanan berhasil ditambahkan ke klinik.' });
        setIsAddDoctorOpen(false);
        setTargetDoctorId('');
        refetchDoctors();
      },
      onError: (err: any) => {
        setFeedback({
          type: 'error',
          message: err?.response?.data?.message || 'Gagal menambahkan dokter. Batas maksimal klinik adalah 2 dokter.',
        });
      },
    });
  };

  const handleRemoveDoctor = (docId: string) => {
    if (!confirm('Apakah Anda yakin ingin melepas dokter rekanan ini dari klinik?')) return;
    setFeedback(null);
    removeDoctorMutation.mutate(docId, {
      onSuccess: () => {
        setFeedback({ type: 'success', message: 'Dokter rekanan berhasil dilepas dari klinik.' });
        refetchDoctors();
      },
      onError: (err: any) => {
        setFeedback({
          type: 'error',
          message: err?.response?.data?.message || 'Gagal melepas dokter.',
        });
      },
    });
  };

  const handleHandover = () => {
    if (!selectedNewLeadId) return;
    setFeedback(null);
    handoverMutation.mutate(
      { newLeadDoctorId: selectedNewLeadId },
      {
        onSuccess: () => {
          setFeedback({ type: 'success', message: 'Serah terima jabatan Lead Doctor berhasil dilakukan.' });
          setIsHandoverOpen(false);
          setSelectedNewLeadId('');
          refetchProfile();
          refetchDoctors();
        },
        onError: (err: any) => {
          setFeedback({
            type: 'error',
            message: err?.response?.data?.message || 'Gagal melakukan serah terima jabatan.',
          });
        },
      }
    );
  };

  if (isProfileLoading) {
    return (
      <div className="flex items-center justify-center p-12 text-muted-foreground text-sm">
        <Loader2 className="w-5 h-5 animate-spin mr-2" />
        Memuat profil fasyankes...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Manajemen Fasyankes & Dokter</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Kelola data fasilitas pelayanan kesehatan hewan, dokter rekanan, dan kepemimpinan medis.
          </p>
        </div>
      </div>

      {feedback && (
        <div
          className={`flex items-center gap-2 p-3 rounded-lg border text-sm ${
            feedback.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Kondisi 1: Belum Terafiliasi Fasyankes */}
      {!clinicId ? (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Building2 className="w-4 h-4 text-primary" />
              Pendaftaran Fasyankes / Klinik Baru
            </CardTitle>
            <CardDescription>
              Anda belum terhubung ke fasyankes manapun. Daftarkan klinik Anda untuk menjadi Lead Doctor.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateClinic} className="space-y-4 text-sm">
              <div className="space-y-1.5">
                <label className="font-medium text-xs">Nama Klinik / Fasyankes *</label>
                <Input
                  required
                  placeholder="Contoh: Anima Vet Clinic Jakarta"
                  value={clinicForm.name}
                  onChange={(e) => setClinicForm({ ...clinicForm, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-medium text-xs">Kota / Wilayah *</label>
                  <Input
                    required
                    placeholder="Contoh: Jakarta Selatan"
                    value={clinicForm.city}
                    onChange={(e) => setClinicForm({ ...clinicForm, city: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-xs">Nomor Telepon Operasional *</label>
                  <Input
                    required
                    placeholder="081234567890"
                    value={clinicForm.phoneNumber}
                    onChange={(e) => setClinicForm({ ...clinicForm, phoneNumber: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-xs">Alamat Lengkap *</label>
                <Input
                  required
                  placeholder="Jl. Fatmawati Raya No. 12, Cilandak"
                  value={clinicForm.address}
                  onChange={(e) => setClinicForm({ ...clinicForm, address: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-xs">Email Korespondensi</label>
                <Input
                  type="email"
                  placeholder="kontak@animavet.id"
                  value={clinicForm.email}
                  onChange={(e) => setClinicForm({ ...clinicForm, email: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-xs">Fasilitas Medis (pisahkan dengan koma)</label>
                <Input
                  placeholder="Rawat Inap, USG, Bedah Minor, Laboratorium Darah"
                  value={clinicForm.facilities}
                  onChange={(e) => setClinicForm({ ...clinicForm, facilities: e.target.value })}
                />
              </div>

              <Button type="submit" disabled={createClinicMutation.isPending} className="w-full mt-2">
                {createClinicMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Mendaftarkan...
                  </>
                ) : (
                  'Daftarkan Fasyankes'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        /* Kondisi 2: Sudah Punya Fasyankes */
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  {doctorProfile?.clinicName || 'Fasilitas Layanan Kesehatan'}
                </CardTitle>
                <CardDescription className="mt-1">
                  Klinik terdaftar dalam ekosistem AnimaUnity.
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                {doctorProfile?.isLeadDoctor && (
                  <Badge className="bg-amber-600 hover:bg-amber-700 gap-1 text-xs">
                    <Crown className="w-3 h-3" />
                    Lead Doctor
                  </Badge>
                )}
                {(doctorProfile?.clinicVerified || doctorProfile?.isClinicVerified) ? (
                  <Badge variant="outline" className="text-xs text-emerald-700 border-emerald-300 bg-emerald-50">
                    <ShieldCheck className="w-3 h-3 mr-1 text-emerald-600" />
                    Fasyankes: Terverifikasi
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-xs text-amber-600 border-amber-300 bg-amber-50">
                    <ShieldCheck className="w-3 h-3 mr-1 text-amber-600" />
                    Fasyankes: Menunggu Verifikasi Admin
                  </Badge>
                )}
              </div>
            </CardHeader>
          </Card>

          {/* Tabel Kuota Dokter Rekanan */}
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  Dokter Praktik di Fasyankes ({doctors.length}/2)
                </CardTitle>
                <CardDescription>
                  Satu fasyankes menampung maksimal 2 orang dokter (1 Penanggung Jawab / Lead dan 1 Rekanan).
                </CardDescription>
              </div>

              {doctorProfile?.isLeadDoctor && (
                <div className="flex items-center gap-2">
                  {doctors.length < 2 && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1.5 text-xs"
                      onClick={() => setIsAddDoctorOpen(true)}
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      Tambah Dokter
                    </Button>
                  )}
                  {doctors.length > 1 && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1.5 text-xs"
                      onClick={() => setIsHandoverOpen(true)}
                    >
                      <ArrowRightLeft className="w-3.5 h-3.5" />
                      Handover Lead Doctor
                    </Button>
                  )}
                </div>
              )}
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama Dokter</TableHead>
                      <TableHead>Nomor SIP</TableHead>
                      <TableHead>Spesialisasi</TableHead>
                      <TableHead>Jabatan</TableHead>
                      <TableHead>Status</TableHead>
                      {doctorProfile?.isLeadDoctor && <TableHead className="text-right">Aksi</TableHead>}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isDoctorsLoading ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-6 text-muted-foreground text-xs">
                          Memuat data dokter...
                        </TableCell>
                      </TableRow>
                    ) : doctors.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-6 text-muted-foreground text-xs">
                          Belum ada dokter terdaftar di fasyankes ini.
                        </TableCell>
                      </TableRow>
                    ) : (
                      doctors.map((doc) => (
                        <TableRow key={doc.id}>
                          <TableCell className="font-medium text-xs">
                            {doc.title && !doc.fullName.toLowerCase().includes((doc.title || '').toLowerCase().replace('.', '')) ? `${doc.title} ` : ''}
                            {doc.fullName}
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">{doc.licenseNumber}</TableCell>
                          <TableCell className="text-xs">{doc.specialization || '-'}</TableCell>
                          <TableCell>
                            {doc.isLeadDoctor ? (
                              <Badge className="bg-amber-600 hover:bg-amber-700 text-[10px] gap-1">
                                <Crown className="w-2.5 h-2.5" />
                                Penanggung Jawab
                              </Badge>
                            ) : (
                              <Badge variant="secondary" className="text-[10px]">
                                Rekanan
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-[10px]">
                              {doc.status}
                            </Badge>
                          </TableCell>
                          {doctorProfile?.isLeadDoctor && (
                            <TableCell className="text-right">
                              {!doc.isLeadDoctor && (
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  className="h-7 px-2 text-xs"
                                  onClick={() => handleRemoveDoctor(doc.id)}
                                  disabled={removeDoctorMutation.isPending}
                                >
                                  <UserMinus className="w-3.5 h-3.5 mr-1" />
                                  Lepas
                                </Button>
                              )}
                            </TableCell>
                          )}
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Dialog Tambah Dokter */}
      <Dialog open={isAddDoctorOpen} onOpenChange={setIsAddDoctorOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base">Tambah Dokter Rekanan</DialogTitle>
            <DialogDescription className="text-xs">
              Masukkan ID Dokter (UUID) yang sudah terdaftar untuk dimasukkan ke dalam kuota fasyankes ini.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1">
              <label className="text-xs font-medium">Doctor ID (UUID)</label>
              <Input
                placeholder="misal: e3b0c442-98fc-1c14-9afb-4c760827ae01"
                value={targetDoctorId}
                onChange={(e) => setTargetDoctorId(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsAddDoctorOpen(false)}>
              Batal
            </Button>
            <Button size="sm" onClick={handleAddDoctor} disabled={addDoctorMutation.isPending}>
              {addDoctorMutation.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" /> : null}
              Tambahkan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog Serah Terima Lead Doctor */}
      <Dialog open={isHandoverOpen} onOpenChange={setIsHandoverOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base">Serah Terima Lead Doctor</DialogTitle>
            <DialogDescription className="text-xs">
              Pilih dokter rekanan yang akan ditunjuk sebagai Lead Doctor (Penanggung Jawab Fasyankes) baru.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-2">
              {doctors
                .filter((d) => !d.isLeadDoctor)
                .map((d) => (
                  <div
                    key={d.id}
                    onClick={() => setSelectedNewLeadId(d.id)}
                    className={`p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                      selectedNewLeadId === d.id
                        ? 'border-primary bg-primary/5 font-medium'
                        : 'border-border hover:bg-muted/40'
                    }`}
                  >
                    <p className="font-semibold">{d.fullName}</p>
                    <p className="text-muted-foreground text-[11px]">SIP: {d.licenseNumber}</p>
                  </div>
                ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsHandoverOpen(false)}>
              Batal
            </Button>
            <Button
              size="sm"
              onClick={handleHandover}
              disabled={!selectedNewLeadId || handoverMutation.isPending}
            >
              {handoverMutation.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" /> : null}
              Konfirmasi Handover
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
