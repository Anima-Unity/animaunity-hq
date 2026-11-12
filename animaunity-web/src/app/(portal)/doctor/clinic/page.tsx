"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { QrScannerModal } from "@/components/ui/qr-scanner-modal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { QrCode } from "lucide-react";
import React, { useState, useRef, useSyncExternalStore } from "react";
import {
  Building2,
  Users,
  UserPlus,
  UserMinus,
  Crown,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowRightLeft,
  Camera,
  UploadCloud,
  Edit3,
  Clock,
  MapPin,
  Phone,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useMyDoctorProfileQuery,
  useClinicDoctorsQuery,
  useCreateClinicMutation,
  useAddDoctorToClinicMutation,
  useRemoveDoctorFromClinicMutation,
  useHandoverLeadDoctorMutation,
  useClinicDetailQuery,
  useUpdateClinicMutation,
  useUploadClinicLogoMutation,
  useUploadClinicBannerMutation,
} from "@/features/clinic-management/services/clinic-management.service";
import type { CreateClinicPayload } from "@/features/clinic-management/types/clinic-management.types";

function getApiErrorMessage(error: unknown, fallback: string): string {
  if (typeof error !== "object" || error === null) return fallback;

  const apiError = error as {
    message?: unknown;
    response?: { data?: { message?: unknown } };
  };

  const responseMessage = apiError.response?.data?.message;
  if (typeof responseMessage === "string" && responseMessage.trim()) {
    return responseMessage;
  }

  if (typeof apiError.message === "string" && apiError.message.trim()) {
    return apiError.message;
  }

  return fallback;
}

export default function DoctorClinicPage() {
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const { data: doctorProfile, isLoading: isProfileLoading, refetch: refetchProfile } = useMyDoctorProfileQuery();
  const clinicId = doctorProfile?.clinicId;

  const { data: clinicDetail, isLoading: isDetailLoading, refetch: refetchDetail } = useClinicDetailQuery(clinicId || undefined);
  const { data: doctors = [], isLoading: isDoctorsLoading, refetch: refetchDoctors } = useClinicDoctorsQuery(clinicId || undefined);

  const createClinicMutation = useCreateClinicMutation();
  const updateClinicMutation = useUpdateClinicMutation(clinicId || undefined);
  const uploadLogoMutation = useUploadClinicLogoMutation(clinicId || undefined);
  const uploadBannerMutation = useUploadClinicBannerMutation(clinicId || undefined);
  const addDoctorMutation = useAddDoctorToClinicMutation(clinicId || undefined);
  const removeDoctorMutation = useRemoveDoctorFromClinicMutation(clinicId || undefined);
  const handoverMutation = useHandoverLeadDoctorMutation(clinicId || undefined);

  // File Input References
  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  // Modal Edit Clinic
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    address: "",
    city: "",
    phone: "",
    operatingHours: "",
    facilities: "",
  });

  // Form State Registrasi Klinik
  const [clinicForm, setClinicForm] = useState<CreateClinicPayload>({
    name: "",
    address: "",
    city: "",
    phoneNumber: "",
    email: "",
    description: "",
    facilities: "",
    operatingHours: "08:00 - 20:00 WIB",
  });

  // Modal State Dokter Rekanan & Lead
  const [isAddDoctorOpen, setIsAddDoctorOpen] = useState(false);
  const [targetDoctorId, setTargetDoctorId] = useState("");
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isHandoverOpen, setIsHandoverOpen] = useState(false);
  const [doctorToDelete, setDoctorToDelete] = useState<{ id: string; name: string } | null>(null);
  const [selectedNewLeadId, setSelectedNewLeadId] = useState("");
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);



  const handleOpenEdit = () => {
    if (clinicDetail) {
      setEditForm({
        name: clinicDetail.name || "",
        address: clinicDetail.address || "",
        city: clinicDetail.city || "",
        phone: clinicDetail.phone || "",
        operatingHours: clinicDetail.operatingHours || "08:00 - 20:00 WIB",
        facilities: Array.isArray(clinicDetail.facilities)
          ? clinicDetail.facilities.join(", ")
          : "",
      });
    }
    setIsEditOpen(true);
  };

  const handleCreateClinic = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    createClinicMutation.mutate(
      {
        ...clinicForm,
        leadDoctorId: doctorProfile?.id,
      },
      {
        onSuccess: () => {
          setFeedback({ type: "success", message: "Fasyankes berhasil didaftarkan!" });
          refetchProfile();
        },
        onError: (err: unknown) => {
          setFeedback({
            type: "error",
            message: getApiErrorMessage(err, "Gagal mendaftarkan klinik."),
          });
        },
      }
    );
  };

  const handleUpdateClinic = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    updateClinicMutation.mutate(
      {
        name: editForm.name,
        address: editForm.address,
        city: editForm.city,
        phone: editForm.phone,
        operatingHours: editForm.operatingHours,
        facilities: editForm.facilities ? editForm.facilities.split(",").map((s) => s.trim()).filter(Boolean) : [],
      },
      {
        onSuccess: () => {
          setIsEditOpen(false);
          setFeedback({ type: "success", message: "Profil fasyankes berhasil diperbarui!" });
          refetchDetail();
        },
        onError: (err: unknown) => {
          setFeedback({
            type: "error",
            message: getApiErrorMessage(err, "Gagal memperbarui profil klinik."),
          });
        },
      }
    );
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);
    uploadLogoMutation.mutate(file, {
      onSuccess: () => {
        setFeedback({ type: "success", message: "Logo klinik berhasil diupload!" });
        refetchDetail();
      },
      onError: (err: unknown) => {
        setFeedback({
          type: "error",
          message: getApiErrorMessage(err, "Gagal upload logo."),
        });
      },
    });
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);
    uploadBannerMutation.mutate(file, {
      onSuccess: () => {
        setFeedback({ type: "success", message: "Banner cover fasyankes berhasil diupload!" });
        refetchDetail();
      },
      onError: (err: unknown) => {
        setFeedback({
          type: "error",
          message: getApiErrorMessage(err, "Gagal upload banner."),
        });
      },
    });
  };

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetDoctorId.trim()) return;
    setFeedback(null);
    addDoctorMutation.mutate(targetDoctorId.trim(), {
      onSuccess: () => {
        setIsAddDoctorOpen(false);
        setTargetDoctorId("");
        setFeedback({ type: "success", message: "Dokter rekanan berhasil ditambahkan!" });
        refetchDoctors();
      },
      onError: (err: unknown) => {
        setFeedback({
          type: "error",
          message: getApiErrorMessage(err, "Gagal menambahkan dokter."),
        });
      },
    });
  };

  const handleConfirmRemoveDoctor = () => {
    if (!doctorToDelete) return;
    setFeedback(null);
    removeDoctorMutation.mutate(doctorToDelete.id, {
      onSuccess: () => {
        setFeedback({ type: "success", message: "Dokter rekanan telah dihapus dari klinik." });
        setDoctorToDelete(null);
        refetchDoctors();
      },
      onError: (err: unknown) => {
        setFeedback({
          type: "error",
          message: getApiErrorMessage(err, "Gagal menghapus dokter rekanan."),
        });
        setDoctorToDelete(null);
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
          setIsHandoverOpen(false);
          setFeedback({ type: "success", message: "Kepemimpinan klinik berhasil dialihkan!" });
          refetchProfile();
          refetchDoctors();
        },
        onError: (err: unknown) => {
          setFeedback({
            type: "error",
            message: getApiErrorMessage(err, "Gagal mengalihkan peran Lead Doctor."),
          });
        },
      }
    );
  };

  if (!mounted || isProfileLoading || isDetailLoading) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center space-y-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Memuat informasi fasyankes...</p>
      </div>
    );
  }

  return (
    <div className="container max-w-5xl py-6 px-4 space-y-6">
      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={logoInputRef}
        className="hidden"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleLogoUpload}
      />
      <input
        type="file"
        ref={bannerInputRef}
        className="hidden"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleBannerUpload}
      />

      {feedback && (
        <div
          className={`flex items-center gap-3 rounded-lg border p-4 text-sm ${
            feedback.type === "success"
              ? "border-emerald-500/50 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-300"
              : "border-destructive/50 bg-destructive/10 text-destructive"
          }`}
        >
          {feedback.type === "success" ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <AlertCircle className="h-5 w-5 shrink-0" />}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* JIKA BELUM MEMILIKI KLINIK: TAMPILKAN FORM REGISTRASI */}
      {!clinicId ? (
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Building2 className="h-6 w-6 text-primary" />
              <CardTitle className="text-xl">Daftarkan Fasyankes Baru</CardTitle>
            </div>
            <CardDescription>
              Daftarkan fasyankes fisik Anda agar pemilik hewan dapat melakukan reservasi dan menemukan lokasi klinik di peta mobile.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateClinic} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="clinic-name">Nama Klinik / Fasyankes *</Label>
                  <Input
                    id="clinic-name"
                    required
                    placeholder="Contoh: Anima Vet Clinic Jakarta"
                    value={clinicForm.name}
                    onChange={(e) => setClinicForm({ ...clinicForm, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clinic-city">Kota / Wilayah *</Label>
                  <Input
                    id="clinic-city"
                    required
                    placeholder="Contoh: Jakarta Selatan"
                    value={clinicForm.city}
                    onChange={(e) => setClinicForm({ ...clinicForm, city: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="clinic-address">Alamat Lengkap *</Label>
                <Input
                  id="clinic-address"
                  required
                  placeholder="Jl. Fatmawati Raya No. 12, Cilandak Barat"
                  value={clinicForm.address}
                  onChange={(e) => setClinicForm({ ...clinicForm, address: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="clinic-phone">Nomor Telepon / WhatsApp *</Label>
                  <Input
                    id="clinic-phone"
                    required
                    placeholder="081234567890"
                    value={clinicForm.phoneNumber}
                    onChange={(e) => setClinicForm({ ...clinicForm, phoneNumber: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clinic-hours">Jam Operasional</Label>
                  <Input
                    id="clinic-hours"
                    placeholder="08:00 - 20:00 WIB"
                    value={clinicForm.operatingHours}
                    onChange={(e) => setClinicForm({ ...clinicForm, operatingHours: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="clinic-facilities">Fasilitas (pisahkan dengan koma)</Label>
                <Input
                  id="clinic-facilities"
                  placeholder="Rawat Inap, USG, Bedah Minor, Laboratorium Darah"
                  value={clinicForm.facilities}
                  onChange={(e) => setClinicForm({ ...clinicForm, facilities: e.target.value })}
                />
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="submit" disabled={createClinicMutation.isPending}>
                  {createClinicMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Daftarkan Fasyankes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : (
        /* JIKA SUDAH MEMILIKI KLINIK: TAMPILKAN HEADER & KONTROL LENGKAP */
        <div className="space-y-6">
          {/* ACTION BAR ATAS: SELALU TAMPIL DAN JELAS DI MOBILE MAUPUN DESKTOP */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-card border rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-emerald-600" />
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Kelola Profil Fasyankes
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={uploadBannerMutation.isPending}
                onClick={() => bannerInputRef.current?.click()}
                className="text-xs font-medium"
              >
                {uploadBannerMutation.isPending ? (
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Camera className="mr-1.5 h-3.5 w-3.5 text-emerald-600" />
                )}
                Upload Banner
              </Button>

              <Button
                size="sm"
                variant="outline"
                disabled={uploadLogoMutation.isPending}
                onClick={() => logoInputRef.current?.click()}
                className="text-xs font-medium"
              >
                {uploadLogoMutation.isPending ? (
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                ) : (
                  <ImageIcon className="mr-1.5 h-3.5 w-3.5 text-emerald-600" />
                )}
                Upload Logo
              </Button>

              <Button
                size="sm"
                onClick={handleOpenEdit}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium"
              >
                <Edit3 className="mr-1.5 h-3.5 w-3.5" />
                Edit Detail
              </Button>
            </div>
          </div>

          {/* BANNER COVER & DETAIL KLINIK */}
          <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="relative h-44 sm:h-52 w-full bg-slate-900 overflow-hidden">
              {clinicDetail?.bannerUrl ? (
                <img
                  src={clinicDetail.bannerUrl}
                  alt="Banner Klinik"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-r from-emerald-950 to-slate-900 text-slate-300 p-4 text-center">
                  <UploadCloud className="h-10 w-10 stroke-1 mb-2 text-emerald-400" />
                  <p className="text-xs font-medium text-slate-200">Belum ada cover banner fasyankes</p>
                  <p className="text-[11px] text-slate-400 mt-1">Klik tombol &quot;Upload Banner&quot; di atas untuk memilih foto sampul landscape</p>
                </div>
              )}
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    onClick={() => logoInputRef.current?.click()}
                    className="relative h-20 w-20 rounded-2xl border-2 border-emerald-500/30 bg-slate-50 dark:bg-slate-800 overflow-hidden shadow shrink-0 flex items-center justify-center cursor-pointer group"
                    title="Klik untuk ganti logo"
                  >
                    {clinicDetail?.imageUrl ? (
                      <img
                        src={clinicDetail.imageUrl}
                        alt="Logo Klinik"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Building2 className="h-10 w-10 text-emerald-600" />
                    )}
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white">
                      <Camera className="h-4 w-4" />
                      <span className="text-[9px]">Ubah</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                        {clinicDetail?.name || doctorProfile.clinicName || "Klinik Dokter Hewan"}
                      </h2>
                      {(() => {
                        const verified = typeof clinicDetail?.isVerified === 'boolean'
                          ? clinicDetail.isVerified
                          : Boolean(clinicDetail?.verified ?? doctorProfile?.clinicIsVerified ?? false);
                        return (
                          <Badge variant={verified ? "default" : "secondary"}>
                            {verified ? "Terverifikasi" : "Menunggu Verifikasi"}
                          </Badge>
                        );
                      })()}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground pt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                        {clinicDetail?.address || "Alamat belum diatur"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-emerald-600" />
                        {clinicDetail?.operatingHours || "08:00 - 20:00 WIB"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-emerald-600" />
                        {clinicDetail?.phone || "-"}
                      </span>
                    </div>
                  </div>
                </div>

                {doctorProfile.isLeadDoctor && (
                  <Badge className="bg-amber-600 text-white self-start sm:self-center">
                    <Crown className="mr-1 h-3.5 w-3.5" />
                    Penanggung Jawab Fasyankes
                  </Badge>
                )}
              </div>

              {clinicDetail?.facilities && clinicDetail.facilities.length > 0 && (
                <div className="pt-2 border-t flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-medium text-muted-foreground mr-1">Fasilitas:</span>
                  {clinicDetail.facilities.map((f: string, idx: number) => (
                    <Badge key={idx} variant="outline" className="text-[11px] font-normal">
                      {f}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* DAFTAR DOKTER PRAKTIK */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Dokter Rekanan Praktik</CardTitle>
                </div>
                <CardDescription className="text-xs">
                  Daftar dokter hewan berlisensi SIP yang melayani konsultasi di fasyankes ini.
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setIsHandoverOpen(true)}>
                  <ArrowRightLeft className="mr-1.5 h-3.5 w-3.5" />
                  Alihkan Lead
                </Button>
                <Button size="sm" onClick={() => setIsAddDoctorOpen(true)}>
                  <UserPlus className="mr-1.5 h-3.5 w-3.5" />
                  Tambah Dokter
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {isDoctorsLoading ? (
                <div className="py-6 text-center text-sm text-muted-foreground">Memuat daftar dokter...</div>
              ) : doctors.length === 0 ? (
                <div className="py-8 text-center text-sm text-muted-foreground">
                  Belum ada dokter rekanan terdaftar. Klik &quot;Tambah Dokter&quot; untuk mengundang dokter dengan Doctor ID mereka.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nama Dokter</TableHead>
                        <TableHead>Nomor SIP</TableHead>
                        <TableHead>Spesialisasi</TableHead>
                        <TableHead>Peran</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {doctors.map((doc) => (
                        <TableRow key={doc.id}>
                          <TableCell className="font-medium whitespace-nowrap">
                            <div className="flex items-center gap-2.5">
                              <Avatar className="h-7 w-7 rounded-full">
                                <AvatarImage src={doc.photoUrl || undefined} alt={doc.fullName} />
                                <AvatarFallback className="text-[10px] bg-emerald-50 text-emerald-700">
                                  {doc.fullName.slice(0, 2).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <span>
                                {doc.title ? `${doc.title} ` : ""}
                                {doc.fullName}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="whitespace-nowrap">{doc.licenseNumber}</TableCell>
                          <TableCell className="whitespace-nowrap">{doc.specialization || "-"}</TableCell>
                          <TableCell className="whitespace-nowrap">
                            {doc.isLeadDoctor ? (
                              <Badge className="bg-amber-600 text-white">Lead Doctor</Badge>
                            ) : (
                              <Badge variant="outline">Dokter Anggota</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right whitespace-nowrap">
                            {!doc.isLeadDoctor && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-destructive hover:bg-destructive/10"
                                onClick={() => setDoctorToDelete({ id: doc.id, name: doc.fullName || "Dokter ini" })}
                              >
                                <UserMinus className="h-4 w-4" />
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* MODAL EDIT INFORMASI FASYANKES */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Informasi Fasyankes</DialogTitle>
            <DialogDescription>
              Perbarui profil informasi operasional dan fasilitas fasyankes Anda.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpdateClinic} className="space-y-4 pt-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nama Klinik *</Label>
                <Input
                  id="edit-name"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-city">Kota / Wilayah *</Label>
                <Input
                  id="edit-city"
                  required
                  value={editForm.city}
                  onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-address">Alamat Lengkap *</Label>
              <Input
                id="edit-address"
                required
                value={editForm.address}
                onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-phone">Telepon / WhatsApp</Label>
                <Input
                  id="edit-phone"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-hours">Jam Operasional</Label>
                <Input
                  id="edit-hours"
                  value={editForm.operatingHours}
                  onChange={(e) => setEditForm({ ...editForm, operatingHours: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-facilities">Fasilitas (pisahkan dengan koma)</Label>
              <Input
                id="edit-facilities"
                value={editForm.facilities}
                onChange={(e) => setEditForm({ ...editForm, facilities: e.target.value })}
              />
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)}>
                Batal
              </Button>
              <Button type="submit" disabled={updateClinicMutation.isPending}>
                {updateClinicMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Simpan Perubahan
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <QrScannerModal
        open={isScannerOpen}
        onOpenChange={setIsScannerOpen}
        onScanSuccess={(scannedId) => setTargetDoctorId(scannedId)}
        title="Pindai QR Dokter Rekanan"
        description="Arahkan kamera ke QR Code Dokter atau unggah tangkapan layar untuk mengisi ID secara otomatis."
      />

      {/* ALERT DIALOG KONFIRMASI HAPUS DOKTER */}
      <AlertDialog open={!!doctorToDelete} onOpenChange={(open) => !open && setDoctorToDelete(null)}>
        <AlertDialogContent className="max-w-xs sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-base font-bold">Hapus Dokter Rekanan?</AlertDialogTitle>
            <AlertDialogDescription className="text-xs">
              Apakah Anda yakin ingin menghapus <strong className="text-foreground">{doctorToDelete?.name}</strong> dari daftar praktik klinik?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row gap-2 justify-end pt-2">
            <AlertDialogCancel className="text-xs">Batal</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground text-xs"
              onClick={handleConfirmRemoveDoctor}
              disabled={removeDoctorMutation.isPending}
            >
              {removeDoctorMutation.isPending && <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />}
              Hapus Dokter
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* MODAL TAMBAH DOKTER REKANAN */}
      <Dialog open={isAddDoctorOpen} onOpenChange={setIsAddDoctorOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah Dokter Rekanan</DialogTitle>
            <DialogDescription>
              Masukkan UUID / ID Profil Dokter yang sudah terverifikasi di sistem AnimaUnity.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddDoctor} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="target-doctor-id">Doctor Profile ID *</Label>
              <div className="flex gap-2">
                <Input
                  id="target-doctor-id"
                  required
                  placeholder="Contoh: 123e4567-e89b-12d3-a456-426614174000"
                  value={targetDoctorId}
                  onChange={(e) => setTargetDoctorId(e.target.value)}
                  className="font-mono text-xs flex-1"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="shrink-0 text-emerald-600 border-emerald-500/40 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                  onClick={() => setIsScannerOpen(true)}
                  title="Pindai QR Dokter"
                >
                  <QrCode className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddDoctorOpen(false)}>
                Batal
              </Button>
              <Button type="submit" disabled={addDoctorMutation.isPending}>
                {addDoctorMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Tambahkan
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* MODAL ALIH PERAN LEAD DOCTOR */}
      <Dialog open={isHandoverOpen} onOpenChange={setIsHandoverOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Alihkan Peran Dokter Penanggung Jawab</DialogTitle>
            <DialogDescription>
              Pilih dokter rekanan yang akan menerima mandat penuh sebagai Lead Doctor untuk fasyankes ini.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Pilih Dokter Baru</Label>
              <Select value={selectedNewLeadId} onValueChange={(val: string | null) => setSelectedNewLeadId(val ?? "")}>
                <SelectTrigger className="w-full text-xs sm:text-sm">
                  <SelectValue placeholder="-- Pilih Dokter Rekanan --" />
                </SelectTrigger>
                <SelectContent>
                  {doctors
                    .filter((d) => d.id !== clinicDetail?.leadDoctor?.id)
                    .map((d) => (
                      <SelectItem key={d.id} value={d.id} className="text-xs sm:text-sm">
                        {d.fullName} {d.licenseNumber ? `(${d.licenseNumber})` : ""}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setIsHandoverOpen(false)}>
              Batal
            </Button>
            <Button
              type="button"
              disabled={!selectedNewLeadId || handoverMutation.isPending}
              onClick={handleHandover}
            >
              {handoverMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Konfirmasi Pengalihan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
