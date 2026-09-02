import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface DoctorMedicalRecordItem {
  id: string;
  petId: string;
  appointmentId?: string | null;
  doctorProfileId?: string | null;
  clinicId?: string | null;
  type: 'VACCINE' | 'CHECKUP' | 'SURGERY' | 'TREATMENT' | 'OTHER';
  title: string;
  diagnosis?: string | null;
  prescription?: string | null;
  clinicName?: string | null;
  vetName?: string | null;
  recordDate: string;
  nextDueDate?: string | null;
  weightKg?: number | null;
  notes?: string | null;
  attachmentPath?: string | null;
  createdAt: string;
  petName?: string | null;
  petSpecies?: string | null;
  petBreed?: string | null;
  ownerName?: string | null;
  ownerPhone?: string | null;
}

export const useDoctorMedicalRecordsQuery = () => {
  return useQuery<DoctorMedicalRecordItem[]>({
    queryKey: ['doctor-medical-records'],
    queryFn: async () => {
      const response = await apiClient.get<DoctorMedicalRecordItem[]>('/vets/medical-records');
      return response.data;
    },
  });
};
