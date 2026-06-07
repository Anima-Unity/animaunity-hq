// src/features/admin/types.ts

export interface UserResponse {
  id:            string;
  name:          string | null;
  email:         string;
  role:          string;
  createdAt:     string;
  deletedAt:     string | null;
  emailVerified: boolean;
}

// ✅ Meta pagination dari backend Spring Boot Page<T>
export interface PaginationMeta {
  timestamp:      string;
  version:        string;
  page:           number;   // halaman saat ini (0-indexed)
  size:           number;   // jumlah item per halaman
  total_elements: number;   // total seluruh data di DB
  total_pages:    number;   // total halaman
  last:           boolean;  // true = ini halaman terakhir
}

export interface GetUsersApiResponse {
  data: UserResponse[];
  meta: PaginationMeta;
}

export interface GetUsersParams {
  page?: number;
  size?: number;
}
