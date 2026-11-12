'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  useClinicVerifications,
  useVerifyClinicMutation,
  CLINIC_VERIFICATION_KEY,
} from '@/features/admin-verification/services/doctor-verify.service';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Building2,
  CheckCircle,
  XCircle,
  Loader2,
  MapPin,
  Phone,
  Filter,
  Image as ImageIcon,
  Clock,
} from 'lucide-react';

interface ClinicVerificationItem {
  id: string;
  name: string;
  address: string;
  city: string;
  phone?: string | null;
  whatsapp?: string | null;
  imageUrl?: string | null;
  bannerUrl?: string | null;
  operatingHours?: string | null;
  facilities?: string[] | null;
  isVerified?: boolean;
  verified?: boolean;
}

export default function ClinicsVerifyPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'VERIFIED' | 'PENDING'>('ALL');
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [previewClinic, setPreviewClinic] = useState<ClinicVerificationItem | null>(null);

  const { data: rawClinics = [], isLoading, refetch } = useClinicVerifications(statusFilter);
  const verifyClinicMutation = useVerifyClinicMutation();

  const clinics = (rawClinics as ClinicVerificationItem[]).map((clinic) => ({
    ...clinic,
    isVerified: typeof clinic.isVerified === 'boolean' ? clinic.isVerified : Boolean(clinic.verified),
  }));

  const handleToggleVerify = async (clinicId: string, currentStatus: boolean) => {
    try {
      setProcessingId(clinicId);
      const nextStatus = !currentStatus;

      await verifyClinicMutation.mutateAsync({
        clinicId,
        verified: nextStatus,
      });

      await queryClient.invalidateQueries({ queryKey: CLINIC_VERIFICATION_KEY });
      await refetch();
    } catch (err) {
      console.error('Gagal memperbarui status verifikasi klinik:', err);
    } finally {
      setProcessingId(null);
    }
  };

  const filteredClinics = clinics.filter((clinic) => {
    if (statusFilter === 'VERIFIED') return clinic.isVerified;
    if (statusFilter === 'PENDING') return !clinic.isVerified;
    return true;
  });

  const verifiedCount = clinics.filter((c) => c.isVerified).length;
  const unverifiedCount = clinics.filter((c) => !c.isVerified).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Audit & Verifikasi Fasyankes Klinik</h1>
          <p className="text-sm text-muted-foreground">
            Kelola izin operasional, dokumen legalitas, serta foto dan cover banner resmi fasyankes hewan.
          </p>
        </div>

        {/* Tab Filter */}
        <div className="flex items-center gap-1.5 bg-muted p-1 rounded-lg self-start">
          <Button
            size="sm"
            variant={statusFilter === 'ALL' ? 'default' : 'ghost'}
            className="text-xs h-8 px-3"
            onClick={() => setStatusFilter('ALL')}
          >
            Semua ({clinics.length})
          </Button>
          <Button
            size="sm"
            variant={statusFilter === 'PENDING' ? 'default' : 'ghost'}
            className="text-xs h-8 px-3"
            onClick={() => setStatusFilter('PENDING')}
          >
            Belum Verifikasi ({unverifiedCount})
          </Button>
          <Button
            size="sm"
            variant={statusFilter === 'VERIFIED' ? 'default' : 'ghost'}
            className="text-xs h-8 px-3"
            onClick={() => setStatusFilter('VERIFIED')}
          >
            Terverifikasi ({verifiedCount})
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Daftar Fasyankes Terdaftar ({filteredClinics.length})</CardTitle>
            </div>
            <Badge variant="outline" className="gap-1">
              <Filter className="h-3 w-3" />
              {statusFilter}
            </Badge>
          </div>
          <CardDescription>
            Validasi keaslian tempat praktik fisik, identitas logo, kelayakan banner sampul, dan izin operasional.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex h-32 items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : filteredClinics.length === 0 ? (
            <div className="text-center py-10 text-sm text-muted-foreground">
              Tidak ada data klinik pada filter ini.
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredClinics.map((clinic) => {
                const isItemProcessing = processingId === clinic.id;

                return (
                  <div key={clinic.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      {/* Logo Thumbnail */}
                      <Avatar className="h-12 w-12 rounded-xl ring-1 ring-border/60 shrink-0">
                        <AvatarImage src={clinic.imageUrl || undefined} alt={clinic.name} />
                        <AvatarFallback className="rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 font-semibold">
                          <Building2 className="h-6 w-6" />
                        </AvatarFallback>
                      </Avatar>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-base text-foreground">{clinic.name}</span>
                          <Badge variant={clinic.isVerified ? 'default' : 'secondary'}>
                            {clinic.isVerified ? 'Terverifikasi' : 'Belum Verifikasi'}
                          </Badge>
                          {clinic.isEmergency24h && (
                            <Badge variant="destructive" className="text-[10px]">24 Jam</Badge>
                          )}
                          {clinic.bannerUrl && (
                            <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-300 dark:border-emerald-800">
                              Cover Banner Tersedia
                            </Badge>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                            {clinic.address}, {clinic.city}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                            {clinic.phone || clinic.whatsapp || '-'}
                          </span>
                        </div>

                        <div className="text-xs text-muted-foreground pt-0.5">
                          Dokter PJ: <strong className="text-foreground">{clinic.doctorInCharge}</strong> ({clinic.doctorTitle || 'Dokter Hewan'})
                          {clinic.operationalLicenseNumber && (
                            <span className="ml-2 font-mono bg-muted px-1.5 py-0.5 rounded text-[11px]">
                              Izin: {clinic.operationalLicenseNumber}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setPreviewClinic(clinic)}
                        className="text-xs font-medium"
                      >
                        <ImageIcon className="h-3.5 w-3.5 mr-1 text-muted-foreground" />
                        Foto & Banner
                      </Button>

                      <Button
                        size="sm"
                        variant={clinic.isVerified ? 'outline' : 'default'}
                        disabled={isItemProcessing}
                        onClick={() => handleToggleVerify(clinic.id, clinic.isVerified)}
                        className="text-xs font-medium"
                      >
                        {isItemProcessing ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-1" />
                        ) : clinic.isVerified ? (
                          <>
                            <XCircle className="h-4 w-4 mr-1 text-destructive" />
                            Cabut Izin
                          </>
                        ) : (
                          <>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Verifikasi Resmi
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modal Preview Media Fasyankes */}
      <Dialog open={!!previewClinic} onOpenChange={(open) => !open && setPreviewClinic(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-emerald-600" />
              <span>Media & Banner: {previewClinic?.name}</span>
            </DialogTitle>
            <DialogDescription>
              Tinjau foto profil tempat praktik dan banner sampul landscape yang diunggah oleh fasyankes.
            </DialogDescription>
          </DialogHeader>

          {previewClinic && (
            <div className="space-y-4 pt-2">
              {/* Preview Banner */}
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-muted-foreground">Banner Sampul Fasyankes</span>
                <div className="relative h-48 w-full overflow-hidden rounded-xl border bg-slate-900">
                  {previewClinic.bannerUrl ? (
                    <img
                      src={previewClinic.bannerUrl}
                      alt="Banner Fasyankes"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-slate-400">
                      <ImageIcon className="h-8 w-8 stroke-1 mb-1" />
                      <span className="text-xs">Fasyankes belum mengunggah banner cover</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Detail Singkat & Logo */}
              <div className="flex items-start gap-4 p-3 rounded-xl bg-muted/40 border border-border/50">
                <div className="h-16 w-16 rounded-xl border bg-background overflow-hidden shrink-0 flex items-center justify-center">
                  {previewClinic.imageUrl ? (
                    <img
                      src={previewClinic.imageUrl}
                      alt="Logo"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Building2 className="h-8 w-8 text-emerald-600" />
                  )}
                </div>
                <div className="space-y-1 text-xs">
                  <p className="font-semibold text-sm text-foreground">{previewClinic.name}</p>
                  <p className="text-muted-foreground">{previewClinic.address}, {previewClinic.city}</p>
                  <div className="flex items-center gap-3 pt-1 text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {previewClinic.operatingHours || '08:00 - 20:00 WIB'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {previewClinic.phone || '-'}
                    </span>
                  </div>
                </div>
              </div>

              {previewClinic.facilities && previewClinic.facilities.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-muted-foreground">Fasilitas yang Diajukan:</span>
                  <div className="flex flex-wrap gap-1">
                    {previewClinic.facilities.map((fac: string, idx: number) => (
                      <Badge key={idx} variant="outline" className="text-[11px] font-normal">
                        {fac}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
