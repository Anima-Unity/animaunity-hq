"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAuditLogs, AuditLogItem } from "@/features/admin-audit/services/audit.service";
import { 
  ShieldCheck, 
  RefreshCw, 
  Activity, 
  FileText, 
  UserCheck, 
  Building2, 
  LogIn, 
  Clock 
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ACTION_FILTERS = [
  { label: "Semua Aksi", value: "ALL" },
  { label: "Klinik Diverifikasi", value: "CLINIC_VERIFIED" },
  { label: "Klinik Dicabut", value: "CLINIC_UNVERIFIED" },
  { label: "SIP Disetujui", value: "DOCTOR_SIP_VERIFIED" },
  { label: "SIP Ditolak", value: "DOCTOR_SIP_REJECTED" },
  { label: "Login", value: "LOGIN" },
];

export default function AuditLogsPage() {
  const [selectedAction, setSelectedAction] = useState<string>("ALL");
  const [page, setPage] = useState<number>(0);

  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["admin-audit-logs", page, selectedAction],
    queryFn: () => getAuditLogs(page, 15, selectedAction),
  });

  const getActionBadge = (action: string) => {
    switch (action) {
      case "CLINIC_VERIFIED":
      case "DOCTOR_SIP_VERIFIED":
        return <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white"><ShieldCheck className="w-3 h-3 mr-1" /> {action}</Badge>;
      case "CLINIC_UNVERIFIED":
      case "DOCTOR_SIP_REJECTED":
        return <Badge variant="destructive">{action}</Badge>;
      case "LOGIN":
        return <Badge variant="outline" className="text-blue-600 border-blue-300"><LogIn className="w-3 h-3 mr-1" /> {action}</Badge>;
      default:
        return <Badge variant="secondary">{action}</Badge>;
    }
  };

  const getEntityIcon = (type: string | null) => {
    switch (type) {
      case "VetClinic":
        return <Building2 className="w-4 h-4 text-emerald-600 inline mr-1" />;
      case "DoctorProfile":
        return <UserCheck className="w-4 h-4 text-blue-600 inline mr-1" />;
      default:
        return <Activity className="w-4 h-4 text-gray-500 inline mr-1" />;
    }
  };

  const logs = data?.data || [];
  const meta = data?.meta;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
            <Activity className="h-6 w-6 text-emerald-600" />
            Enterprise Audit Logs
          </h1>
          <p className="text-sm text-gray-500">
            Jejak aktivitas keamanan, verifikasi fasyankes, dan mutasi data administratif.
          </p>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => refetch()} 
          disabled={isFetching}
          className="self-start md:self-auto"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isFetching ? "animate-spin" : ""}`} />
          Segarkan
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {ACTION_FILTERS.map((filter) => (
          <Button
            key={filter.value}
            variant={selectedAction === filter.value ? "default" : "outline"}
            size="sm"
            onClick={() => {
              setSelectedAction(filter.value);
              setPage(0);
            }}
            className={selectedAction === filter.value ? "bg-emerald-700 hover:bg-emerald-800" : ""}
          >
            {filter.label}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader className="p-4 border-b">
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="w-4 h-4 text-gray-600" />
            Daftar Jejak Audit ({meta?.total_elements || 0} Aktivitas)
          </CardTitle>
          <CardDescription>
            Menampilkan data mutasi sistem yang tersimpan di database audit & Redis stream.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">Waktu</TableHead>
                <TableHead className="w-[160px]">Aksi</TableHead>
                <TableHead className="w-[140px]">Target Entitas</TableHead>
                <TableHead>Rincian Mutasi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                    Memuat jejak audit...
                  </TableCell>
                </TableRow>
              ) : logs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                    Tidak ada catatan log audit yang ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                logs.map((log: AuditLogItem) => (
                  <TableRow key={log.id}>
                    <TableCell className="text-xs text-gray-500 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(log.created_at ?? "").toLocaleString("id-ID", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getActionBadge(log.action)}
                    </TableCell>
                    <TableCell className="text-xs font-mono">
                      {log.entity_type ? (
                        <span className="flex items-center">
                          {getEntityIcon(log.entity_type)}
                          {log.entity_type}
                        </span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-gray-700">
                      {log.details || <span className="text-gray-400 italic">Tanpa rincian tambahan</span>}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {meta && meta.total_pages > 1 && (
        <div className="flex items-center justify-between px-2">
          <p className="text-xs text-gray-500">
            Halaman {meta.page + 1} dari {meta.total_pages}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
            >
              Sebelumnya
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page + 1 >= meta.total_pages}
              onClick={() => setPage((p) => p + 1)}
            >
              Selanjutnya
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
