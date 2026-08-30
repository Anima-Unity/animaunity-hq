import React, { useState, useRef, useMemo, useCallback } from 'react';
import { StyleSheet, View, Text, Pressable, FlatList, Linking, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';
import { useVetLocation, calculateDistanceKm } from '@/features/vet/hooks/useVetLocation';
import { MOCK_VET_REPOSITORIES } from '@/features/vet/data/mockVets';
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

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSpotId, setSelectedSpotId] = useState<string>(MOCK_VET_REPOSITORIES[0].id);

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

  const processedSpots: ProcessedVetSpot[] = useMemo(() => {
    return MOCK_VET_REPOSITORIES.map((spot) => {
      const dist = calculateDistanceKm(
        userLocation.latitude,
        userLocation.longitude,
        spot.latitude,
        spot.longitude
      );
      return {
        ...spot,
        distanceStr: `${dist} km`,
        etaStr: `${Math.max(3, Math.round(dist * 3.5))} mnt`,
      };
    });
  }, [userLocation]);

  const filteredSpots = useMemo(() => {
    return processedSpots.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.facilities.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      switch (selectedCategory) {
        case 'emergency':
          return s.isEmergency24h;
        case 'open_now':
          return s.isOpen;
        case 'cat_specialist':
          return s.facilities.some((f) => f.toLowerCase().includes('cat'));
        case 'surgery_lab':
          return s.facilities.some((f) => f.toLowerCase().includes('bedah') || f.toLowerCase().includes('lab'));
        case 'exotic':
          return s.name.toLowerCase().includes('exotic') || s.facilities.some((f) => f.toLowerCase().includes('reptil'));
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

  // Buka Rute Langsung di Google Maps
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
          // Fallback ke browser web Google Maps
          Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${destination}`);
        }
      })
      .catch(() => {
        Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${destination}`);
      });
  };

  const handleWhatsApp = (spot: ProcessedVetSpot) => {
    const text = encodeURIComponent(
      `Halo ${spot.name}, saya ingin konsultasi mengenai jadwal dokter hewan via aplikasi AnimaUnity.`
    );
    Linking.openURL(`https://wa.me/${spot.whatsapp}?text=${text}`);
  };

    const handleConfirmBooking = ({
    clinic,
    petId,
    petName,
    petBreed,
    serviceName,
    timeSlot,
    notes,
  }: BookingSubmissionData) => {
    if (!petId) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        type: 'warning',
        title: 'PILIH HEWAN',
        message: 'Mohon pilih hewan peliharaan Anda sebelum melanjutkan.',
        buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
      });
      return;
    }

    setSelectedClinicForDetail(null);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    showAlert({
      type: 'success',
      title: 'RESERVASI DIBUAT!',
      message: `Jadwal untuk ${petName} (${petBreed || 'Pasien'}) di ${clinic.name} (${timeSlot}) dengan layanan "${serviceName}" berhasil dicatat.`,
      buttons: [
        {
          text: 'Konfirmasi WhatsApp',
          variant: 'primary',
          onPress: () => {
            hideAlert();
            const waMessage = encodeURIComponent(
              `Halo ${clinic.name}, saya telah membuat reservasi via AnimaUnity:\n\n• Pasien: ${petName} (${petBreed || 'Peliharaan'})\n• Layanan: ${serviceName}\n• Sesi: ${timeSlot}\n• ID Rekam Medis: ${petId}\n• Catatan: ${notes || '-'}`
            );
            Linking.openURL(`https://wa.me/${clinic.whatsapp}?text=${waMessage}`);
          },
        },
        { text: 'Selesai', variant: 'cancel', onPress: hideAlert },
      ],
    });
  };


  return (
    <View style={styles.container}>
      {/* ── 1. MAP CANVAS COMPONENT ── */}
      <VetMapLeaflet
        ref={mapRef}
        spots={filteredSpots}
        userLocation={userLocation}
        activeId={selectedSpotId}
        onMarkerClick={handleMarkerClick}
      />

      {/* ── 2. HEADER & SEARCH COMPONENT ── */}
      <VetHeaderSearch
        locationLabel={userLocation.label}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onBack={() => router.back()}
        onRecenterGPS={() => {
          refetchLocation();
          mapRef.current?.centerToUser();
        }}
      />

      {/* ── 3. BOTTOM CAROUSEL ── */}
      <View style={[styles.bottomCarouselWrap, { paddingBottom: insets.bottom + 14 }]}>
        {filteredSpots.length === 0 ? (
          <View style={[styles.emptyBox, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <Ionicons name="search-outline" size={24} color={textSecondary} />
            <Text style={[styles.emptyText, { color: textColor }]}>
              Tidak ada klinik dengan kriteria filter tersebut.
            </Text>
            <Pressable
              onPress={() => {
                setSelectedCategory('all');
                setSearchQuery('');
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

      {/* ── 4. DETAIL & BOOKING MODAL COMPONENT ── */}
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
