import { useState, useEffect, useCallback } from 'react';
import { vetApi } from '../services/vetApi';
import type { VetClinicEntity, ProcessedVetSpot, BookingSubmissionPayload } from '../types';
import { calculateDistanceKm } from './useVetLocation';

export function useVets(coords?: { latitude: number; longitude: number } | null) {
  const [clinics, setClinics] = useState<VetClinicEntity[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchClinics = useCallback(async (search?: string, city?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await vetApi.getClinics({
        lat: coords?.latitude,
        lon: coords?.longitude,
        search,
        city,
      });
      setClinics(data);
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Gagal memuat data klinik');
    } finally {
      setIsLoading(false);
    }
  }, [coords]);

  useEffect(() => {
    fetchClinics();
  }, [fetchClinics]);

    const processedSpots: ProcessedVetSpot[] = clinics.map((spot) => {
    const userLat = coords?.latitude ?? -6.2383;
    const userLon = coords?.longitude ?? 106.9756;
    const dist = calculateDistanceKm(userLat, userLon, Number(spot.latitude), Number(spot.longitude));
    return {
      ...spot,
      isOpen: spot.isOpen ?? spot.open ?? true,
      isEmergency24h: spot.isEmergency24h ?? spot.emergency24h ?? false,
      isVerified: spot.isVerified ?? spot.verified ?? true,
      distanceStr: `${dist} km`,
      etaStr: `${Math.max(3, Math.round(dist * 3.5))} mnt`,
    };
  });


  const submitBooking = async (payload: BookingSubmissionPayload) => {
    return await vetApi.createAppointment(payload);
  };

  return {
    clinics: processedSpots,
    rawClinics: clinics,
    isLoading,
    error,
    refetch: fetchClinics,
    submitBooking,
  };
}
