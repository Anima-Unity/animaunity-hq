// apps/mobile/src/features/animal/services/animalApi.ts
import { api } from '@/services/api/client';
import {
  PetProfile,
  PetCatalogResponse,
  PetFilterParams,
  PetCreatePayload,
  PetUpdatePayload,
  MedicalRecord,
  CreateMedicalRecordPayload,
} from '../types';

export interface ImageUploadItem {
  uri: string;
  name: string;
  type: string;
}

export const animalApi = {
  getMyPets: async (params?: PetFilterParams): Promise<PetCatalogResponse> => {
    const queryParams: Record<string, any> = {
      page: params?.page ?? 0,
      size: params?.sizePerPage ?? 50,
    };

    if (params?.search && params.search.trim().length > 0) {
      queryParams.search = params.search.trim();
    }

    if (params?.status && params.status.trim().length > 0) {
      queryParams.status = params.status.trim();
    }

    const response = await api.get('/pets/my-pets', { params: queryParams });
    const rawData = response.data;
    const payload = rawData?.data !== undefined ? rawData.data : rawData;

    if (Array.isArray(payload)) {
      return {
        content: payload,
        totalElements: payload.length,
        totalPages: 1,
        size: payload.length,
        number: 0,
      };
    }

    return {
      content: payload?.content || [],
      totalElements: payload?.totalElements || (payload?.content ? payload.content.length : 0),
      totalPages: payload?.totalPages || 1,
      size: payload?.size || 50,
      number: payload?.number || 0,
    };
  },

  getPets: async (params?: PetFilterParams): Promise<PetCatalogResponse> => {
    const queryParams: Record<string, any> = {
      page: params?.page ?? 0,
      size: params?.sizePerPage ?? 50,
    };

    if (params?.search && params.search.trim().length > 0) {
      queryParams.search = params.search.trim();
    }

    if (params?.status && params.status.trim().length > 0) {
      queryParams.status = params.status.trim();
    }

    if (params?.species && params.species.trim().length > 0) {
      queryParams.species = params.species.trim();
    }

    const response = await api.get('/pets', { params: queryParams });
    const rawData = response.data;
    const payload = rawData?.data !== undefined ? rawData.data : rawData;

    if (Array.isArray(payload)) {
      return {
        content: payload,
        totalElements: payload.length,
        totalPages: 1,
        size: payload.length,
        number: 0,
      };
    }

    return {
      content: payload?.content || [],
      totalElements: payload?.totalElements || (payload?.content ? payload.content.length : 0),
      totalPages: payload?.totalPages || 1,
      size: payload?.size || 50,
      number: payload?.number || 0,
    };
  },

  getPetById: async (id: string): Promise<PetProfile> => {
    const response = await api.get(`/pets/${id}`);
    const rawData = response.data;
    return rawData?.data !== undefined ? rawData.data : rawData;
  },

  createPet: async (payload: PetCreatePayload): Promise<PetProfile> => {
    const response = await api.post('/pets', payload);
    const rawData = response.data;
    return rawData?.data !== undefined ? rawData.data : rawData;
  },

  updatePet: async (id: string, payload: PetUpdatePayload): Promise<PetProfile> => {
    const response = await api.put(`/pets/${id}`, payload);
    const rawData = response.data;
    return rawData?.data !== undefined ? rawData.data : rawData;
  },

  deletePet: async (id: string): Promise<void> => {
    await api.delete(`/pets/${id}`);
  },

  uploadPetPhotos: async (petId: string, files: ImageUploadItem[]): Promise<PetProfile> => {
    const formData = new FormData();

    files.forEach((file) => {
      formData.append('files', {
        uri: file.uri,
        name: file.name || `photo_${Date.now()}.jpg`,
        type: file.type || 'image/jpeg',
      } as any);
    });

    const response = await api.post(`/pets/${petId}/photos`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    const rawData = response.data;
    return rawData?.data !== undefined ? rawData.data : rawData;
  },

  deletePetPhoto: async (petId: string, photoId: string): Promise<PetProfile> => {
    const response = await api.delete(`/pets/${petId}/photos/${photoId}`);
    const rawData = response.data;
    return rawData?.data !== undefined ? rawData.data : rawData;
  },

  // ── MEDICAL RECORD ENDPOINTS ──
  getMedicalRecords: async (petId: string): Promise<MedicalRecord[]> => {
    const response = await api.get(`/pets/${petId}/medical-records`);
    const rawData = response.data;
    const payload = rawData?.data !== undefined ? rawData.data : rawData;
    return Array.isArray(payload) ? payload : [];
  },

  createMedicalRecord: async (petId: string, payload: CreateMedicalRecordPayload): Promise<MedicalRecord> => {
    const response = await api.post(`/pets/${petId}/medical-records`, payload);
    const rawData = response.data;
    return rawData?.data !== undefined ? rawData.data : rawData;
  },

  deleteMedicalRecord: async (petId: string, recordId: string): Promise<void> => {
    await api.delete(`/pets/${petId}/medical-records/${recordId}`);
  },
};
