import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import {
  CreateClinicPayload,
  DoctorInClinic,
  DoctorScheduleItem,
  DoctorSchedulePayload,
  HandoverLeadDoctorPayload,
} from '../types/clinic-management.types';

// 1. Hook Jadwal Praktik Dokter
export function useDoctorSchedulesQuery(doctorId: string | undefined) {
  return useQuery<DoctorScheduleItem[]>({
    queryKey: ['doctor-schedules', doctorId],
    queryFn: async () => {
      if (!doctorId) return [];
      const res = await apiClient.get(`/vets/doctors/${doctorId}/schedules`);
      return res.data;
    },
    enabled: !!doctorId,
  });
}

export function useUpdateDoctorSchedulesMutation(doctorId: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (schedules: DoctorSchedulePayload[]) => {
      const res = await apiClient.put(`/vets/doctors/${doctorId}/schedules`, { schedules });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doctor-schedules', doctorId] });
    },
  });
}

// 2. Hook Daftar Dokter Rekanan di Fasyankes
export function useClinicDoctorsQuery(clinicId: string | undefined) {
  return useQuery<DoctorInClinic[]>({
    queryKey: ['clinic-doctors', clinicId],
    queryFn: async () => {
      if (!clinicId) return [];
      const res = await apiClient.get(`/vets/clinics/${clinicId}/doctors`);
      return res.data;
    },
    enabled: !!clinicId,
  });
}

// 3. Hook Tambah Dokter Rekanan (Kuota Max 2)
export function useAddDoctorToClinicMutation(clinicId: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (targetDoctorId: string) => {
      const res = await apiClient.post(`/vets/clinics/${clinicId}/doctors?doctorId=${targetDoctorId}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clinic-doctors', clinicId] });
    },
  });
}

// 4. Hook Hapus Dokter Rekanan
export function useRemoveDoctorFromClinicMutation(clinicId: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (targetDoctorId: string) => {
      const res = await apiClient.delete(`/vets/clinics/${clinicId}/doctors/${targetDoctorId}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clinic-doctors', clinicId] });
    },
  });
}

// 5. Hook Serah Terima Jabatan Lead Doctor
export function useHandoverLeadDoctorMutation(clinicId: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: HandoverLeadDoctorPayload) => {
      const res = await apiClient.patch(`/vets/clinics/${clinicId}/lead-doctor`, payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clinic-doctors', clinicId] });
    },
  });
}

// 6. Hook Pendaftaran Fasyankes Baru
export function useCreateClinicMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: CreateClinicPayload) => {
      const formatted = {
        name: payload.name,
        address: payload.address,
        city: payload.city,
        phone: payload.phoneNumber,
        latitude: payload.latitude ?? -6.2088,
        longitude: payload.longitude ?? 106.8456,
        leadDoctorId: payload.leadDoctorId,
        facilities: payload.facilities
          ? payload.facilities.split(',').map((s) => s.trim()).filter(Boolean)
          : [],
      };
      const res = await apiClient.post('/vets', formatted);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clinics'] });
    },
  });
}

// 7. Hook Profil Dokter Aktif (/doctors/me)
export function useMyDoctorProfileQuery() {
  return useQuery({
    queryKey: ['my-doctor-profile'],
    queryFn: async () => {
      const res = await apiClient.get('/vets/doctors/me');
      return res.data;
    },
  });
}
