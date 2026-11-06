import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { 
  AppointmentItem, 
  UpdateStatusPayload, 
  CreateMedicalRecordPayload 
} from '../types/appointment.types';

export const APPOINTMENTS_KEY = ['doctor', 'appointments'];

/**
 * Mengambil daftar appointment untuk dokter spesifik
 */
export function useDoctorAppointments(doctorId?: string) {
  return useQuery<AppointmentItem[]>({
    queryKey: [...APPOINTMENTS_KEY, doctorId],
    queryFn: async () => {
      if (!doctorId) return [];
      const response = await apiClient.get<AppointmentItem[]>(
        `/vets/doctors/${doctorId}/appointments`
      );
      return response.data;
    },
    enabled: Boolean(doctorId),
  });
}

/**
 * Mengambil daftar appointment untuk user/owner yang login
 */
export function useMyAppointments() {
  return useQuery<AppointmentItem[]>({
    queryKey: [...APPOINTMENTS_KEY, 'me'],
    queryFn: async () => {
      const response = await apiClient.get<AppointmentItem[]>('/vets/appointments/me');
      return response.data;
    },
  });
}

/**
 * Update status janji temu (CONFIRMED, CANCELLED, COMPLETED)
 */
export function useUpdateAppointmentStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ appointmentId, status }: UpdateStatusPayload) => {
      const response = await apiClient.patch(
        `/vets/appointments/${appointmentId}/status`,
        { status }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: APPOINTMENTS_KEY });
    },
  });
}

/**
 * Penerbitan rekam medis klinis pasca sesi konsultasi
 */
export function useCreateMedicalRecordMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ appointmentId, ...payload }: CreateMedicalRecordPayload) => {
      const response = await apiClient.post(
        `/vets/appointments/${appointmentId}/medical-records`,
        payload
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: APPOINTMENTS_KEY });
    },
  });
}
