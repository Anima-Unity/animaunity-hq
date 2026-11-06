// apps/mobile/src/features/animal/hooks/usePets.ts
import { useState, useCallback, useEffect, useRef } from 'react';
import { animalApi, ImageUploadItem } from '../services/animalApi';
import { PetProfile, PetFilterParams, PetCreatePayload } from '../types';

interface UsePetsOptions extends PetFilterParams {
  isMyPetsOnly?: boolean;
}

export const usePets = (options?: UsePetsOptions) => {
  const [pets, setPets] = useState<PetProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isFetchingRef = useRef(false);

  const fetchPets = useCallback(
    async (isRefresh = false) => {
      if (isFetchingRef.current) return;
      isFetchingRef.current = true;

      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      try {
        const fetcher = options?.isMyPetsOnly
          ? animalApi.getMyPets
          : animalApi.getPets;

        const data = await fetcher({
          search: options?.search,
          status: options?.status,
          species: options?.species,
          breed: options?.breed,
          gender: options?.gender,
          size: options?.size,
          page: 0,
          sizePerPage: 50,
        });

        setPets(data.content || []);
        setError(null);
      } catch (err: any) {
        console.warn('❌ [usePets Error]:', err?.message || 'Network request failed');
        setError(err?.message || 'Gagal memuat data hewan.');
      } finally {
        isFetchingRef.current = false;
        setLoading(false);
        setRefreshing(false);
      }
    },
    [
      options?.isMyPetsOnly,
      options?.search,
      options?.status,
      options?.species,
      options?.breed,
      options?.gender,
      options?.size,
    ]
  );

  useEffect(() => {
    fetchPets(false);
  }, [fetchPets]);

  const refresh = () => {
    fetchPets(true);
  };

  const createPetWithPhotos = async (payload: PetCreatePayload, images: ImageUploadItem[] = []) => {
    const createdPet = await animalApi.createPet(payload);
    if (images.length > 0 && createdPet.id) {
      const updated = await animalApi.uploadPetPhotos(createdPet.id, images);
      setPets((prev) => [updated, ...prev]);
      return updated;
    }
    setPets((prev) => [createdPet, ...prev]);
    return createdPet;
  };

  return { pets, loading, refreshing, error, refresh, createPetWithPhotos };
};
