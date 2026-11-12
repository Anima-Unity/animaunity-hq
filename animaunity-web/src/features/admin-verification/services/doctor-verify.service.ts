import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type {
  DoctorVerificationItem,
  VerifyDoctorPayload,
  VerifyClinicPayload
} from '../types/doctor-verify.types';

export interface ClinicVerificationItem {
  id: string;
  name: string;
  address: string;
  city: string;
  phone?: string | null;
  whatsapp?: string | null;
  imageUrl?: string | null;
  bannerUrl?: string | null;
  operatingHours?: string | null;
  facilities?: string[] | null;
  doctorInCharge?: string | null;
  doctorTitle?: string | null;
  operationalLicenseNumber?: string | null;
  isEmergency24h?: boolean;
  isVerified?: boolean;
  verified?: boolean;
}

export const DOCTOR_VERIFICATION_KEY = ['admin', 'doctors', 'verification'];
export const CLINIC_VERIFICATION_KEY = ['admin', 'clinics', 'verification'];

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

export function useClinicVerifications(statusFilter?: string) {
  return useQuery<ClinicVerificationItem[]>({
    queryKey: [...CLINIC_VERIFICATION_KEY, statusFilter],
    queryFn: async () => {
      const response = await apiClient.get<ClinicVerificationItem[]>('/vets/admin/clinics', {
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

export function useVerifyClinicMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ clinicId, verified }: VerifyClinicPayload) => {
      const response = await apiClient.patch(
        `/vets/clinics/${clinicId}/verify?verified=${verified}`
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CLINIC_VERIFICATION_KEY });
    },
  });
}
