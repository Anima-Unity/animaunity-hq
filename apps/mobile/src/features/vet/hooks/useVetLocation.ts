import { useState, useEffect, useCallback } from 'react';
import * as Location from 'expo-location';
import { UserCoordinates } from '../types';

export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Radius Bumi (KM)
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(1));
}

export function useVetLocation() {
  const [coords, setCoords] = useState<UserCoordinates | null>(null);
  const [locationName, setLocationName] = useState<string>('Mencari lokasi GPS...');
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [loading, setLoading] = useState(true);

  const requestLocation = useCallback(async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setPermissionDenied(true);
        // Fallback default jika izin ditolak
        setCoords({
          latitude: -6.2383,
          longitude: 106.9756,
          city: 'Bekasi',
          district: 'Bekasi Barat',
        });
        setLocationName('Lokasi Default (Bekasi)');
        setLoading(false);
        return;
      }

      setPermissionDenied(false);

      // Ambil posisi akurat dari hardware GPS
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const { latitude, longitude } = location.coords;

      // Reverse geocoding untuk mengambil nama kelurahan/kecamatan/kota
      const geocode = await Location.reverseGeocodeAsync({ latitude, longitude });
      let formattedName = 'Lokasi Saya';

      if (geocode && geocode.length > 0) {
        const item = geocode[0];
        const sub = item.subregion || item.district || '';
        const city = item.city || item.region || '';
        formattedName = [sub, city].filter(Boolean).join(', ') || 'Lokasi Terdeteksi';
      }

      setCoords({
        latitude,
        longitude,
        city: geocode[0]?.city ?? '',
        district: geocode[0]?.district ?? '',
      });
      setLocationName(formattedName);
    } catch {
      // Fallback aman jika GPS mati
      setCoords({
        latitude: -6.2383,
        longitude: 106.9756,
        city: 'Bekasi',
        district: 'Bekasi Barat',
      });
      setLocationName('Bekasi (GPS Offline)');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  return { coords, locationName, permissionDenied, loading, refetchLocation: requestLocation };
}
