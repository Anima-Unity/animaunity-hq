'use client';

import { useState } from 'react';
import { Eye, ShieldCheck, Search, Filter } from 'lucide-react';
import { useDoctorVerifications } from '@/features/admin-verification/services/doctor-verify.service';
import type { DoctorVerificationItem } from '@/features/admin-verification/types/doctor-verify.types';
import { DoctorReviewModal } from '@/features/admin-verification/components/doctor-review-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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

export default function AdminDoctorsVerifyPage() {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorVerificationItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: doctors = [], isLoading } = useDoctorVerifications(statusFilter);

  // Filter pencarian nama / nomor SIP
  const filteredDoctors = doctors.filter((doc) => {
    const query = searchQuery.toLowerCase();
    return (
      doc.fullName.toLowerCase().includes(query) ||
      doc.sipNumber.toLowerCase().includes(query) ||
      doc.email.toLowerCase().includes(query)
    );
  });

  const handleOpenReview = (doctor: DoctorVerificationItem) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Verifikasi Dokter Hewan</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Tinjau legalitas SIP dan setujui dokter untuk mulai membuka reservasi janji temu.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="px-3 py-1 gap-1.5 text-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
            Total Pending: {doctors.filter((d) => !d.isVerified).length}
          </Badge>
        </div>
      </div>

      {/* Control Bar: Search & Filter */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari nama dokter, SIP, atau email..."
            className="pl-9 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-44 text-sm">
              <SelectValue placeholder="Status Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">Semua Status</SelectItem>
              <SelectItem value="PENDING">Menunggu Review</SelectItem>
              <SelectItem value="VERIFIED">Terverifikasi</SelectItem>
              <SelectItem value="REJECTED">Ditolak</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Data Table */}
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Dokter</TableHead>
              <TableHead>Nomor SIP</TableHead>
              <TableHead>Klinik / Praktik</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                  Memuat data pendaftaran dokter...
                </TableCell>
              </TableRow>
            ) : filteredDoctors.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                  Tidak ada data pendaftaran dokter yang sesuai filter.
                </TableCell>
              </TableRow>
            ) : (
              filteredDoctors.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{doc.fullName}</p>
                      <p className="text-xs text-muted-foreground">{doc.email}</p>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{doc.sipNumber}</TableCell>
                  <TableCell className="text-sm">{doc.clinicName || 'Praktik Mandiri'}</TableCell>
                  <TableCell>
                    {doc.isVerified ? (
                      <Badge variant="default">Verified</Badge>
                    ) : (
                      <Badge variant="secondary">Pending Review</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenReview(doc)}
                      className="gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Review SIP
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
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
