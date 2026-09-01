'use client';

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useClinicVerifications, useVerifyClinicMutation, CLINIC_VERIFICATION_KEY } from '@/features/admin-verification/services/doctor-verify.service';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building2, CheckCircle, XCircle, Loader2, MapPin, Phone, Filter } from 'lucide-react';

export default function ClinicsVerifyPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'VERIFIED' | 'PENDING'>('ALL');
  const [processingId, setProcessingId] = useState<string | null>(null);

  const { data: rawClinics = [], isLoading, refetch } = useClinicVerifications(statusFilter);
  const verifyClinicMutation = useVerifyClinicMutation();

  // Normalisasi field isVerified / verified
  const clinics = rawClinics.map((c: any) => ({
    ...c,
    isVerified: typeof c.isVerified === 'boolean' ? c.isVerified : Boolean(c.verified),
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

  const verifiedCount = clinics.filter(c => c.isVerified).length;
  const unverifiedCount = clinics.filter(c => !c.isVerified).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Audit & Verifikasi Fasyankes Klinik</h1>
          <p className="text-sm text-muted-foreground">
            Kelola izin operasional dan status verifikasi resmi fasyankes hewan.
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
              <CardTitle className="text-lg">Daftar Klinik ({filteredClinics.length})</CardTitle>
            </div>
            <Badge variant="outline" className="gap-1">
              <Filter className="h-3 w-3" />
              {statusFilter}
            </Badge>
          </div>
          <CardDescription>
            Tinjau nomor izin operasional klinik dan validasi status operasional resminya.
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
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-base">{clinic.name}</span>
                        <Badge variant={clinic.isVerified ? 'default' : 'secondary'}>
                          {clinic.isVerified ? 'Terverifikasi' : 'Belum Verifikasi'}
                        </Badge>
                        {clinic.isEmergency24h && (
                          <Badge variant="destructive" className="text-[10px]">24 Jam</Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {clinic.address}, {clinic.city}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5" />
                          {clinic.phone}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground pt-1">
                        Dokter PJ: <strong className="text-foreground">{clinic.doctorInCharge}</strong> ({clinic.doctorTitle || 'Dokter Hewan'})
                        {clinic.operationalLicenseNumber && (
                          <span className="ml-2 font-mono bg-muted px-1.5 py-0.5 rounded text-[11px]">
                            Izin: {clinic.operationalLicenseNumber}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end md:self-center">
                      <Button
                        size="sm"
                        variant={clinic.isVerified ? 'outline' : 'default'}
                        disabled={isItemProcessing}
                        onClick={() => handleToggleVerify(clinic.id, clinic.isVerified)}
                      >
                        {isItemProcessing ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-1" />
                        ) : clinic.isVerified ? (
                          <>
                            <XCircle className="h-4 w-4 mr-1 text-destructive" />
                            Cabut Verifikasi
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
    </div>
  );
}
