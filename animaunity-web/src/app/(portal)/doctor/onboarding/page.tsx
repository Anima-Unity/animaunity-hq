"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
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
  AlertCircle,
  Loader2,
  Stethoscope,
  CalendarCheck,
  Building2,
  Clock,
  XCircle,
  Check,
  X,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

/* ════════════════════════════════════════════════════════════════
 * Logika (state, query, mutation, handler, sinkron status profil)
 * tidak diubah. Hanya lapisan UI yang mengikuti desain halaman login.
 * ════════════════════════════════════════════════════════════════ */

const DAYS = [
  { label: "Senin", value: "MONDAY" },
  { label: "Selasa", value: "TUESDAY" },
  { label: "Rabu", value: "WEDNESDAY" },
  { label: "Kamis", value: "THURSDAY" },
  { label: "Jumat", value: "FRIDAY" },
  { label: "Sabtu", value: "SATURDAY" },
  { label: "Minggu", value: "SUNDAY" },
];

const STEPS = [
  { n: 1, label: "Biodata & Jadwal" },
  { n: 2, label: "Upload Fisik SIP" },
  { n: 3, label: "Menunggu Audit" },
] as const;

const LUNA_IMAGE =
  "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/1251e1b7-e981-47d7-a692-d3cb959b471c.png";

const vars = (o: Record<string, string | number>) => o as React.CSSProperties;
const subscribeHydration = () => () => {};
const getClientHydration = () => true;
const getServerHydration = () => false;

function getErrorMessage(error: unknown, fallback: string): string {
  if (typeof error !== "object" || error === null) return fallback;
  const value = error as {
    message?: unknown;
    response?: { data?: { message?: unknown } };
  };
  const backendMessage = value.response?.data?.message;
  if (typeof backendMessage === "string" && backendMessage.length > 0) return backendMessage;
  return typeof value.message === "string" ? value.message : fallback;
}

/* CSS custom (prefix "onb-") → self-contained, sama pola dengan halaman login */
const CSS = `
.onb-wrap{--mx:50%;--my:20%}
.onb-spot{opacity:.5;transition:opacity .5s ease}
.onb-wrap[data-active='true'] .onb-spot{opacity:1}
@keyframes onb-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.onb-rv{animation:onb-in .7s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:var(--d,0ms)}
@keyframes onb-pop{from{opacity:0;transform:translateY(-6px) scale(.985)}to{opacity:1;transform:none}}
.onb-pop{animation:onb-pop .4s cubic-bezier(.2,.7,.2,1) backwards}
@keyframes onb-shake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-7px)}40%,60%{transform:translateX(7px)}}
.onb-shake{animation:onb-shake .5s cubic-bezier(.36,.07,.19,.97)}
@keyframes onb-progress{0%{transform:translateX(-100%)}100%{transform:translateX(320%)}}
.onb-progress{animation:onb-progress 1.15s ease-in-out infinite}
@keyframes onb-float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(1deg)}}
.onb-float{animation:onb-float 5s ease-in-out infinite}
@media (prefers-reduced-motion: reduce){
  .onb-rv,.onb-pop,.onb-shake,.onb-progress,.onb-float{animation:none!important}
  .onb-spot{transition:none!important}
  .onb-progress{width:100%!important}
}
`;

const SPOT_MASK =
  "radial-gradient(240px circle at var(--mx) var(--my), #000 0%, transparent 100%)";

const FIELD_BASE =
  "rounded-xl border-emerald-100 bg-white text-sm text-[#0d3827] shadow-2xs transition-all placeholder:text-neutral-400 hover:border-emerald-200 focus-visible:border-[#14A068] focus-visible:ring-[3px] focus-visible:ring-[#14A068]/15";
const INPUT_CLS = `h-11 ${FIELD_BASE}`;
const LABEL_CLS = "text-xs font-bold tracking-wide text-[#083827]/80";
const BTN_CLS =
  "group relative h-12 overflow-hidden rounded-2xl bg-[#083827] text-xs font-bold text-white shadow-lg shadow-emerald-950/20 transition-all hover:bg-[#05291c] hover:shadow-xl hover:shadow-emerald-950/25 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:opacity-90 sm:text-sm";
const BTN_OUTLINE_CLS =
  "h-12 rounded-2xl border-emerald-200 bg-white text-xs font-bold text-[#083827] transition-all hover:border-emerald-300 hover:bg-emerald-50 active:scale-[0.98] sm:text-sm";

function Field({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`space-y-2 ${className ?? ""}`}>
      <Label htmlFor={id} className={LABEL_CLS}>
        {label}
      </Label>
      {children}
    </div>
  );
}

function SectionHead({
  Icon,
  title,
  desc,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-emerald-100 bg-emerald-50 text-[#14A068]">
        <Icon className="h-5 w-5" />
      </span>
      <div className="space-y-0.5">
        <h2 className="text-base font-bold text-[#0d3827]">{title}</h2>
        <p className="text-xs leading-relaxed text-neutral-600">{desc}</p>
      </div>
    </div>
  );
}

export default function DoctorOnboardingPage() {
  const router = useRouter();
  const { data: profile, isLoading, refetch } = useCurrentDoctorProfileQuery();
  const registerMutation = useRegisterDoctorMutation();
  const uploadSipMutation = useUploadSipMutation();

  const mounted = useSyncExternalStore(subscribeHydration, getClientHydration, getServerHydration);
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

  // UI-only state & ref
  const [dragging, setDragging] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);

  const isBusy = registerMutation.isPending || uploadSipMutation.isPending;

  // Status dari server menjadi sumber step untuk pengajuan yang sudah berjalan.
  const currentStep: 1 | 2 | 3 =
    profile?.status === "PENDING" ? (profile.sipDocumentUrl ? 3 : 2) : step;

  useEffect(() => {
    if (profile?.status === "VERIFIED") router.replace("/doctor/clinic");
  }, [profile?.status, router]);

  /* Cahaya border + dot grid mengikuti kursor (tanpa re-render).
   * Dependensi mounted/isLoading: wrapper baru ada setelah loading selesai. */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const { clientX, clientY } = e;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${clientX - r.left}px`);
        el.style.setProperty("--my", `${clientY - r.top}px`);
        el.dataset.active = "true";
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.dataset.active = "false";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [mounted, isLoading]);

  /* Kartu bergetar saat ada error */
  useEffect(() => {
    if (!errorMessage) return;
    const el = shellRef.current;
    if (!el) return;
    el.classList.remove("onb-shake");
    void el.offsetWidth; // restart animasi
    el.classList.add("onb-shake");
  }, [errorMessage]);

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
    } catch (err: unknown) {
      setErrorMessage(getErrorMessage(err, "Gagal mendaftarkan profil dokter."));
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
    } catch (err: unknown) {
      setErrorMessage(getErrorMessage(err, "Gagal mengunggah berkas SIP."));
    }
  };

  if (!mounted || isLoading) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center space-y-3">
        <Loader2 className="h-8 w-8 animate-spin text-[#14A068]" />
        <p className="text-sm text-neutral-600">Memeriksa status pengajuan akun dokter...</p>
      </div>
    );
  }

  const selectedCount = formData.schedules?.length ?? 0;

  return (
    <div ref={wrapRef} data-active="false" className="onb-wrap relative isolate mx-auto w-full max-w-3xl py-4 sm:py-8">
      <style>{CSS}</style>

      {/* Orb latar */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-4 top-0 h-48 w-48 rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="absolute bottom-0 right-4 h-44 w-44 rounded-full bg-sky-200/60 blur-3xl" />
      </div>

      {/* Border bercahaya: 1px gradient yang mengikuti kursor */}
      <div
        ref={shellRef}
        aria-busy={isBusy}
        className="relative rounded-[30px] bg-emerald-100/80 p-px shadow-xl shadow-emerald-950/5"
      >
        <div
          aria-hidden
          className="onb-spot pointer-events-none absolute inset-0 rounded-[30px]"
          style={{
            background:
              "radial-gradient(360px circle at var(--mx) var(--my), rgba(20,160,104,.7), rgba(20,160,104,0) 70%)",
          }}
        />

        <Card className="relative gap-0 overflow-hidden rounded-[29px] border-0 bg-white/90 py-0 shadow-none backdrop-blur-xl">
          {isBusy && (
            <div aria-hidden className="absolute inset-x-0 top-0 z-20 h-0.5 overflow-hidden bg-emerald-100">
              <div className="onb-progress h-full w-1/3 rounded-full bg-gradient-to-r from-[#14A068] via-emerald-300 to-[#14A068]" />
            </div>
          )}

          {/* Dekorasi: dot grid dasar + dot yang menyala di bawah kursor */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(#14A068_0.75px,transparent_0.75px)] [background-size:16px_16px] opacity-15"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, #000, transparent)",
              maskImage: "linear-gradient(to bottom, #000, transparent)",
            }}
          />
          <div
            aria-hidden
            className="onb-spot pointer-events-none absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(rgba(20,160,104,.5) 1.2px, transparent 1.2px)",
              backgroundSize: "16px 16px",
              WebkitMaskImage: SPOT_MASK,
              maskImage: SPOT_MASK,
            }}
          />

          <CardHeader className="relative gap-3 bg-gradient-to-br from-[#e7f7ef]/80 via-white/0 to-transparent px-6 pb-4 pt-7 sm:px-8 sm:pt-8">
            <div
              aria-hidden
              className="onb-rv absolute right-5 top-5 sm:right-7 sm:top-7"
              style={vars({ "--d": "350ms" })}
            >
              <div className="onb-float grid h-14 w-14 place-items-center rounded-2xl border border-emerald-100 bg-white/90 shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={LUNA_IMAGE}
                  alt=""
                  draggable={false}
                  decoding="async"
                  className="h-full w-full object-contain p-1"
                />
              </div>
            </div>

            <div
              className="onb-rv inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-[11px] font-bold text-emerald-900 shadow-2xs backdrop-blur"
              style={vars({ "--d": "0ms" })}
            >
              <Stethoscope className="h-3.5 w-3.5 text-emerald-700" />
              <span className="uppercase tracking-wider">Pengajuan Praktisi</span>
            </div>

            <div className="onb-rv pr-14" style={vars({ "--d": "100ms" })}>
              <CardTitle className="font-handwriting text-3xl font-black leading-[1.05] tracking-tight text-[#0d3827] sm:text-4xl">
                Pengajuan Profil Praktik Dokter Hewan
              </CardTitle>
            </div>

            <div className="onb-rv pr-14 sm:pr-0" style={vars({ "--d": "200ms" })}>
              <CardDescription className="max-w-xl text-xs font-medium leading-relaxed text-neutral-600 sm:text-sm">
                Lengkapi data profil klinis dan berkas fisik SIP Anda. Pengajuan ini akan diverifikasi oleh Admin sebelum layanan konsultasi diaktifkan.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="relative space-y-5 px-6 pb-7 pt-3 sm:px-8 sm:pb-8">
            {/* Stepper */}
            <ol
              className="onb-rv relative grid grid-cols-3"
              style={vars({ "--d": "300ms" })}
              aria-label="Tahapan pengajuan"
            >
              <div
                aria-hidden
                className="absolute left-[16.67%] right-[16.67%] top-4 h-0.5 rounded-full bg-emerald-100"
              >
                <div
                  className="h-full rounded-full bg-[#14A068] transition-all duration-700"
                  style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
                />
              </div>
              {STEPS.map(({ n, label }) => {
                const done = currentStep > n;
                const current = currentStep === n;
                return (
                  <li
                    key={n}
                    aria-current={current ? "step" : undefined}
                    className="relative flex flex-col items-center gap-2 text-center"
                  >
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-full border-2 text-xs font-bold transition-all duration-500 ${
                        done
                          ? "border-[#14A068] bg-[#14A068] text-white"
                          : current
                            ? "border-[#083827] bg-[#083827] text-white ring-4 ring-[#14A068]/15"
                            : "border-emerald-100 bg-white text-neutral-400"
                      }`}
                    >
                      {done ? <Check className="h-4 w-4" /> : n}
                    </span>
                    <span
                      className={`text-[11px] font-bold sm:text-xs ${
                        done || current ? "text-[#083827]" : "text-neutral-400"
                      }`}
                    >
                      {label}
                    </span>
                  </li>
                );
              })}
            </ol>

            {errorMessage && (
              <div
                role="alert"
                className="onb-pop flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="flex-1 leading-snug">
                  <p className="font-semibold">Terjadi Kesalahan</p>
                  <p className="font-medium">{errorMessage}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setErrorMessage(null)}
                  aria-label="Tutup pesan kesalahan"
                  className="-m-1 grid h-6 w-6 shrink-0 place-items-center rounded-lg text-rose-500 transition-colors hover:bg-rose-100 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {profile?.status === "REJECTED" && (
              <div
                role="alert"
                className="onb-pop flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700"
              >
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="leading-snug">
                  <p className="font-semibold">Pengajuan Ditolak</p>
                  <p className="font-medium">
                    {profile.rejectionReason ||
                      "Berkas SIP tidak sesuai atau tidak valid. Silakan ajukan ulang data yang benar."}
                  </p>
                </div>
              </div>
            )}

            {/* Konten per langkah (key = step → animasi masuk saat pindah langkah) */}
            <div key={currentStep} className="onb-pop space-y-5">
              {currentStep === 1 && (
                <>
                  <SectionHead
                    Icon={Stethoscope}
                    title="Informasi Dokter Hewan"
                    desc="Informasi ini akan tertera pada profil konsultasi Anda setelah disetujui."
                  />
                  <form onSubmit={handleRegisterProfile} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                      <Field id="title" label="Gelar / Sebutan" className="md:col-span-1">
                        <Input
                          id="title"
                          name="title"
                          placeholder="drh."
                          className={INPUT_CLS}
                          value={formData.title || ""}
                          onChange={handleTextChange}
                        />
                      </Field>
                      <Field id="fullName" label="Nama Lengkap & Gelar *" className="md:col-span-3">
                        <Input
                          id="fullName"
                          name="fullName"
                          placeholder="drh. Rina Wati, M.Si"
                          className={INPUT_CLS}
                          value={formData.fullName}
                          onChange={handleTextChange}
                          required
                        />
                      </Field>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <Field id="licenseNumber" label="Nomor SIP (Surat Izin Praktik) *">
                        <Input
                          id="licenseNumber"
                          name="licenseNumber"
                          placeholder="503/SIPH/2026/001"
                          className={INPUT_CLS}
                          value={formData.licenseNumber}
                          onChange={handleTextChange}
                          required
                        />
                      </Field>
                      <Field id="specialization" label="Spesialisasi Klinis">
                        <Input
                          id="specialization"
                          name="specialization"
                          placeholder="Hewan Kecil, Bedah Jaringan Lunak"
                          className={INPUT_CLS}
                          value={formData.specialization || ""}
                          onChange={handleTextChange}
                        />
                      </Field>
                    </div>

                    <Field id="consultationFee" label="Estimasi Biaya Konsultasi (IDR)">
                      <Input
                        id="consultationFee"
                        name="consultationFee"
                        type="number"
                        placeholder="150000"
                        className={INPUT_CLS}
                        value={formData.consultationFee || ""}
                        onChange={handleTextChange}
                      />
                    </Field>

                    <Field id="bio" label="Pengalaman & Profil Singkat">
                      <Textarea
                        id="bio"
                        name="bio"
                        rows={3}
                        placeholder="Ceritakan latar belakang pendidikan, pengalaman penanganan satwa, dan fasyankes sebelumnya..."
                        className={`min-h-24 py-3 ${FIELD_BASE}`}
                        value={formData.bio || ""}
                        onChange={handleTextChange}
                      />
                    </Field>

                    <div className="space-y-3 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <Label className={`${LABEL_CLS} flex items-center gap-2`}>
                          <CalendarCheck className="h-4 w-4 text-[#14A068]" />
                          <span>Jadwal Hari Praktik Tersedia</span>
                        </Label>
                        <span className="text-[11px] font-semibold text-neutral-500">
                          {selectedCount} hari dipilih
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {DAYS.map((d) => {
                          const isSelected = formData.schedules?.some(
                            (s) => s.dayOfWeek === d.value
                          );
                          return (
                            <button
                              key={d.value}
                              type="button"
                              aria-pressed={!!isSelected}
                              onClick={() => handleScheduleToggle(d.value)}
                              className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068]/40 active:scale-95 ${
                                isSelected
                                  ? "border-[#083827] bg-[#083827] text-white shadow-sm"
                                  : "border-emerald-100 bg-white text-neutral-600 hover:border-emerald-300 hover:text-[#083827]"
                              }`}
                            >
                              {isSelected && <Check className="h-3.5 w-3.5" />}
                              {d.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <Button
                        type="submit"
                        disabled={registerMutation.isPending}
                        className={`${BTN_CLS} w-full sm:w-auto sm:px-8`}
                      >
                        {registerMutation.isPending ? (
                          <Loader2 className="relative mr-2 h-4 w-4 animate-spin" />
                        ) : null}
                        <span className="relative">Lanjut ke Dokumen SIP</span>
                        {!registerMutation.isPending && (
                          <ArrowRight className="relative ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        )}
                      </Button>
                    </div>
                  </form>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <SectionHead
                    Icon={FileText}
                    title="Unggah Berkas Fisik SIP"
                    desc="Dokumen fisik ini akan diverifikasi oleh Admin backoffice untuk memastikan keaslian izin praktik."
                  />
                  <form onSubmit={handleUploadSip} className="space-y-5">
                    <label
                      htmlFor="sip-file"
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragging(true);
                      }}
                      onDragLeave={() => setDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragging(false);
                        const file = e.dataTransfer.files?.[0];
                        if (file) setSipFile(file);
                      }}
                      className={`flex cursor-pointer flex-col items-center gap-4 rounded-2xl border-2 border-dashed p-8 text-center transition-all focus-within:ring-2 focus-within:ring-[#14A068]/40 ${
                        dragging
                          ? "border-[#14A068] bg-emerald-50"
                          : sipFile
                            ? "border-emerald-300 bg-emerald-50/60"
                            : "border-emerald-200 bg-white hover:border-[#14A068] hover:bg-emerald-50/40"
                      }`}
                    >
                      <span
                        className={`grid h-14 w-14 place-items-center rounded-2xl border transition-all duration-300 ${
                          sipFile
                            ? "border-[#14A068] bg-[#14A068] text-white"
                            : "border-emerald-100 bg-emerald-50 text-[#14A068]"
                        } ${dragging ? "scale-110" : ""}`}
                      >
                        {sipFile ? <Check className="h-6 w-6" /> : <Upload className="h-6 w-6" />}
                      </span>
                      <span className="space-y-1">
                        <span className="block break-all text-sm font-bold text-[#0d3827]">
                          {sipFile ? sipFile.name : "Pilih atau seret dokumen SIP (PDF atau Gambar Scan)"}
                        </span>
                        <span className="block text-xs text-neutral-600">
                          {sipFile
                            ? `${(sipFile.size / 1024 / 1024).toFixed(2)} MB. Klik untuk mengganti berkas.`
                            : "Format: .pdf, .jpg, .jpeg, .png (Maksimal 5MB)"}
                        </span>
                      </span>
                      <Input
                        id="sip-file"
                        type="file"
                        accept=".pdf,image/*"
                        className="sr-only"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setSipFile(e.target.files[0]);
                          }
                        }}
                      />
                    </label>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      {!profile && (
                        <Button
                          type="button"
                          variant="outline"
                          className={BTN_OUTLINE_CLS}
                          onClick={() => setStep(1)}
                          disabled={uploadSipMutation.isPending}
                        >
                          <ArrowLeft className="mr-2 h-4 w-4" />
                          Kembali
                        </Button>
                      )}
                      <Button
                        type="submit"
                        className={`${BTN_CLS} ${profile ? "w-full" : "sm:px-8"}`}
                        disabled={!sipFile || uploadSipMutation.isPending}
                      >
                        {uploadSipMutation.isPending && (
                          <Loader2 className="relative mr-2 h-4 w-4 animate-spin" />
                        )}
                        <span className="relative">Kirim Berkas SIP</span>
                      </Button>
                    </div>
                  </form>
                </>
              )}

              {currentStep === 3 && (
                <div className="space-y-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-6 text-center sm:p-8">
                  <div className="relative mx-auto grid h-16 w-16 place-items-center">
                    <span
                      aria-hidden
                      className="absolute inset-0 animate-ping rounded-full bg-amber-200/70 motion-reduce:animate-none"
                    />
                    <span className="relative grid h-16 w-16 place-items-center rounded-full border border-amber-200 bg-white text-amber-600 shadow-xs">
                      <Clock className="h-8 w-8" />
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-[#0d3827]">
                      Pengajuan Sedang Dalam Peninjauan
                    </h2>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-neutral-600">
                      Profil praktisi atas nama <strong>{profile?.fullName || formData.fullName}</strong> (SIP: {profile?.licenseNumber || formData.licenseNumber}) telah terdaftar dengan status <strong>MENUNGGU AUDIT</strong>.
                    </p>
                    <p className="mx-auto max-w-sm text-xs text-neutral-500">
                      Tim Administrator sedang memvalidasi data Anda. Anda tidak perlu mengirimkan formulir ulang.
                    </p>
                  </div>
                  <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                    <Button
                      variant="outline"
                      className={BTN_OUTLINE_CLS}
                      onClick={() => refetch()}
                    >
                      Periksa Status Terbaru
                    </Button>
                    <Button
                      variant="default"
                      className={`${BTN_CLS} sm:px-6`}
                      onClick={() => router.push("/doctor/clinic")}
                    >
                      <Building2 className="relative mr-2 h-4 w-4" />
                      <span className="relative">Lihat Info Fasyankes</span>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
