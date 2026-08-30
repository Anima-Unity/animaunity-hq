import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { DoctorVerificationItem, VerifyDoctorPayload } from '../types/doctor-verify.types';

export const DOCTOR_VERIFICATION_KEY = ['admin', 'doctors', 'verification'];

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

export function useVerifyDoctorMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ doctorId, status, rejectionReason }: VerifyDoctorPayload) => {
      const response = await apiClient.patch(`/vets/admin/doctors/${doctorId}/verify`, {
        status,
        rejectionReason,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTOR_VERIFICATION_KEY });
    },
  });
}
