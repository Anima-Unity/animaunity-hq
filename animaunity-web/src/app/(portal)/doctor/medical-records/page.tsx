'use client';

import React, { useState } from 'react';
import {
  FileText,
  Search,
  Calendar,
  User,
  PawPrint,
  Pill,
  Stethoscope,
  Weight,
  Eye,
  Loader2
} from 'lucide-react';
import {
  useDoctorMedicalRecordsQuery,
  DoctorMedicalRecordItem
} from '@/features/vet/services/medical-record.service';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export default function DoctorMedicalRecordsPage() {
  const { data: records = [], isLoading, error } = useDoctorMedicalRecordsQuery();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [selectedRecord, setSelectedRecord] = useState<DoctorMedicalRecordItem | null>(null);

  const filteredRecords = records.filter((rec) => {
    const matchesType = typeFilter === 'ALL' || rec.type === typeFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      (rec.petName || '').toLowerCase().includes(q) ||
      (rec.ownerName || '').toLowerCase().includes(q) ||
      rec.title.toLowerCase().includes(q) ||
      (rec.diagnosis || '').toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'CHECKUP':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Pemeriksaan</span>;
      case 'VACCINE':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">Vaksinasi</span>;
      case 'SURGERY':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800">Operasi/Tindakan</span>;
      case 'TREATMENT':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">Pengobatan</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-100 text-zinc-800">{type}</span>;
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 flex items-center gap-2">
          <FileText className="w-6 h-6 text-primary" />
          Riwayat Rekam Medis
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Daftar diagnosis, pengobatan, dan resep yang diterbitkan dari sesi konsultasi Anda.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Cari pasien, pemilik, atau diagnosis..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          aria-label="Filter tipe rekam medis"
          className="border rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        >
          <option value="ALL">Semua Jenis Tindakan</option>
          <option value="CHECKUP">Pemeriksaan (Checkup)</option>
          <option value="VACCINE">Vaksinasi</option>
          <option value="SURGERY">Operasi</option>
          <option value="TREATMENT">Pengobatan Rutin</option>
          <option value="OTHER">Lainnya</option>
        </select>
      </div>

      {/* Table Container */}
      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center text-zinc-500 gap-2">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <span className="text-sm">Memuat rekam medis...</span>
          </div>
        ) : error ? (
          <div className="py-16 text-center text-red-500 text-sm">
            Gagal mengambil riwayat rekam medis. Periksa koneksi backend.
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="py-16 flex flex-col items-center justify-center text-zinc-400 gap-2">
            <FileText className="w-8 h-8 stroke-1" />
            <p className="text-sm">Belum ada rekam medis yang diterbitkan.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 border-b text-zinc-600 font-medium text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-4">Pasien</th>
                  <th className="py-3 px-4">Pemilik</th>
                  <th className="py-3 px-4">Tipe & Judul</th>
                  <th className="py-3 px-4">Diagnosa Pokok</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y text-zinc-700">
                {filteredRecords.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50/70 transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs text-zinc-600 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                        {item.recordDate}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-semibold text-zinc-900 flex items-center gap-1.5">
                        <PawPrint className="w-3.5 h-3.5 text-primary" />
                        {item.petName || 'Hewan Peliharaan'}
                      </div>
                      <div className="text-xs text-zinc-500">
                        {[item.petSpecies, item.petBreed].filter(Boolean).join(' • ') || '-'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="text-xs font-medium text-zinc-800 flex items-center gap-1">
                        <User className="w-3 h-3 text-zinc-400" />
                        {item.ownerName || '-'}
                      </div>
                      {item.ownerPhone && (
                        <div className="text-[11px] text-zinc-500">{item.ownerPhone}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2 mb-1">
                        {getTypeBadge(item.type)}
                      </div>
                      <div className="font-medium text-zinc-900 text-xs line-clamp-1">
                        {item.title}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="text-xs text-zinc-600 line-clamp-2">
                        {item.diagnosis || '-'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1 text-xs"
                        onClick={() => setSelectedRecord(item)}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Detail
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Record Dialog */}
      <Dialog open={!!selectedRecord} onOpenChange={(open) => !open && setSelectedRecord(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedRecord && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  {getTypeBadge(selectedRecord.type)}
                  <span className="text-xs text-zinc-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedRecord.recordDate}
                  </span>
                </div>
                <DialogTitle className="text-xl font-bold">{selectedRecord.title}</DialogTitle>
                <DialogDescription>
                  Diterbitkan oleh {selectedRecord.vetName || 'Dokter'} di {selectedRecord.clinicName || 'Klinik'}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-3 text-sm">
                {/* Pet & Owner Box */}
                <div className="grid grid-cols-2 gap-3 p-3 bg-zinc-50 rounded-lg border">
                  <div>
                    <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-0.5">Pasien</div>
                    <div className="font-semibold text-zinc-900 flex items-center gap-1.5">
                      <PawPrint className="w-4 h-4 text-primary" />
                      {selectedRecord.petName || 'Pasien'}
                    </div>
                    <div className="text-xs text-zinc-600 mt-0.5">
                      {[selectedRecord.petSpecies, selectedRecord.petBreed].filter(Boolean).join(' • ') || '-'}
                    </div>
                    {selectedRecord.weightKg && (
                      <div className="text-xs text-zinc-600 mt-1 flex items-center gap-1">
                        <Weight className="w-3.5 h-3.5 text-zinc-400" />
                        {selectedRecord.weightKg} kg
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-0.5">Pemilik</div>
                    <div className="font-semibold text-zinc-900 flex items-center gap-1.5">
                      <User className="w-4 h-4 text-zinc-500" />
                      {selectedRecord.ownerName || '-'}
                    </div>
                    {selectedRecord.ownerPhone && (
                      <div className="text-xs text-zinc-600 mt-0.5">
                        {selectedRecord.ownerPhone}
                      </div>
                    )}
                  </div>
                </div>

                {/* Diagnosa */}
                <div>
                  <h4 className="font-semibold text-zinc-900 flex items-center gap-1.5 mb-1 text-sm">
                    <Stethoscope className="w-4 h-4 text-primary" />
                    Hasil Diagnosis & Gejala
                  </h4>
                  <div className="bg-zinc-50 border rounded-lg p-3 text-zinc-700 whitespace-pre-line text-xs sm:text-sm">
                    {selectedRecord.diagnosis || 'Tidak ada diagnosa rinci dicatat.'}
                  </div>
                </div>

                {/* Resep & Tindakan */}
                <div>
                  <h4 className="font-semibold text-zinc-900 flex items-center gap-1.5 mb-1 text-sm">
                    <Pill className="w-4 h-4 text-emerald-600" />
                    Resep & Petunjuk Pengobatan
                  </h4>
                  <div className="bg-zinc-50 border rounded-lg p-3 text-zinc-700 whitespace-pre-line text-xs sm:text-sm">
                    {selectedRecord.prescription || 'Tidak ada resep atau obat yang diberikan.'}
                  </div>
                </div>

                {/* Catatan Tambahan & Kunjungan Berikutnya */}
                {(selectedRecord.notes || selectedRecord.nextDueDate) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {selectedRecord.notes && (
                      <div className="sm:col-span-2">
                        <span className="font-medium text-zinc-800 text-xs block mb-0.5">Catatan Khusus:</span>
                        <p className="text-xs text-zinc-600">{selectedRecord.notes}</p>
                      </div>
                    )}
                    {selectedRecord.nextDueDate && (
                      <div className="flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-2 rounded-md">
                        <Calendar className="w-4 h-4 text-amber-600" />
                        Jadwal Periksa Kembali: <strong>{selectedRecord.nextDueDate}</strong>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedRecord(null)}>
                  Tutup
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
