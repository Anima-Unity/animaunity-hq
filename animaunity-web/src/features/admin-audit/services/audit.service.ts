import { apiClient } from "@/lib/api-client";

export interface AuditLogItem {
  id: string;
  user_id?: string | null;
  userId?: string | null;
  action: string;
  entity_type?: string | null;
  entityType?: string | null;
  entity_id?: string | null;
  entityId?: string | null;
  details?: string | null;
  ip_address?: string | null;
  ipAddress?: string | null;
  created_at?: string;
  createdAt?: string;
}

export interface AuditLogResponse {
  data: AuditLogItem[];
  meta: {
    page: number;
    size: number;
    total_elements: number;
    total_pages: number;
  };
}

export const getAuditLogs = async (page = 0, size = 15, action?: string): Promise<AuditLogResponse> => {
  const params = new URLSearchParams();
  params.append("page", page.toString());
  params.append("size", size.toString());
  if (action && action !== "ALL") {
    params.append("action", action);
  }

  // Gunakan /admin/audit karena baseURL sudah menyertakan /api/v1
  const res = await apiClient.get<AuditLogResponse>(`/admin/audit?${params.toString()}`);
  return res.data;
};
