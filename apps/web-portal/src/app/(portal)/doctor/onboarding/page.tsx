"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  useCurrentDoctorProfileQuery,
  useRegisterDoctorMutation,
  useUploadSipMutation,
  DoctorRegisterPayload,
} from "@/features/doctor-onboarding/services/doctor-onboarding.service";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  FileText,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Stethoscope,
  CalendarCheck,
  Building2,
  Clock,
  XCircle,
} from "lucide-react";

const DAYS = [
  { label: "Senin", value: "MONDAY" },
  { label: "Selasa", value: "TUESDAY" },
  { label: "Rabu", value: "WEDNESDAY" },
  { label: "Kamis", value: "THURSDAY" },
  { label: "Jumat", value: "FRIDAY" },
  { label: "Sabtu", value: "SATURDAY" },
  { label: "Minggu", value: "SUNDAY" },
];

export default function DoctorOnboardingPage() {
  const router = useRouter();
  const { data: profile, isLoading, refetch } = useCurrentDoctorProfileQuery();
  const registerMutation = useRegisterDoctorMutation();
  const uploadSipMutation = useUploadSipMutation();

  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<DoctorRegisterPayload>({
    fullName: "",
    title: "drh.",
    licenseNumber: "",
    specialization: "Pemeriksaan Umum & Bedah Minor",
    bio: "",
    consultationFee: "150000",
    schedules: [
      { dayOfWeek: "MONDAY", startTime: "09:00", endTime: "17:00" },
      { dayOfWeek: "TUESDAY", startTime: "09:00", endTime: "17:00" },
      { dayOfWeek: "WEDNESDAY", startTime: "09:00", endTime: "17:00" },
      { dayOfWeek: "THURSDAY", startTime: "09:00", endTime: "17:00" },
      { dayOfWeek: "FRIDAY", startTime: "09:00", endTime: "17:00" },
    ],
  });

  const [sipFile, setSipFile] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync state dengan status profil yang sudah ada di database
  useEffect(() => {
    if (!profile) return;

    if (profile.status === "VERIFIED") {
      router.replace("/doctor/clinic");
    } else if (profile.status === "PENDING") {
      // Jika dokumen SIP belum terunggah, arahkan ke step 2. Jika sudah, ke step 3 (menunggu audit)
      if (!profile.sipDocumentUrl) {
        setStep(2);
      } else {
        setStep(3);
      }
    }
  }, [profile, router]);

  const handleTextChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleScheduleToggle = (day: string) => {
    setFormData((prev) => {
      const exists = prev.schedules?.some((s) => s.dayOfWeek === day);
      if (exists) {
        return {
          ...prev,
          schedules: prev.schedules?.filter((s) => s.dayOfWeek !== day) || [],
        };
      } else {
        return {
          ...prev,
          schedules: [
            ...(prev.schedules || []),
            { dayOfWeek: day, startTime: "09:00", endTime: "17:00" },
          ],
        };
      }
    });
  };

  const handleRegisterProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.fullName.trim() || !formData.licenseNumber.trim()) {
      setErrorMessage("Nama Lengkap dan Nomor SIP wajib diisi.");
      return;
    }

    try {
      await registerMutation.mutateAsync(formData);
      await refetch();
      setStep(2);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Gagal mendaftarkan profil dokter.";
      setErrorMessage(msg);
    }
  };

  const handleUploadSip = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!sipFile) {
      setErrorMessage("Pilih berkas fisik SIP terlebih dahulu (PDF atau Gambar Scan).");
      return;
    }

    try {
      await uploadSipMutation.mutateAsync(sipFile);
      await refetch();
      setStep(3);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Gagal mengunggah berkas SIP.";
      setErrorMessage(msg);
    }
  };

  if (!mounted || isLoading) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center space-y-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Memeriksa status pengajuan akun dokter...</p>
      </div>
    );
  }

  return (
    <div className="container max-w-3xl py-10 space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Pengajuan Profil Praktik Dokter Hewan
        </h1>
        <p className="text-sm text-muted-foreground">
          Lengkapi data profil klinis dan berkas fisik SIP Anda. Pengajuan ini akan diverifikasi oleh Admin sebelum layanan konsultasi diaktifkan.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 border-b pb-4">
        <div className={`flex items-center space-x-2 text-sm font-medium ${step >= 1 ? "text-primary" : "text-muted-foreground"}`}>
          <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-semibold ${step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            1
          </div>
          <span>Biodata & Jadwal</span>
        </div>
        <div className={`flex items-center space-x-2 text-sm font-medium ${step >= 2 ? "text-primary" : "text-muted-foreground"}`}>
          <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-semibold ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            2
          </div>
          <span>Upload Fisik SIP</span>
        </div>
        <div className={`flex items-center space-x-2 text-sm font-medium ${step === 3 ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}`}>
          <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-semibold ${step === 3 ? "bg-emerald-600 text-white" : "bg-muted text-muted-foreground"}`}>
            3
          </div>
          <span>Menunggu Audit</span>
        </div>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive text-sm">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Terjadi Kesalahan</p>
            <p>{errorMessage}</p>
          </div>
        </div>
      )}

      {profile?.status === "REJECTED" && (
        <div className="flex items-center gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive text-sm">
          <XCircle className="h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Pengajuan Ditolak</p>
            <p>{profile.rejectionReason || "Berkas SIP tidak sesuai atau tidak valid. Silakan ajukan ulang data yang benar."}</p>
          </div>
        </div>
      )}

      {step === 1 && (
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Stethoscope className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Informasi Dokter Hewan</CardTitle>
            </div>
            <CardDescription>
              Informasi ini akan tertera pada profil konsultasi Anda setelah disetujui.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegisterProfile} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2 md:col-span-1">
                  <Label htmlFor="title">Gelar / Sebutan</Label>
                  <Input
                    id="title"
                    name="title"
                    placeholder="drh."
                    value={formData.title || ""}
                    onChange={handleTextChange}
                  />
                </div>
                <div className="space-y-2 md:col-span-3">
                  <Label htmlFor="fullName">Nama Lengkap & Gelar *</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    placeholder="drh. Rina Wati, M.Si"
                    value={formData.fullName}
                    onChange={handleTextChange}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber">Nomor SIP (Surat Izin Praktik) *</Label>
                  <Input
                    id="licenseNumber"
                    name="licenseNumber"
                    placeholder="503/SIPH/2026/001"
                    value={formData.licenseNumber}
                    onChange={handleTextChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialization">Spesialisasi Klinis</Label>
                  <Input
                    id="specialization"
                    name="specialization"
                    placeholder="Hewan Kecil, Bedah Jaringan Lunak"
                    value={formData.specialization || ""}
                    onChange={handleTextChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="consultationFee">Estimasi Biaya Konsultasi (IDR)</Label>
                <Input
                  id="consultationFee"
                  name="consultationFee"
                  type="number"
                  placeholder="150000"
                  value={formData.consultationFee || ""}
                  onChange={handleTextChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Pengalaman & Profil Singkat</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  rows={3}
                  placeholder="Ceritakan latar belakang pendidikan, pengalaman penanganan satwa, dan fasyankes sebelumnya..."
                  value={formData.bio || ""}
                  onChange={handleTextChange}
                />
              </div>

              <div className="space-y-3 pt-2">
                <Label className="flex items-center space-x-2">
                  <CalendarCheck className="h-4 w-4 text-primary" />
                  <span>Jadwal Hari Praktik Tersedia</span>
                </Label>
                <div className="flex flex-wrap gap-2">
                  {DAYS.map((d) => {
                    const isSelected = formData.schedules?.some(
                      (s) => s.dayOfWeek === d.value
                    );
                    return (
                      <Button
                        key={d.value}
                        type="button"
                        variant={isSelected ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleScheduleToggle(d.value)}
                      >
                        {d.label}
                      </Button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="submit" disabled={registerMutation.isPending}>
                  {registerMutation.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Lanjut ke Dokumen SIP
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Unggah Berkas Fisik SIP</CardTitle>
            </div>
            <CardDescription>
              Dokumen fisik ini akan diverifikasi oleh Admin backoffice untuk memastikan keaslian izin praktik.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUploadSip} className="space-y-6">
              <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-lg p-8 text-center space-y-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Upload className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {sipFile ? sipFile.name : "Pilih dokumen SIP (PDF atau Gambar Scan)"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Format: .pdf, .jpg, .jpeg, .png (Maksimal 5MB)
                  </p>
                </div>
                <Input
                  id="sip-file"
                  type="file"
                  accept=".pdf,image/*"
                  className="max-w-xs mx-auto cursor-pointer"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setSipFile(e.target.files[0]);
                    }
                  }}
                />
              </div>

              <div className="flex justify-between items-center pt-2">
                {!profile && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    disabled={uploadSipMutation.isPending}
                  >
                    Kembali
                  </Button>
                )}
                <Button
                  type="submit"
                  className={profile ? "w-full" : ""}
                  disabled={!sipFile || uploadSipMutation.isPending}
                >
                  {uploadSipMutation.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Kirim Berkas SIP
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card className="border-amber-200 bg-amber-50/30 dark:bg-amber-950/10">
          <CardContent className="pt-8 pb-8 text-center space-y-4">
            <div className="mx-auto h-14 w-14 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Clock className="h-8 w-8" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Pengajuan Sedang Dalam Peninjauan
              </h2>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Profil praktisi atas nama <strong>{profile?.fullName || formData.fullName}</strong> (SIP: {profile?.licenseNumber || formData.licenseNumber}) telah terdaftar dengan status <strong>MENUNGGU AUDIT</strong>.
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Tim Administrator sedang memvalidasi data Anda. Anda tidak perlu mengirimkan formulir ulang.
              </p>
            </div>
            <div className="pt-4 flex justify-center gap-3">
              <Button
                variant="outline"
                onClick={() => refetch()}
              >
                Periksa Status Terbaru
              </Button>
              <Button
                variant="default"
                onClick={() => router.push("/doctor/clinic")}
              >
                <Building2 className="mr-2 h-4 w-4" />
                Lihat Info Fasyankes
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
