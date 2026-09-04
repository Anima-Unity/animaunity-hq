'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import {
  CalendarDays,
  Clock,
  Building2,
  ArrowRight,
  Camera,
  Edit3,
  Loader2,
  Stethoscope,
  Award,
  DollarSign,
  FileBadge, QrCode, Copy, Check } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  useMyDoctorProfileQuery,
  useUpdateDoctorProfileMutation,
  useUploadDoctorPhotoMutation,
} from '@/features/clinic-management/services/clinic-management.service';

export default function DoctorDashboardPage() {
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const handleCopyDoctorId = () => {
    if (doctorProfile?.id) {
      navigator.clipboard.writeText(doctorProfile.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };
  const { data: doctorProfile, isLoading } = useMyDoctorProfileQuery();
  const updateProfileMutation = useUpdateDoctorProfileMutation();
  const uploadPhotoMutation = useUploadDoctorPhotoMutation();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Form State
  const [fullName, setFullName] = useState('');
  const [title, setTitle] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [consultationFee, setConsultationFee] = useState('');
  const [bio, setBio] = useState('');

  const openEditDialog = () => {
    if (doctorProfile) {
      setFullName(doctorProfile.fullName || '');
      setTitle(doctorProfile.title || '');
      setSpecialization(doctorProfile.specialization || '');
      setConsultationFee(doctorProfile.consultationFee || '');
      setBio(doctorProfile.bio || '');
    }
    setIsEditModalOpen(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfileMutation.mutateAsync({
        fullName,
        title,
        specialization,
        consultationFee,
        bio,
      });
      setIsEditModalOpen(false);
    } catch (err) {
      console.error('Gagal memperbarui profil:', err);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await uploadPhotoMutation.mutateAsync(file);
    } catch (err) {
      console.error('Gagal mengunggah foto profil:', err);
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner Ringkasan Profil Dokter */}
      <div className="relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm">
        {isLoading ? (
          <div className="flex h-32 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
              {/* Foto Profil & Trigger Upload */}
              <div className="relative group shrink-0">
                <Avatar className="h-24 w-24 rounded-2xl ring-2 ring-emerald-500/20 shadow-md">
                  <AvatarImage src={doctorProfile?.photoUrl || undefined} alt={doctorProfile?.fullName} />
                  <AvatarFallback className="rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 text-xl font-bold">
                    <Stethoscope className="h-10 w-10 text-emerald-600" />
                  </AvatarFallback>
                </Avatar>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadPhotoMutation.isPending}
                  aria-label="Ubah foto profil dokter"
                  className="absolute inset-0 flex items-center justify-center bg-black/45 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-medium cursor-pointer"
                >
                  {uploadPhotoMutation.isPending ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                  ) : (
                    <div className="flex flex-col items-center gap-0.5">
                      <Camera className="h-5 w-5" />
                      <span className="text-[10px]">Ubah Foto</span>
                    </div>
                  )}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>

              {/* Biodata & Badges */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    {doctorProfile?.fullName || 'drh. Dokter Hewan'}
                  </h1>
                  {doctorProfile?.title && (
                    <Badge variant="outline" className="text-xs">
                      {doctorProfile.title}
                    </Badge>
                  )}
                  <Badge
                    variant={doctorProfile?.status === 'APPROVED' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {doctorProfile?.status === 'APPROVED' ? 'SIP Terverifikasi' : 'Status Pending'}
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  {doctorProfile?.specialization && (
                    <span className="flex items-center gap-1">
                      <Award className="h-3.5 w-3.5 text-emerald-600" />
                      {doctorProfile.specialization}
                    </span>
                  )}
                  {doctorProfile?.licenseNumber && (
                    <span className="flex items-center gap-1">
                      <FileBadge className="h-3.5 w-3.5 text-emerald-600" />
                      SIP: {doctorProfile.licenseNumber}
                    </span>
                  )}
                  {doctorProfile?.consultationFee && (
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-3.5 w-3.5 text-emerald-600" />
                      {doctorProfile.consultationFee}
                    </span>
                  )}
                </div>

                <p className="text-xs text-muted-foreground line-clamp-2 max-w-xl pt-0.5">
                  {doctorProfile?.bio || 'Belum ada deskripsi profil dokter. Klik tombol Edit Profil untuk menambahkan bio dan spesialisasi.'}
                </p>
              </div>
            </div>

            {/* Aksi Edit */}
            <div className="flex items-center justify-center sm:justify-start gap-2 shrink-0 self-center md:self-start">
              <Button
                variant="outline"
                size="sm"
                onClick={openEditDialog}
                className="gap-1.5 text-xs font-medium"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit Profil
              </Button>
              {doctorProfile?.status === "APPROVED" && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsQrModalOpen(true)}
                  className="gap-1.5 text-xs font-medium border-emerald-500/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  QR Dokter
                </Button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Grid Menu Aksi Cepat Dashboard */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-emerald-100 bg-gradient-to-br from-white to-emerald-50/40 dark:from-card dark:to-card shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700 dark:text-slate-200">Janji Temu Hari Ini</CardTitle>
            <CalendarDays className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">-</div>
            <p className="text-xs text-muted-foreground mt-1">Antrean konsultasi aktif</p>
            <Button variant="link" className="p-0 h-auto text-xs text-emerald-600 mt-3">
              <Link href="/doctor/appointments" className="flex items-center gap-1">
                Buka Antrean <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700 dark:text-slate-200">Jadwal Praktik</CardTitle>
            <Clock className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">Operasional</div>
            <p className="text-xs text-muted-foreground mt-1">Atur ketersediaan hari & jam kerja</p>
            <Button variant="link" className="p-0 h-auto text-xs text-emerald-600 mt-3">
              <Link href="/doctor/schedules" className="flex items-center gap-1">
                Atur Slot Waktu <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700 dark:text-slate-200">Fasyankes & Rekanan</CardTitle>
            <Building2 className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {doctorProfile?.clinicName || 'Fasyankes'}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {doctorProfile?.isClinicVerified ? 'Klinik Terverifikasi' : 'Kelola data fasyankes'}
            </p>
            <Button variant="link" className="p-0 h-auto text-xs text-emerald-600 mt-3">
              <Link href="/doctor/clinic" className="flex items-center gap-1">
                Kelola Klinik <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Modal Dialog Edit Profil */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-md sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Profil Dokter</DialogTitle>
            <DialogDescription>
              Perbarui informasi identitas, gelar, spesialisasi, dan estimasi tarif konsultasi Anda.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveProfile} className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="fullName" className="text-xs">Nama Lengkap</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="drh. John Doe"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs">Gelar / Sebutan</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Dokter Hewan Praktisi"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="specialization" className="text-xs">Spesialisasi</Label>
                <Input
                  id="specialization"
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  placeholder="Bedah Minor, Hewan Kecil"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="consultationFee" className="text-xs">Tarif Konsultasi</Label>
                <Input
                  id="consultationFee"
                  value={consultationFee}
                  onChange={(e) => setConsultationFee(e.target.value)}
                  placeholder="Rp 75.000 - Rp 120.000"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="bio" className="text-xs">Biografi Singkat</Label>
              <Textarea
                id="bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tuliskan pengalaman klinis, fokus penanganan, atau catatan bagi pemilik hewan..."
              />
            </div>

            <DialogFooter className="pt-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditModalOpen(false)}
                disabled={updateProfileMutation.isPending}
              >
                Batal
              </Button>
              <Button type="submit" disabled={updateProfileMutation.isPending}>
                {updateProfileMutation.isPending && (
                  <Loader2 className="h-4 w-4 animate-spin mr-1.5" />
                )}
                Simpan Perubahan
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* MODAL QR CODE DOKTER TERVERIFIKASI */}
      <Dialog open={isQrModalOpen} onOpenChange={setIsQrModalOpen}>
        <DialogContent className="max-w-xs sm:max-w-sm text-center p-6">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center justify-center gap-2">
              <QrCode className="w-5 h-5 text-emerald-600" />
              QR Identitas Dokter
            </DialogTitle>
            <DialogDescription className="text-xs">
              Tunjukkan barcode ini kepada admin klinik fasyankes untuk ditambahkan sebagai dokter rekanan.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col items-center justify-center gap-4 py-4">
            <div className="p-4 bg-white rounded-2xl shadow-inner border border-border/80 flex items-center justify-center">
              <QRCodeSVG
                value={doctorProfile?.id || ""}
                size={180}
                level="H"
                includeMargin={false}
              />
            </div>

            <div className="text-center space-y-1">
              <p className="font-semibold text-sm text-foreground">
                {doctorProfile?.title ? `${doctorProfile.title} ` : ""}
                {doctorProfile?.fullName}
              </p>
              <p className="text-[11px] text-muted-foreground">
                SIP: {doctorProfile?.licenseNumber || "-"}
              </p>
            </div>

            <div className="w-full space-y-2">
              <div className="flex items-center gap-1.5 p-2 rounded-lg bg-muted/50 border border-border/60 text-[11px] font-mono text-muted-foreground break-all text-left">
                <span className="flex-1 truncate">{doctorProfile?.id}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 shrink-0"
                  onClick={handleCopyDoctorId}
                  title="Salin ID"
                >
                  {copiedId ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
