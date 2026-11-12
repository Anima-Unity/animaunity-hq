'use client';

import { useEffect, useState } from 'react';
import { isAxiosError } from 'axios';
import { CheckCircle2, XCircle, FileText, ExternalLink, Loader2, AlertCircle } from 'lucide-react';
import type { DoctorVerificationItem } from '../types/doctor-verify.types';
import { useVerifyDoctorMutation } from '../services/doctor-verify.service';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { PORTAL_BTN, StatusBadge } from '@/components/portal/portal-ui';
import { cn } from '@/lib/utils';

interface DoctorReviewModalProps {
  doctor: DoctorVerificationItem | null;
  isOpen: boolean;
  onClose: () => void;
}

function InfoItem({ label, children, mono }: { label: string; children: React.ReactNode; mono?: boolean }) {
  return (
    <div className="min-w-0">
      <p className="text-[11px] font-semibold text-neutral-500">{label}</p>
      <p className={cn('mt-0.5 break-words text-sm font-semibold text-[#0d3827]', mono && 'font-mono text-xs')}>
        {children}
      </p>
    </div>
  );
}

export function DoctorReviewModal({ doctor, isOpen, onClose }: DoctorReviewModalProps) {
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectInput, setShowRejectInput] = useState(false);
  const verifyMutation = useVerifyDoctorMutation();
  const { reset: resetVerify } = verifyMutation;

  // Bersihkan error lama saat modal dibuka untuk dokter lain
  useEffect(() => {
    resetVerify();
  }, [doctor?.id, resetVerify]);

  if (!doctor) return null;

  const isApproved = doctor.status === 'APPROVED';

  const apiError = verifyMutation.error;
  const errorMessage = verifyMutation.isError
    ? (isAxiosError<{ message?: string }>(apiError) &&
        typeof apiError.response?.data?.message === 'string'
        ? apiError.response.data.message
        : null) ||
      (isAxiosError(apiError) && apiError.response?.status
        ? `Server membalas ${apiError.response.status}.`
        : null) ||
      (apiError instanceof Error ? apiError.message : null) ||
      'Verifikasi gagal diproses.'
    : null;

  const handleApprove = () => {
    verifyMutation.mutate(
      { doctorId: doctor.id, status: 'APPROVED' },
      {
        onSuccess: () => {
          onClose();
        },
      }
    );
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) return;
    verifyMutation.mutate(
      {
        doctorId: doctor.id,
        status: 'REJECTED',
        rejectionReason: rejectionReason.trim(),
      },
      {
        onSuccess: () => {
          setShowRejectInput(false);
          setRejectionReason('');
          onClose();
        },
      }
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90dvh] max-w-2xl overflow-y-auto rounded-3xl border border-emerald-100 bg-white text-[#0d3827] shadow-2xl shadow-emerald-950/20 sm:max-w-2xl">
        <DialogHeader className="space-y-2 pr-6">
          <StatusBadge status={doctor.status} />
          <DialogTitle className="text-xl font-black tracking-tight text-[#0d3827]">
            Review Dokumen Legal Dokter
          </DialogTitle>
          <DialogDescription className="text-xs leading-relaxed text-neutral-600 sm:text-sm">
            Periksa keabsahan Surat Izin Praktik (SIP) dan kesesuaian data dokter hewan.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-1">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 sm:grid-cols-2">
            <InfoItem label="Nama Dokter">{doctor.fullName}</InfoItem>
            <InfoItem label="Nomor SIP" mono>{doctor.licenseNumber}</InfoItem>
            <InfoItem label="Spesialisasi">{doctor.specialization || 'Dokter Hewan Umum'}</InfoItem>
            <InfoItem label="Klinik / Praktik">{doctor.clinicName || 'Praktik Mandiri'}</InfoItem>
          </div>

          {doctor.status === 'REJECTED' && doctor.rejectionReason && (
            <div role="note" className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-bold">Alasan penolakan sebelumnya</p>
                <p className="mt-0.5 font-medium">{doctor.rejectionReason}</p>
              </div>
            </div>
          )}

          {/* Dokumen SIP */}
          <div className="flex flex-col gap-3 rounded-2xl border border-emerald-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-emerald-100 bg-emerald-50 text-[#14A068]">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0d3827]">Dokumen SIP Resmi</p>
                <p className="text-xs text-neutral-500">Format PDF/Gambar yang diunggah dokter</p>
              </div>
            </div>
            {doctor.sipDocumentUrl ? (
              <a
                href={doctor.sipDocumentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3.5 text-xs font-bold text-[#083827] transition-all hover:border-emerald-300 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068]/40"
              >
                Buka File <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="text-xs italic text-neutral-500">Dokumen belum diunggah</span>
            )}
          </div>

          {/* Alasan penolakan */}
          {showRejectInput && (
            <div className="space-y-2 rounded-2xl border border-rose-200 bg-rose-50/60 p-3.5">
              <label htmlFor="rejection-reason" className="text-xs font-bold text-rose-700">
                Alasan Penolakan (akan dikirim ke dokter):
              </label>
              <Textarea
                id="rejection-reason"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Contoh: Dokumen SIP buram / masa berlaku sudah habis..."
                className="min-h-24 resize-none rounded-xl border-rose-200 bg-white text-sm focus-visible:border-rose-400 focus-visible:ring-[3px] focus-visible:ring-rose-300/30"
                rows={3}
              />
              <p className="text-[11px] text-rose-700/70">Wajib diisi sebelum penolakan dapat dikirim.</p>
            </div>
          )}
          {errorMessage && (
            <div role="alert" className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-bold">Verifikasi gagal</p>
                <p className="mt-0.5 font-medium">{errorMessage}</p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 border-emerald-100 bg-emerald-50/60 sm:gap-2">
          {!showRejectInput ? (
            <>
              <Button
                variant="outline"
                onClick={() => setShowRejectInput(true)}
                disabled={verifyMutation.isPending || isApproved}
                className="h-10 rounded-xl border-rose-200 bg-white text-xs font-bold text-rose-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
              >
                <XCircle className="mr-1.5 h-4 w-4" />
                Tolak
              </Button>
              <Button
                variant="default"
                onClick={handleApprove}
                disabled={verifyMutation.isPending || isApproved}
                className={PORTAL_BTN}
              >
                {verifyMutation.isPending ? (
                  <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="mr-1.5 h-4 w-4" />
                )}
                Setujui & Verifikasi
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                onClick={() => setShowRejectInput(false)}
                disabled={verifyMutation.isPending}
                className="h-10 rounded-xl text-xs font-bold"
              >
                Batal
              </Button>
              <Button
                variant="destructive"
                onClick={handleReject}
                disabled={verifyMutation.isPending || !rejectionReason.trim()}
                className="h-10 rounded-xl text-xs font-bold"
              >
                {verifyMutation.isPending && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />}
                Kirim Penolakan
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
