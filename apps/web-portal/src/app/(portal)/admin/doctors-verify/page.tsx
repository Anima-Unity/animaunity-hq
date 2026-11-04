'use client';

import { useState } from 'react';
import { Eye, ShieldCheck, Search, Clock, CheckCircle2, XCircle, SearchX } from 'lucide-react';
import { useDoctorVerifications } from '@/features/admin-verification/services/doctor-verify.service';
import type { DoctorVerificationItem } from '@/features/admin-verification/types/doctor-verify.types';
import { DoctorReviewModal } from '@/features/admin-verification/components/doctor-review-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import {
  PORTAL_BTN_OUTLINE,
  PORTAL_FIELD,
  PORTAL_SURFACE,
  PortalEmptyState,
  PortalLoadingRows,
  PortalPageHeader,
  PortalStatCard,
  StatusBadge,
  initialsOf,
} from '@/components/portal/portal-ui';
import { cn } from '@/lib/utils';

function DoctorIdentity({ doc }: { doc: DoctorVerificationItem }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar className="h-10 w-10 shrink-0 ring-1 ring-emerald-100">
        <AvatarImage src={doc.photoUrl || undefined} alt="" />
        <AvatarFallback className="bg-emerald-50 text-xs font-bold text-[#083827]">
          {initialsOf(doc.fullName)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-[#0d3827]">{doc.fullName}</p>
        <p className="truncate text-xs text-neutral-500">{doc.specialization || 'Dokter Hewan Umum'}</p>
      </div>
    </div>
  );
}

const STATUS_ITEMS = [
  { value: 'ALL', label: 'Semua Status' },
  { value: 'PENDING', label: 'Menunggu Review' },
  { value: 'APPROVED', label: 'Terverifikasi' },
  { value: 'REJECTED', label: 'Ditolak' },
];

const TH = 'text-[11px] font-bold uppercase tracking-wide text-[#083827]/70';

export default function AdminDoctorsVerifyPage() {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorVerificationItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: doctors = [], isLoading } = useDoctorVerifications(statusFilter);

  // Filter pencarian nama / nomor SIP
  const filteredDoctors = doctors.filter((doc) => {
    const query = searchQuery.toLowerCase();
    const fullName = doc.fullName?.toLowerCase() || '';
    const licenseNumber = doc.licenseNumber?.toLowerCase() || '';
    const specialization = doc.specialization?.toLowerCase() || '';
    return (
      fullName.includes(query) ||
      licenseNumber.includes(query) ||
      specialization.includes(query)
    );
  });

  const handleOpenReview = (doctor: DoctorVerificationItem) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };

  const pendingCount = doctors.filter((d) => d.status === 'PENDING').length;
  const approvedCount = doctors.filter((d) => d.status === 'APPROVED').length;
  const rejectedCount = doctors.filter((d) => d.status === 'REJECTED').length;

  const renderReviewButton = (doc: DoctorVerificationItem) => (
    <Button
      variant="outline"
      size="sm"
      onClick={() => handleOpenReview(doc)}
      className={cn(PORTAL_BTN_OUTLINE, 'gap-1.5')}
      aria-label={`Review SIP ${doc.fullName}`}
    >
      <Eye className="h-3.5 w-3.5" />
      Review SIP
    </Button>
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <PortalPageHeader
        icon={ShieldCheck}
        eyebrow="Audit & Verifikasi"
        title="Verifikasi Dokter Hewan"
        description="Tinjau legalitas SIP dan setujui dokter untuk mulai membuka reservasi janji temu."
      />

      {/* Ringkasan (dihitung dari data yang sedang ditampilkan) */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <PortalStatCard icon={Clock} tone="amber" label="Menunggu Review" value={pendingCount} loading={isLoading} />
        <PortalStatCard icon={CheckCircle2} tone="emerald" label="Terverifikasi" value={approvedCount} loading={isLoading} />
        <PortalStatCard icon={XCircle} tone="rose" label="Ditolak" value={rejectedCount} loading={isLoading} />
      </div>

      {/* Control bar: pencarian & filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <Input
            aria-label="Cari dokter"
            placeholder="Cari nama dokter, SIP, atau spesialisasi..."
            className={cn(PORTAL_FIELD, 'pl-10')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Select items={STATUS_ITEMS} value={statusFilter} onValueChange={(val) => setStatusFilter(val ?? 'ALL')}>
          <SelectTrigger aria-label="Filter status" className={cn(PORTAL_FIELD, 'w-full justify-between sm:w-52')}>
            <SelectValue placeholder="Status Filter" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border border-emerald-100 bg-white shadow-lg">
            <SelectItem value="ALL">Semua Status</SelectItem>
            <SelectItem value="PENDING">Menunggu Review</SelectItem>
            <SelectItem value="APPROVED">Terverifikasi</SelectItem>
            <SelectItem value="REJECTED">Ditolak</SelectItem>
          </SelectContent>
        </Select>

        {!isLoading && (
          <p className="text-xs font-medium text-neutral-500 sm:ml-auto" aria-live="polite">
            {filteredDoctors.length} dari {doctors.length} pendaftaran
          </p>
        )}
      </div>

      {/* Daftar */}
      <div className={PORTAL_SURFACE}>
        {isLoading ? (
          <PortalLoadingRows />
        ) : filteredDoctors.length === 0 ? (
          <PortalEmptyState
            icon={SearchX}
            title="Tidak ada pendaftaran yang sesuai"
            description="Ubah kata kunci pencarian atau filter status untuk melihat data lain."
          />
        ) : (
          <>
            {/* Mobile: kartu */}
            <ul className="divide-y divide-emerald-100 xl:hidden">
              {filteredDoctors.map((doc) => (
                <li key={doc.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <DoctorIdentity doc={doc} />
                    <StatusBadge status={doc.status} />
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0 space-y-0.5 text-xs text-neutral-600">
                      <p className="font-mono">{doc.licenseNumber}</p>
                      <p className="truncate">{doc.clinicName || 'Praktik Mandiri'}</p>
                    </div>
                    {renderReviewButton(doc)}
                  </div>
                </li>
              ))}
            </ul>

            {/* Desktop: tabel */}
            <div className="hidden xl:block">
              <Table>
                <TableHeader>
                  <TableRow className="border-emerald-100 bg-emerald-50/60 hover:bg-emerald-50/60">
                    <TableHead className={TH}>Nama Dokter</TableHead>
                    <TableHead className={TH}>Nomor SIP</TableHead>
                    <TableHead className={TH}>Klinik / Praktik</TableHead>
                    <TableHead className={TH}>Status</TableHead>
                    <TableHead className={cn(TH, 'text-right')}>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDoctors.map((doc) => (
                    <TableRow key={doc.id} className="border-emerald-100 transition-colors hover:bg-emerald-50/40">
                      <TableCell><DoctorIdentity doc={doc} /></TableCell>
                      <TableCell className="font-mono text-xs text-neutral-700">{doc.licenseNumber}</TableCell>
                      <TableCell className="text-sm text-neutral-700">{doc.clinicName || 'Praktik Mandiri'}</TableCell>
                      <TableCell><StatusBadge status={doc.status} /></TableCell>
                      <TableCell className="text-right">{renderReviewButton(doc)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </div>

      {/* Modal Review */}
      <DoctorReviewModal
        doctor={selectedDoctor}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedDoctor(null);
        }}
      />
    </div>
  );
}
