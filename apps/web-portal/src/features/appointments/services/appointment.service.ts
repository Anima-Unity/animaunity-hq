import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { AppointmentItem, UpdateStatusPayload } from '../types/appointment.types';

export const APPOINTMENTS_KEY = ['doctor', 'appointments'];

export function useDoctorAppointments(statusFilter?: string) {
  return useQuery<AppointmentItem[]>({
    queryKey: [...APPOINTMENTS_KEY, statusFilter],
    queryFn: async () => {
      const response = await apiClient.get<AppointmentItem[]>('/vets/appointments/me', {
        params: statusFilter && statusFilter !== 'ALL' ? { status: statusFilter } : undefined,
      });
      return response.data;
    },
  });
}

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
