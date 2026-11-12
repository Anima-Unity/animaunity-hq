import { useMutation, useQuery } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { apiClient } from '@/lib/api-client';

export interface DoctorScheduleDto {
  dayOfWeek: string;
  startTime: string;
  endTime: string;
}

export interface DoctorProfileResponseDto {
  id: string;
  userId: string;
  clinicId?: string | null;
  clinicName?: string | null;
  isClinicVerified: boolean;
  fullName: string;
  title?: string | null;
  licenseNumber: string;
  specialization?: string | null;
  bio?: string | null;
  photoUrl?: string | null;
  consultationFee?: string | null;
  isLeadDoctor: boolean;
  status: string; // PENDING, VERIFIED, REJECTED
  sipDocumentUrl?: string | null;
  rejectionReason?: string | null;
  schedules?: DoctorScheduleDto[];
}

export interface DoctorRegisterPayload {
  clinicId?: string;
  fullName: string;
  title?: string;
  licenseNumber: string;
  specialization?: string;
  bio?: string;
  consultationFee?: string;
  schedules?: {
    dayOfWeek: string;
    startTime: string;
    endTime: string;
  }[];
}

export function useCurrentDoctorProfileQuery() {
  return useQuery<DoctorProfileResponseDto | null>({
    queryKey: ['myDoctorProfile'],
    queryFn: async () => {
      try {
        const response = await apiClient.get('/vets/doctors/me');
        return response.data;
      } catch (err: unknown) {
        if (isAxiosError(err) && err.response?.status === 404) {
          return null;
        }
        throw err;
      }
    },
    retry: false,
  });
}

export function useRegisterDoctorMutation() {
  return useMutation({
    mutationFn: async (payload: DoctorRegisterPayload) => {
      const response = await apiClient.post('/vets/doctors/register', payload);
      return response.data;
    },
  });
}

export function useUploadSipMutation() {
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      const response = await apiClient.post('/vets/doctors/sip-document', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    },
  });
}
