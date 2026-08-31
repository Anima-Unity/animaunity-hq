import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { 
  DoctorVerificationItem, 
  VerifyDoctorPayload, 
  VerifyClinicPayload 
} from '../types/doctor-verify.types';

export const DOCTOR_VERIFICATION_KEY = ['admin', 'doctors', 'verification'];
export const CLINIC_VERIFICATION_KEY = ['admin', 'clinics', 'verification'];

/**
 * Mengambil daftar dokter hewan untuk audit admin
 */
export function useDoctorVerifications(statusFilter?: string) {
  return useQuery<DoctorVerificationItem[]>({
    queryKey: [...DOCTOR_VERIFICATION_KEY, statusFilter],
    queryFn: async () => {
      const response = await apiClient.get<DoctorVerificationItem[]>('/vets/admin/doctors', {
        params: statusFilter && statusFilter !== 'ALL' ? { status: statusFilter } : undefined,
      });
      return response.data;
    },
  });
}

/**
 * Mutasi untuk verifikasi atau penolakan SIP dokter
 */
export function useVerifyDoctorMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ doctorId, status, rejectionReason }: VerifyDoctorPayload) => {
      const response = await apiClient.patch(
        `/vets/admin/doctors/${doctorId}/verify`,
        {
          status,
          rejectionReason: status === 'REJECTED' ? rejectionReason : null,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTOR_VERIFICATION_KEY });
    },
  });
}

/**
 * Mutasi verifikasi operasional fasyankes klinik oleh admin
 */
export function useVerifyClinicMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ clinicId, verified }: VerifyClinicPayload) => {
      const response = await apiClient.patch(
        `/vets/clinics/${clinicId}/verify`,
        null,
        { params: { verified } }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CLINIC_VERIFICATION_KEY });
    },
  });
}
