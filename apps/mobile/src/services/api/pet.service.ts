import { api } from './client';
import { PublicMedicalRecordDto } from '@animaunity/api-client';

export const petService = {
  // ... existing services
  getMedicalSummary: async (petId: string): Promise<PublicMedicalRecordDto[]> => {
    const response = await api.get(`/pets/${petId}/medical-summary`);
    return response.data.data;
  },
};
