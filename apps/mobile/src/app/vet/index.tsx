import React, { useState, useRef, useMemo, useCallback } from 'react';
import { StyleSheet, View, Text, Pressable, FlatList, Linking, Platform, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';
import { useVetLocation } from '@/features/vet/hooks/useVetLocation';
import { useVets } from '@/features/vet/hooks/useVets';
import { ProcessedVetSpot, BookingSubmissionData } from '@/features/vet/types';

import { VetMapLeaflet, VetMapRef } from '@/features/vet/components/VetMapLeaflet';
import { VetHeaderSearch } from '@/features/vet/components/VetHeaderSearch';
import { VetCardItem, CARD_SPACING, SNAP_OFFSET } from '@/features/vet/components/VetCardItem';
import { VetDetailModal } from '@/features/vet/components/VetDetailModal';

export default function VetMapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const { coords, locationName, refetchLocation } = useVetLocation();
  const { clinics: processedSpots, isLoading, refetch, submitBooking } = useVets(coords);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(null);

  // Modal Detail States
  const [selectedClinicForDetail, setSelectedClinicForDetail] = useState<ProcessedVetSpot | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'info' | 'booking'>('info');

  const mapRef = useRef<VetMapRef>(null);
  const flatListRef = useRef<FlatList>(null);
  const activeIndexRef = useRef<number>(0);

  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');

  const userLocation = useMemo(() => {
    return {
      latitude: coords?.latitude ?? -6.2383,
      longitude: coords?.longitude ?? 106.9756,
      label: locationName,
    };
  }, [coords, locationName]);

  const filteredSpots = useMemo(() => {
    return processedSpots.filter((s) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        s.name.toLowerCase().includes(query) ||
        s.address.toLowerCase().includes(query) ||
        (s.tagline && s.tagline.toLowerCase().includes(query)) ||
        (s.facilities && s.facilities.some((f) => f.toLowerCase().includes(query)));

      if (!matchesSearch) return false;

      switch (selectedCategory) {
        case 'emergency':
          return s.isEmergency24h;
        case 'open_now':
          return s.isOpen;
        case 'cat_specialist':
          return s.facilities && s.facilities.some((f) => f.toLowerCase().includes('cat'));
        case 'surgery_lab':
          return s.facilities && s.facilities.some((f) => f.toLowerCase().includes('bedah') || f.toLowerCase().includes('lab'));
        case 'exotic':
          return s.name.toLowerCase().includes('exotic') || (s.facilities && s.facilities.some((f) => f.toLowerCase().includes('reptil')));
        default:
          return true;
      }
    });
  }, [processedSpots, searchQuery, selectedCategory]);

  const handleSelectSpotByIndex = useCallback(
    (index: number, shouldScrollList: boolean = true) => {
      if (index < 0 || index >= filteredSpots.length) return;
      const targetSpot = filteredSpots[index];
      if (!targetSpot) return;

      activeIndexRef.current = index;
      setSelectedSpotId(targetSpot.id);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      mapRef.current?.flyToSpot(targetSpot.latitude, targetSpot.longitude, targetSpot.id);

      if (shouldScrollList) {
        flatListRef.current?.scrollToOffset({
          offset: index * SNAP_OFFSET,
          animated: true,
        });
      }
    },
    [filteredSpots]
  );

  const handleMomentumScrollEnd = (e: any) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const targetIndex = Math.round(offsetX / SNAP_OFFSET);
    if (targetIndex !== activeIndexRef.current && targetIndex < filteredSpots.length) {
      handleSelectSpotByIndex(targetIndex, false);
    }
  };

  const handleMarkerClick = (spotId: string) => {
    const index = filteredSpots.findIndex((s) => s.id === spotId);
    if (index !== -1) {
      handleSelectSpotByIndex(index, true);
    }
  };

  const handleOpenGoogleMapsRoute = (spot: ProcessedVetSpot) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const destination = `${spot.latitude},${spot.longitude}`;
    const destinationLabel = encodeURIComponent(spot.name);

    const url = Platform.select({
      ios: `maps:0,0?q=${destinationLabel}@${destination}`,
      android: `google.navigation:q=${destination}&mode=d`,
    }) || `https://www.google.com/maps/dir/?api=1&destination=${destination}`;

    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          Linking.openURL(url);
        } else {
          Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${destination}`);
        }
      })
      .catch(() => {
        Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${destination}`);
      });
  };

  const handleWhatsApp = (spot: ProcessedVetSpot) => {
    if (!spot.whatsapp) return;
    const text = encodeURIComponent(
      `Halo ${spot.name}, saya ingin konsultasi mengenai jadwal dokter hewan via aplikasi AnimaUnity.`
    );
    Linking.openURL(`https://wa.me/${spot.whatsapp}?text=${text}`);
  };

  const handleConfirmBooking = async (data: BookingSubmissionData) => {
    if (!data.petId) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        type: 'warning',
        title: 'PILIH HEWAN',
        message: 'Mohon pilih hewan peliharaan Anda sebelum melanjutkan.',
        buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
      });
      return;
    }

    const [startRaw, endRaw] = data.timeSlot.split('-').map((s) => s.trim());
    const startTime = startRaw || '09:00';
    const endTime = endRaw || '10:00';
    const doctorProfileId = data.doctorProfileId || data.clinic.leadDoctorId;

    if (!doctorProfileId) {
      showAlert({
        type: 'warning',
        title: 'DOKTER TIDAK TERSEDIA',
        message: 'Klinik ini belum memiliki dokter yang terhubung untuk reservasi online.',
        buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
      });
      return;
    }

    try {
      await submitBooking({
        doctorProfileId,
        petId: data.petId,
        appointmentDate: data.appointmentDate || new Date().toISOString().split('T')[0],
        startTime,
        endTime,
        notes: data.notes || `Layanan: ${data.serviceName}`,
      });

      setSelectedClinicForDetail(null);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      showAlert({
        type: 'success',
        title: 'RESERVASI BERHASIL!',
        message: `Janji temu untuk ${data.petName} di ${data.clinic.name} berhasil dijadwalkan pada sistem.`,
        buttons: [
          {
            text: 'Buka WhatsApp Klinik',
            variant: 'primary',
            onPress: () => {
              hideAlert();
              if (data.clinic.whatsapp) {
                const waMsg = encodeURIComponent(
                  `Halo ${data.clinic.name}, saya telah membuat janji temu via AnimaUnity:\n\n• Pasien: ${data.petName} (${data.petBreed || 'Peliharaan'})\n• Sesi: ${data.timeSlot}\n• Layanan: ${data.serviceName}\n• Catatan: ${data.notes || '-'}`
                );
                Linking.openURL(`https://wa.me/${data.clinic.whatsapp}?text=${waMsg}`);
              }
            },
          },
          { text: 'Selesai', variant: 'cancel', onPress: hideAlert },
        ],
      });
    } catch (err: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showAlert({
        type: 'error',
        title: 'GAGAL RESERVASI',
        message: err?.response?.data?.message || err.message || 'Terjadi kesalahan saat memproses janji temu.',
        buttons: [{ text: 'Coba Lagi', variant: 'primary', onPress: hideAlert }],
      });
    }
  };

  return (
    <View style={styles.container}>
      <VetMapLeaflet
        ref={mapRef}
        spots={filteredSpots}
        userLocation={userLocation}
        activeId={selectedSpotId || (filteredSpots[0]?.id ?? '')}
        onMarkerClick={handleMarkerClick}
      />

      <VetHeaderSearch
        locationLabel={userLocation.label}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onBack={() => router.back()}
        onRecenterGPS={() => {
          refetchLocation();
          refetch(searchQuery);
          mapRef.current?.centerToUser();
        }}
      />

      <View style={[styles.bottomCarouselWrap, { paddingBottom: insets.bottom + 14 }]}>
        {isLoading ? (
          <View style={[styles.emptyBox, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <ActivityIndicator size="small" color="#059669" />
            <Text style={[styles.emptyText, { color: textColor }]}>Memuat direktori klinik terdekat...</Text>
          </View>
        ) : filteredSpots.length === 0 ? (
          <View style={[styles.emptyBox, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <Ionicons name="search-outline" size={24} color={textSecondary} />
            <Text style={[styles.emptyText, { color: textColor }]}>
              Tidak ada klinik dengan kriteria filter tersebut.
            </Text>
            <Pressable
              onPress={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                refetch();
              }}
              style={styles.resetFilterBtn}
            >
              <Text style={styles.resetFilterText}>Reset Filter</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={filteredSpots}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={SNAP_OFFSET}
            snapToAlignment="start"
            decelerationRate="fast"
            onMomentumScrollEnd={handleMomentumScrollEnd}
            contentContainerStyle={styles.carouselContent}
            getItemLayout={(_, index) => ({
              length: SNAP_OFFSET,
              offset: SNAP_OFFSET * index,
              index,
            })}
            renderItem={({ item, index }) => (
              <VetCardItem
                item={item}
                isSelected={item.id === selectedSpotId}
                onPressCard={() => {
                  handleSelectSpotByIndex(index, true);
                  setSelectedClinicForDetail(item);
                  setModalInitialTab('info');
                }}
                onRouteGoogleMaps={() => handleOpenGoogleMapsRoute(item)}
                onWhatsApp={() => handleWhatsApp(item)}
                onBook={() => {
                  setSelectedClinicForDetail(item);
                  setModalInitialTab('booking');
                }}
              />
            )}
          />
        )}
      </View>

      <VetDetailModal
        clinic={selectedClinicForDetail}
        initialTab={modalInitialTab}
        onClose={() => setSelectedClinicForDetail(null)}
        onConfirmBooking={handleConfirmBooking}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bottomCarouselWrap: { position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 20 },
  carouselContent: { paddingHorizontal: 16, gap: CARD_SPACING },
  emptyBox: {
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  emptyText: { fontFamily: 'Medium', fontSize: 12, textAlign: 'center' },
  resetFilterBtn: { paddingHorizontal: 14, paddingVertical: 6, backgroundColor: '#059669', borderRadius: 8 },
  resetFilterText: { color: '#FFFFFF', fontFamily: 'Bold', fontSize: 11 },
});
