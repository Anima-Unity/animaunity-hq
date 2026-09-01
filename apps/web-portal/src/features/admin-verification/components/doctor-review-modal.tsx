'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle, FileText, ExternalLink, Loader2 } from 'lucide-react';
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
import { Badge } from '@/components/ui/badge';

interface DoctorReviewModalProps {
  doctor: DoctorVerificationItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DoctorReviewModal({ doctor, isOpen, onClose }: DoctorReviewModalProps) {
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectInput, setShowRejectInput] = useState(false);
  const verifyMutation = useVerifyDoctorMutation();

  if (!doctor) return null;

  const isApproved = doctor.status === 'APPROVED';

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

  const getBadgeVariant = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <Badge className="bg-emerald-600 hover:bg-emerald-700">Terverifikasi</Badge>;
      case 'REJECTED':
        return <Badge variant="destructive">Ditolak</Badge>;
      default:
        return <Badge variant="secondary">Menunggu Review</Badge>;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-bold">Review Dokumen Legal Dokter</DialogTitle>
            {getBadgeVariant(doctor.status)}
          </div>
          <DialogDescription>
            Periksa keabsahan Surat Izin Praktik (SIP) dan kesesuaian data dokter hewan.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2 text-sm">
          <div className="grid grid-cols-2 gap-4 rounded-lg border p-4 bg-muted/20">
            <div>
              <p className="text-xs text-muted-foreground">Nama Dokter</p>
              <p className="font-semibold text-foreground mt-0.5">{doctor.fullName}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Nomor SIP</p>
              <p className="font-mono font-medium text-foreground mt-0.5">{doctor.licenseNumber}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Spesialisasi</p>
              <p className="text-foreground mt-0.5">{doctor.specialization || 'Dokter Hewan Umum'}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Klinik / Praktik</p>
              <p className="text-foreground mt-0.5">{doctor.clinicName || 'Praktik Mandiri'}</p>
            </div>
          </div>

          {/* Dokumen SIP Preview/Link */}
          <div className="rounded-lg border p-4 flex items-center justify-between bg-card">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <p className="font-medium text-sm">Dokumen SIP Resmi</p>
                <p className="text-xs text-muted-foreground">Format PDF/Gambar yang diunggah dokter</p>
              </div>
            </div>
            {doctor.sipDocumentUrl ? (
              <a
                href={doctor.sipDocumentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border rounded-md hover:bg-accent transition-colors"
              >
                Buka File <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="text-xs text-muted-foreground italic">Dokumen belum diunggah</span>
            )}
          </div>

          {/* Form Alasan Penolakan jika Reject diklik */}
          {showRejectInput && (
            <div className="space-y-2 p-3 border rounded-lg bg-destructive/5 border-destructive/20">
              <label className="text-xs font-semibold text-destructive">
                Alasan Penolakan (akan dikirim ke dokter):
              </label>
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Contoh: Dokumen SIP buram / masa berlaku sudah habis..."
                className="w-full text-xs p-2 rounded border bg-background text-foreground resize-none focus:outline-none focus:ring-1 focus:ring-destructive"
                rows={3}
              />
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          {!showRejectInput ? (
            <>
              <Button
                variant="destructive"
                onClick={() => setShowRejectInput(true)}
                disabled={verifyMutation.isPending || isApproved}
              >
                <XCircle className="w-4 h-4 mr-1.5" />
                Tolak
              </Button>
              <Button
                variant="default"
                onClick={handleApprove}
                disabled={verifyMutation.isPending || isApproved}
              >
                {verifyMutation.isPending ? (
                  <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 mr-1.5" />
                )}
                Setujui & Verifikasi
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setShowRejectInput(false)} disabled={verifyMutation.isPending}>
                Batal
              </Button>
              <Button
                variant="destructive"
                onClick={handleReject}
                disabled={verifyMutation.isPending || !rejectionReason.trim()}
              >
                {verifyMutation.isPending && <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />}
                Kirim Penolakan
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
