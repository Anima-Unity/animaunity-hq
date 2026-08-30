import React, { useState, useRef, useMemo, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  Dimensions,
  Platform,
  Image,
  Linking,
  Modal,
  ScrollView,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';
import { useVetLocation, calculateDistanceKm } from '@/features/vet/hooks/useVetLocation';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.82;
const CARD_SPACING = 12;
const SNAP_OFFSET = CARD_WIDTH + CARD_SPACING;

export interface VetClinicEntity {
  id: string;
  name: string;
  tagline: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  doctorInCharge: string;
  doctorTitle: string;
  rating: number;
  totalReviews: number;
  isOpen: boolean;
  isEmergency24h: boolean;
  facilities: string[];
  imageUrl: string;
  latitude: number;
  longitude: number;
  color: string;
  consultationFee: string;
  operatingHours: string;
}

const INITIAL_VET_REPOSITORIES: VetClinicEntity[] = [
  {
    id: 'spot-1',
    name: 'Klinik Satwa Sejahtera',
    tagline: 'Layanan Bedah, Laboratorium & Rawat Inap',
    address: 'Bekasi Cyber Park, Wing A No. 10',
    city: 'Bekasi Selatan',
    phone: '+6281234567890',
    whatsapp: '6281234567890',
    doctorInCharge: 'drh. Sarah Wijaya, M.Si',
    doctorTitle: 'Spesialis Bedah & Satwa Kecil',
    rating: 4.9,
    totalReviews: 148,
    isOpen: true,
    isEmergency24h: true,
    facilities: ['IGD 24 Jam', 'USG 4D', 'Rawat Inap', 'Bedah Minor/Mayor'],
    imageUrl: 'https://images.unsplash.com/photo-1584467746872-9599d073b521?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2415,
    longitude: 106.9924,
    color: '#059669',
    consultationFee: 'Rp 120.000',
    operatingHours: '08:00 - 22:00 WIB',
  },
  {
    id: 'spot-2',
    name: 'Galaxy Pet Medical Center',
    tagline: 'Spesialis Kucing & Dermatologi Hewan',
    address: 'Grand Galaxy City Blok RGB No. 12',
    city: 'Bekasi Barat',
    phone: '+6281298765432',
    whatsapp: '6281298765432',
    doctorInCharge: 'drh. Dimas Anggara',
    doctorTitle: 'Dokter Hewan Praktisi Kulit',
    rating: 4.8,
    totalReviews: 95,
    isOpen: true,
    isEmergency24h: false,
    facilities: ['Cat Friendly Clinic', 'Grooming Medis', 'Vaksinasi', 'Dental Care'],
    imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2678,
    longitude: 106.9721,
    color: '#2563EB',
    consultationFee: 'Rp 95.000',
    operatingHours: '09:00 - 21:00 WIB',
  },
  {
    id: 'spot-3',
    name: 'Summarecon Animal Hospital',
    tagline: 'Pusat Rujukan Modern & ICU Hewan',
    address: 'Emerald Commercial Blok UA-05, Summarecon',
    city: 'Bekasi Utara',
    phone: '+6281311223344',
    whatsapp: '6281311223344',
    doctorInCharge: 'drh. Hendra Kurniawan, Sp.KH',
    doctorTitle: 'Sp.KH (Spesialis Konservasi & Internis)',
    rating: 5.0,
    totalReviews: 312,
    isOpen: true,
    isEmergency24h: true,
    facilities: ['ICU & Inkubator', 'Bedah Ortopedi', 'Lab Darah Lengkap', 'Ambulans'],
    imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2234,
    longitude: 106.9989,
    color: '#7C3AED',
    consultationFee: 'Rp 175.000',
    operatingHours: 'Buka 24 Jam Nonstop',
  },
  {
    id: 'spot-4',
    name: 'Harapan Indah Exotic Care',
    tagline: 'Klinik Satwa Eksotis, Reptil & Unggas',
    address: 'Boulevard Harapan Indah No. 5',
    city: 'Medan Satria',
    phone: '+6285711224455',
    whatsapp: '6285711224455',
    doctorInCharge: 'drh. Maya Lestari',
    doctorTitle: 'Dokter Spesialis Satwa Eksotik',
    rating: 4.7,
    totalReviews: 78,
    isOpen: false,
    isEmergency24h: false,
    facilities: ['Reptil & Aves', 'Terapi Nebulizer', 'Karantina', 'Mikrochip'],
    imageUrl: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1821,
    longitude: 106.9745,
    color: '#D97706',
    consultationFee: 'Rp 110.000',
    operatingHours: '10:00 - 19:00 WIB',
  },
];

const FILTER_CATEGORIES = [
  { id: 'all', label: 'Semua', icon: 'apps-outline' },
  { id: 'emergency', label: 'IGD 24 Jam', icon: 'flash' },
  { id: 'open_now', label: 'Buka Sekarang', icon: 'time-outline' },
  { id: 'cat_specialist', label: 'Spesialis Kucing', icon: 'paw' },
  { id: 'surgery_lab', label: 'Bedah & Lab', icon: 'medkit-outline' },
  { id: 'exotic', label: 'Satwa Eksotis', icon: 'leaf-outline' },
];

const TIME_SLOTS = [
  '09:00 WIB',
  '10:30 WIB',
  '13:00 WIB',
  '15:00 WIB',
  '16:30 WIB',
  '19:00 WIB',
  '20:30 WIB',
];

const SERVICE_TYPES = [
  { id: 'gen', label: 'Pemeriksaan Umum', icon: 'stethoscope' },
  { id: 'vac', label: 'Vaksinasi / Imunisasi', icon: 'needle' },
  { id: 'surg', label: 'Konsultasi Bedah/Steril', icon: 'scissors-cutting' },
  { id: 'skin', label: 'Penyakit Kulit & Bulu', icon: 'paw' },
  { id: 'dental', label: 'Scaling Gigi', icon: 'tooth-outline' },
];

function generateMapHTML(
  spots: (VetClinicEntity & { distanceStr: string; etaStr: string })[],
  userLoc: { latitude: number; longitude: number },
  activeId: string
) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body, html, #map { width: 100%; height: 100%; background: #f8fafc; overflow: hidden; }
    .leaflet-control-attribution { display: none !important; }
    .photo-marker-icon { background: transparent; border: none; }
    .photo-pin-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .photo-pin-wrap.active {
      transform: scale(1.38) translateY(-8px);
      z-index: 9999 !important;
    }
    .photo-avatar-box {
      width: 46px;
      height: 46px;
      border-radius: 23px;
      overflow: hidden;
      box-shadow: 0 4px 14px rgba(0,0,0,0.35);
      border: 3px solid #ffffff;
      background: #ffffff;
    }
    .photo-avatar-box img { width: 100%; height: 100%; object-fit: cover; }
    .photo-pin-arrow {
      width: 0;
      height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      margin-top: -2px;
    }
    .user-beacon { position: relative; width: 26px; height: 26px; }
    .user-dot {
      width: 14px;
      height: 14px;
      background: #2563eb;
      border: 2.5px solid #ffffff;
      border-radius: 50%;
      position: absolute;
      top: 6px;
      left: 6px;
      box-shadow: 0 2px 10px rgba(37,99,235,0.7);
      z-index: 2;
    }
    .user-pulse {
      width: 26px;
      height: 26px;
      background: rgba(37, 99, 235, 0.35);
      border-radius: 50%;
      animation: pulse 2s infinite ease-out;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
    }
    @keyframes pulse {
      0% { transform: scale(0.6); opacity: 1; }
      100% { transform: scale(2.2); opacity: 0; }
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    const spots = ${JSON.stringify(spots)};
    const userLoc = ${JSON.stringify(userLoc)};
    let activeId = '${activeId}';
    const markers = {};
    let routeLayer = null;

    const initialCenter = spots.length > 0 ? [spots[0].latitude, spots[0].longitude] : [userLoc.latitude, userLoc.longitude];
    const map = L.map('map', { zoomControl: false, attributionControl: false }).setView(initialCenter, 14);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);

    const userIcon = L.divIcon({
      className: 'photo-marker-icon',
      html: '<div class="user-beacon"><div class="user-pulse"></div><div class="user-dot"></div></div>',
      iconSize: [26, 26],
      iconAnchor: [13, 13]
    });
    L.marker([userLoc.latitude, userLoc.longitude], { icon: userIcon, zIndexOffset: 1000 }).addTo(map);

    spots.forEach(spot => {
      const isSelected = spot.id === activeId;
      const html = \`
        <div class="photo-pin-wrap \${isSelected ? 'active' : ''}" id="wrap-\${spot.id}">
          <div class="photo-avatar-box" style="border-color: \${spot.color};">
            <img src="\${spot.imageUrl}" alt="\${spot.name}" />
          </div>
          <div class="photo-pin-arrow" style="border-top: 7px solid \${spot.color};"></div>
        </div>
      \`;

      const customIcon = L.divIcon({
        className: 'photo-marker-icon',
        html: html,
        iconSize: [46, 54],
        iconAnchor: [23, 52]
      });

      const marker = L.marker([spot.latitude, spot.longitude], { icon: customIcon }).addTo(map);
      marker.on('click', () => {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'MARKER_CLICK', spotId: spot.id }));
      });
      markers[spot.id] = marker;
    });

    // Fungsi Fetch & Gambar Polyline Navigasi OSRM
    async function drawRouteTo(destLat, destLng, color) {
      if (routeLayer) {
        map.removeLayer(routeLayer);
      }

      try {
        const url = 'https://router.project-osrm.org/route/v1/driving/' + 
                    userLoc.longitude + ',' + userLoc.latitude + ';' + 
                    destLng + ',' + destLat + 
                    '?overview=full&geometries=geojson';
        
        const response = await fetch(url);
        const data = await response.json();

        if (data.routes && data.routes.length > 0) {
          const coordinates = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
          
          routeLayer = L.polyline(coordinates, {
            color: color || '#2563EB',
            weight: 5,
            opacity: 0.85,
            dashArray: '8, 8',
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(map);

          map.fitBounds(routeLayer.getBounds(), {
            padding: [70, 70],
            maxZoom: 16,
            animate: true,
            duration: 0.8
          });
        }
      } catch (err) {
        // Fallback jika routing OSRM lambat
        map.flyTo([destLat, destLng], 15.5, { animate: true, duration: 0.65 });
      }
    }

    window.flyToSpot = function(lat, lng, id, color) {
      activeId = id;
      Object.keys(markers).forEach(k => {
        const el = document.getElementById('wrap-' + k);
        if (el) {
          if (k === id) { el.classList.add('active'); } else { el.classList.remove('active'); }
        }
      });
      drawRouteTo(lat, lng, color);
    };

    window.centerToUser = function() {
      map.flyTo([userLoc.latitude, userLoc.longitude], 15.5, { animate: true, duration: 0.65 });
    };

    // Auto-draw rute untuk item default
    if (spots.length > 0) {
      const defaultSpot = spots.find(s => s.id === activeId) || spots[0];
      drawRouteTo(defaultSpot.latitude, defaultSpot.longitude, defaultSpot.color);
    }
  </script>
</body>
</html>
  `;
}

export default function VetMapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const { coords, locationName, refetchLocation } = useVetLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSpotId, setSelectedSpotId] = useState<string>(INITIAL_VET_REPOSITORIES[0].id);

  // Modal Detail & Booking States
  const [selectedClinicForDetail, setSelectedClinicForDetail] = useState<
    (VetClinicEntity & { distanceStr: string; etaStr: string }) | null
  >(null);
  const [detailTab, setDetailTab] = useState<'info' | 'booking'>('info');

  // Booking Form States
  const [petName, setPetName] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICE_TYPES[0].id);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(TIME_SLOTS[0]);
  const [bookingNotes, setBookingNotes] = useState('');

  const webViewRef = useRef<WebView>(null);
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

  const processedSpots = useMemo(() => {
    return INITIAL_VET_REPOSITORIES.map((spot) => {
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
          return (
            s.name.toLowerCase().includes('galaxy') ||
            s.facilities.some((f) => f.toLowerCase().includes('cat'))
          );
        case 'surgery_lab':
          return s.facilities.some(
            (f) => f.toLowerCase().includes('bedah') || f.toLowerCase().includes('lab')
          );
        case 'exotic':
          return (
            s.name.toLowerCase().includes('exotic') ||
            s.facilities.some((f) => f.toLowerCase().includes('reptil'))
          );
        default:
          return true;
      }
    });
  }, [processedSpots, searchQuery, selectedCategory]);

  const mapHtml = useMemo(
    () => generateMapHTML(filteredSpots, userLocation, selectedSpotId),
    [filteredSpots, userLocation, selectedSpotId]
  );

  const triggerMapFocus = useCallback((spot: VetClinicEntity) => {
    webViewRef.current?.injectJavaScript(
      `window.flyToSpot(${spot.latitude}, ${spot.longitude}, '${spot.id}', '${spot.color}'); true;`
    );
  }, []);

  const handleSelectSpotByIndex = useCallback(
    (index: number, shouldScrollList: boolean = true) => {
      if (index < 0 || index >= filteredSpots.length) return;
      const targetSpot = filteredSpots[index];
      if (!targetSpot) return;

      activeIndexRef.current = index;
      setSelectedSpotId(targetSpot.id);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      triggerMapFocus(targetSpot);

      if (shouldScrollList) {
        flatListRef.current?.scrollToOffset({
          offset: index * SNAP_OFFSET,
          animated: true,
        });
      }
    },
    [filteredSpots, triggerMapFocus]
  );

  const handleMomentumScrollEnd = (e: any) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const targetIndex = Math.round(offsetX / SNAP_OFFSET);
    if (targetIndex !== activeIndexRef.current && targetIndex < filteredSpots.length) {
      handleSelectSpotByIndex(targetIndex, false);
    }
  };

  const handleWebViewMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'MARKER_CLICK') {
        const index = filteredSpots.findIndex((s) => s.id === data.spotId);
        if (index !== -1) {
          handleSelectSpotByIndex(index, true);
        }
      }
    } catch {
      // ignore
    }
  };

  const openClinicDetail = (
    clinic: VetClinicEntity & { distanceStr: string; etaStr: string },
    tab: 'info' | 'booking' = 'info'
  ) => {
    Haptics.selectionAsync();
    setSelectedClinicForDetail(clinic);
    setDetailTab(tab);
  };

  const handleWhatsApp = (spot: VetClinicEntity) => {
    const text = encodeURIComponent(
      `Halo ${spot.name}, saya ingin konsultasi mengenai jadwal dokter hewan via aplikasi AnimaUnity.`
    );
    Linking.openURL(`https://wa.me/${spot.whatsapp}?text=${text}`);
  };

  const handleConfirmBooking = () => {
    if (!petName.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        type: 'warning',
        title: 'DATA BELUM LENGKAP',
        message: 'Mohon masukkan nama hewan peliharaan Anda terlebih dahulu.',
        buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
      });
      return;
    }

    const currentClinic = selectedClinicForDetail;
    const currentServiceObj = SERVICE_TYPES.find((s) => s.id === selectedService);

    setSelectedClinicForDetail(null);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    showAlert({
      type: 'success',
      title: 'RESERVASI DIBUAT!',
      message: `Jadwal untuk ${petName} di ${currentClinic?.name} (${selectedTimeSlot}) dengan layanan "${currentServiceObj?.label}" berhasil dicatat.`,
      buttons: [
        {
          text: 'Konfirmasi WhatsApp',
          variant: 'primary',
          onPress: () => {
            hideAlert();
            if (currentClinic) {
              const waMessage = encodeURIComponent(
                `Halo ${currentClinic.name}, saya telah membuat reservasi via AnimaUnity:\n\n• Pasien: ${petName}\n• Layanan: ${currentServiceObj?.label}\n• Sesi: ${selectedTimeSlot}\n• Catatan: ${bookingNotes || '-'}`
              );
              Linking.openURL(`https://wa.me/${currentClinic.whatsapp}?text=${waMessage}`);
            }
          },
        },
        { text: 'Selesai', variant: 'cancel', onPress: hideAlert },
      ],
    });
  };

  return (
    <View style={styles.container}>
      {/* ── 1. LEAFLET OSM MAP CANVAS & OSRM ROUTE ── */}
      <WebView
        ref={webViewRef}
        style={styles.map}
        originWhitelist={['*']}
        source={{ html: mapHtml }}
        onMessage={handleWebViewMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      />

      {/* ── 2. TOP FLOATING HEADER & QUICK FILTER CHIPS ── */}
      <SafeAreaView edges={['top']} style={styles.topOverlay} pointerEvents="box-none">
        <View style={styles.searchHeaderWrapper}>
          <View style={styles.titleRow}>
            <Pressable
              onPress={() => {
                Haptics.selectionAsync();
                router.back();
              }}
              style={[styles.backButton, { backgroundColor: cardBg, borderColor: borderDefault }]}
              hitSlop={10}
            >
              <Ionicons name="arrow-back" size={18} color={textColor} />
            </Pressable>
            <View>
              <Text style={[styles.pageTitle, { color: textColor }]}>Cari Klinik & Vet</Text>
              <View style={styles.myLocationBadge}>
                <View style={styles.greenLiveDot} />
                <Text style={[styles.myLocationText, { color: textSecondary }]}>
                  {userLocation.label}
                </Text>
              </View>
            </View>
          </View>

          <View style={[styles.searchBar, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <TextInput
              style={[styles.searchInput, { color: textColor }]}
              placeholder="Cari nama klinik, jalan, atau dokter..."
              placeholderTextColor={textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 ? (
              <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
                <Ionicons name="close-circle" size={18} color={textSecondary} />
              </Pressable>
            ) : (
              <Ionicons name="search" size={18} color={textSecondary} />
            )}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterChipsRow}
          >
            {FILTER_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <Pressable
                  key={cat.id}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setSelectedCategory(cat.id);
                  }}
                  style={[
                    styles.filterChip,
                    { backgroundColor: isSelected ? '#059669' : cardBg, borderColor: isSelected ? '#059669' : borderDefault },
                  ]}
                >
                  <Ionicons
                    name={cat.icon as any}
                    size={13}
                    color={isSelected ? '#FFFFFF' : textSecondary}
                  />
                  <Text
                    style={[
                      styles.filterChipText,
                      { color: isSelected ? '#FFFFFF' : textColor },
                    ]}
                  >
                    {cat.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <Pressable
          style={[styles.myLocationFab, { backgroundColor: cardBg, borderColor: borderDefault }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            refetchLocation();
            webViewRef.current?.injectJavaScript(`window.centerToUser(); true;`);
          }}
          hitSlop={8}
        >
          <Ionicons name="navigate" size={18} color="#2563EB" />
        </Pressable>
      </SafeAreaView>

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
            renderItem={({ item, index }) => {
              const isSelected = item.id === selectedSpotId;

              return (
                <Pressable
                  onPress={() => {
                    handleSelectSpotByIndex(index, true);
                    openClinicDetail(item, 'info');
                  }}
                  style={[
                    styles.spotCard,
                    { backgroundColor: cardBg, borderColor: isSelected ? item.color : borderDefault },
                    isSelected && styles.spotCardActive,
                  ]}
                >
                  <View style={styles.cardImageContainer}>
                    <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />

                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: item.isOpen ? '#059669' : '#DC2626' },
                      ]}
                    >
                      <Text style={styles.statusBadgeText}>
                        {item.isOpen ? 'Buka Hari Ini' : 'Tutup'}
                      </Text>
                    </View>

                    {item.isEmergency24h && (
                      <View style={styles.emergencyBadge}>
                        <MaterialCommunityIcons name="ambulance" size={12} color="#FFFFFF" />
                        <Text style={styles.emergencyText}>IGD 24 Jam</Text>
                      </View>
                    )}

                    <View style={styles.etaPill}>
                      <Ionicons name="car" size={11} color="#FFFFFF" />
                      <Text style={styles.etaPillText}>
                        {item.distanceStr} • {item.etaStr}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.cardInfo}>
                    <View style={styles.cardTitleRow}>
                      <Text style={[styles.spotName, { color: textColor }]} numberOfLines={1}>
                        {item.name}
                      </Text>
                      <View style={styles.ratingBox}>
                        <Ionicons name="star" size={13} color="#EAB308" />
                        <Text style={[styles.ratingText, { color: textColor }]}>
                          {item.rating.toFixed(1)}
                        </Text>
                        <Text style={[styles.reviewsCount, { color: textSecondary }]}>
                          ({item.totalReviews})
                        </Text>
                      </View>
                    </View>

                    <Text style={[styles.doctorText, { color: item.color }]} numberOfLines={1}>
                      👨‍⚕️ {item.doctorInCharge}
                    </Text>

                    <Text style={[styles.addressText, { color: textSecondary }]} numberOfLines={1}>
                      📍 {item.address}
                    </Text>

                    <View style={styles.tagsRow}>
                      {item.facilities.slice(0, 3).map((facility, fIdx) => (
                        <View
                          key={fIdx}
                          style={[styles.tagPill, { backgroundColor: `${item.color}15` }]}
                        >
                          <Text style={[styles.tagText, { color: item.color }]}>{facility}</Text>
                        </View>
                      ))}
                    </View>

                    <View style={styles.actionRow}>
                      <Pressable
                        onPress={() => handleWhatsApp(item)}
                        style={[styles.callBtn, { borderColor: borderDefault }]}
                      >
                        <Ionicons name="logo-whatsapp" size={15} color="#16A34A" />
                        <Text style={[styles.callBtnText, { color: textColor }]}>WhatsApp</Text>
                      </Pressable>

                      <Pressable
                        onPress={() => openClinicDetail(item, 'booking')}
                        style={[styles.bookBtn, { backgroundColor: item.color }]}
                      >
                        <Text style={styles.bookBtnText}>Buat Janji</Text>
                        <Ionicons name="calendar-outline" size={13} color="#FFFFFF" />
                      </Pressable>
                    </View>
                  </View>
                </Pressable>
              );
            }}
          />
        )}
      </View>

      {/* ── 4. MODAL DETAIL KLINIK & RESERVASI JADWAL ── */}
      <Modal
        visible={!!selectedClinicForDetail}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedClinicForDetail(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalSheet, { backgroundColor: cardBg, paddingBottom: insets.bottom + 12 }]}>
            <View style={styles.modalHandleWrap}>
              <View style={[styles.modalHandleBar, { backgroundColor: borderDefault }]} />
            </View>

            {selectedClinicForDetail && (
              <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScroll}>
                <View style={styles.modalHeaderRow}>
                  <Image
                    source={{ uri: selectedClinicForDetail.imageUrl }}
                    style={styles.modalAvatar}
                  />
                  <View style={{ flex: 1, gap: 3 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Text style={[styles.modalTitle, { color: textColor }]} numberOfLines={1}>
                        {selectedClinicForDetail.name}
                      </Text>
                      <Pressable
                        onPress={() => setSelectedClinicForDetail(null)}
                        hitSlop={10}
                        style={styles.modalCloseBtn}
                      >
                        <Ionicons name="close" size={20} color={textSecondary} />
                      </Pressable>
                    </View>
                    <Text style={[styles.modalTagline, { color: textSecondary }]} numberOfLines={1}>
                      {selectedClinicForDetail.tagline}
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
                      <View style={[styles.modalBadge, { backgroundColor: `${selectedClinicForDetail.color}15` }]}>
                        <Text style={[styles.modalBadgeText, { color: selectedClinicForDetail.color }]}>
                          ⭐ {selectedClinicForDetail.rating.toFixed(1)} ({selectedClinicForDetail.totalReviews} ulasan)
                        </Text>
                      </View>
                      <View style={[styles.modalBadge, { backgroundColor: '#F1F5F9' }]}>
                        <Text style={[styles.modalBadgeText, { color: '#475569' }]}>
                          📍 {selectedClinicForDetail.distanceStr}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>

                <View style={[styles.segmentWrap, { backgroundColor: '#F1F5F9' }]}>
                  <Pressable
                    onPress={() => {
                      Haptics.selectionAsync();
                      setDetailTab('info');
                    }}
                    style={[
                      styles.segmentBtn,
                      detailTab === 'info' && { backgroundColor: cardBg, ...styles.segmentBtnActive },
                    ]}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        { color: detailTab === 'info' ? textColor : textSecondary },
                      ]}
                    >
                      Informasi & Dokter
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => {
                      Haptics.selectionAsync();
                      setDetailTab('booking');
                    }}
                    style={[
                      styles.segmentBtn,
                      detailTab === 'booking' && { backgroundColor: cardBg, ...styles.segmentBtnActive },
                    ]}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        { color: detailTab === 'booking' ? textColor : textSecondary },
                      ]}
                    >
                      Form Reservasi
                    </Text>
                  </Pressable>
                </View>

                {detailTab === 'info' ? (
                  <View style={styles.tabContent}>
                    <View style={[styles.infoCard, { borderColor: borderDefault }]}>
                      <Text style={[styles.sectionHeading, { color: textColor }]}>Dokter Bertugas</Text>
                      <View style={styles.doctorItemRow}>
                        <View style={[styles.doctorAvatarBox, { backgroundColor: `${selectedClinicForDetail.color}20` }]}>
                          <Ionicons name="medkit" size={20} color={selectedClinicForDetail.color} />
                        </View>
                        <View style={{ flex: 1, gap: 2 }}>
                          <Text style={[styles.doctorItemName, { color: textColor }]}>
                            {selectedClinicForDetail.doctorInCharge}
                          </Text>
                          <Text style={[styles.doctorItemSpeciality, { color: textSecondary }]}>
                            {selectedClinicForDetail.doctorTitle}
                          </Text>
                        </View>
                        <View style={styles.feeBox}>
                          <Text style={styles.feeLabel}>Biaya Konsultasi</Text>
                          <Text style={[styles.feeValue, { color: selectedClinicForDetail.color }]}>
                            {selectedClinicForDetail.consultationFee}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <View style={[styles.infoCard, { borderColor: borderDefault }]}>
                      <Text style={[styles.sectionHeading, { color: textColor }]}>Fasilitas & Layanan</Text>
                      <View style={styles.facilitiesGrid}>
                        {selectedClinicForDetail.facilities.map((fac, idx) => (
                          <View key={idx} style={[styles.facilityCard, { backgroundColor: `${selectedClinicForDetail.color}10` }]}>
                            <Ionicons name="checkmark-circle" size={15} color={selectedClinicForDetail.color} />
                            <Text style={[styles.facilityText, { color: textColor }]}>{fac}</Text>
                          </View>
                        ))}
                      </View>
                    </View>

                    <View style={[styles.infoCard, { borderColor: borderDefault }]}>
                      <Text style={[styles.sectionHeading, { color: textColor }]}>Lokasi & Kontak</Text>
                      <Text style={[styles.addressFull, { color: textSecondary }]}>
                        {selectedClinicForDetail.address}, {selectedClinicForDetail.city}
                      </Text>
                      <Text style={[styles.hoursFull, { color: textColor }]}>
                        🕒 {selectedClinicForDetail.operatingHours}
                      </Text>
                    </View>

                    <Pressable
                      onPress={() => setDetailTab('booking')}
                      style={[styles.primaryActionBtn, { backgroundColor: selectedClinicForDetail.color }]}
                    >
                      <Text style={styles.primaryActionBtnText}>Lanjut ke Form Reservasi</Text>
                      <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
                    </Pressable>
                  </View>
                ) : (
                  <View style={styles.tabContent}>
                    <View style={styles.formGroup}>
                      <Text style={[styles.formLabel, { color: textColor }]}>Nama Hewan Peliharaan *</Text>
                      <TextInput
                        style={[styles.formInput, { borderColor: borderDefault, color: textColor }]}
                        placeholder="Contoh: Mochi (Kucing Persia 2 thn)"
                        placeholderTextColor={textSecondary}
                        value={petName}
                        onChangeText={setPetName}
                      />
                    </View>

                    <View style={styles.formGroup}>
                      <Text style={[styles.formLabel, { color: textColor }]}>Pilih Layanan</Text>
                      <View style={styles.serviceChipsWrap}>
                        {SERVICE_TYPES.map((service) => {
                          const isSelected = selectedService === service.id;
                          return (
                            <Pressable
                              key={service.id}
                              onPress={() => {
                                Haptics.selectionAsync();
                                setSelectedService(service.id);
                              }}
                              style={[
                                styles.serviceChip,
                                { borderColor: isSelected ? selectedClinicForDetail.color : borderDefault },
                                isSelected && { backgroundColor: `${selectedClinicForDetail.color}15` },
                              ]}
                            >
                              <MaterialCommunityIcons
                                name={service.icon as any}
                                size={14}
                                color={isSelected ? selectedClinicForDetail.color : textSecondary}
                              />
                              <Text
                                style={[
                                  styles.serviceChipText,
                                  { color: isSelected ? selectedClinicForDetail.color : textColor },
                                ]}
                              >
                                {service.label}
                              </Text>
                            </Pressable>
                          );
                        })}
                      </View>
                    </View>

                    <View style={styles.formGroup}>
                      <Text style={[styles.formLabel, { color: textColor }]}>Pilih Sesi Jam (Hari Ini / Besok)</Text>
                      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slotsScroll}>
                        {TIME_SLOTS.map((slot, idx) => {
                          const isSelected = selectedTimeSlot === slot;
                          return (
                            <Pressable
                              key={idx}
                              onPress={() => {
                                Haptics.selectionAsync();
                                setSelectedTimeSlot(slot);
                              }}
                              style={[
                                styles.timeSlotPill,
                                { borderColor: isSelected ? selectedClinicForDetail.color : borderDefault },
                                isSelected && { backgroundColor: selectedClinicForDetail.color },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.timeSlotText,
                                  { color: isSelected ? '#FFFFFF' : textColor },
                                ]}
                              >
                                {slot}
                              </Text>
                            </Pressable>
                          );
                        })}
                      </ScrollView>
                    </View>

                    <View style={styles.formGroup}>
                      <Text style={[styles.formLabel, { color: textColor }]}>Catatan Keluhan / Gejala</Text>
                      <TextInput
                        style={[styles.formInputMulti, { borderColor: borderDefault, color: textColor }]}
                        placeholder="Contoh: Sudah 2 hari lemas, tidak nafsu makan..."
                        placeholderTextColor={textSecondary}
                        value={bookingNotes}
                        onChangeText={setBookingNotes}
                        multiline
                        numberOfLines={3}
                      />
                    </View>

                    <Pressable
                      onPress={handleConfirmBooking}
                      style={[styles.primaryActionBtn, { backgroundColor: selectedClinicForDetail.color }]}
                    >
                      <Text style={styles.primaryActionBtnText}>Konfirmasi Reservasi Sekarang</Text>
                      <Ionicons name="checkmark-done" size={18} color="#FFFFFF" />
                    </Pressable>
                  </View>
                )}
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { ...StyleSheet.absoluteFillObject },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    zIndex: 20,
  },
  searchHeaderWrapper: { gap: 8 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: { fontFamily: THEME.font.bold, fontSize: 17, letterSpacing: -0.3 },
  myLocationBadge: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  greenLiveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10B981' },
  myLocationText: { fontFamily: THEME.font.medium, fontSize: 11 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderRadius: 14,
    borderWidth: 1.2,
    paddingHorizontal: 14,
    gap: 10,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 10 },
      android: { elevation: 3 },
    }),
  },
  searchInput: { flex: 1, fontFamily: THEME.font.medium, fontSize: 13 },
  filterChipsRow: {
    gap: 8,
    paddingVertical: 2,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 3 },
      android: { elevation: 2 },
    }),
  },
  filterChipText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  myLocationFab: {
    position: 'absolute',
    right: 16,
    bottom: -54,
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.15, shadowRadius: 6 },
      android: { elevation: 4 },
    }),
  },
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
  emptyText: {
    fontFamily: THEME.font.medium,
    fontSize: 12,
    textAlign: 'center',
  },
  resetFilterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#059669',
    borderRadius: 8,
  },
  resetFilterText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  spotCard: {
    width: CARD_WIDTH,
    borderRadius: 20,
    borderWidth: 1.4,
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.14, shadowRadius: 14 },
      android: { elevation: 6 },
    }),
  },
  spotCardActive: { borderWidth: 2.2 },
  cardImageContainer: { width: '100%', height: 104, position: 'relative' },
  cardImage: { width: '100%', height: 100, backgroundColor: '#E2E8F0' },
  statusBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  statusBadgeText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 9.5 },
  emergencyBadge: {
    position: 'absolute',
    top: 10,
    left: 96,
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  emergencyText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 9.5 },
  etaPill: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.82)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  etaPillText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 10 },
  cardInfo: { padding: 12, gap: 5 },
  cardTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  spotName: { fontFamily: THEME.font.bold, fontSize: 14.5, letterSpacing: -0.2, flex: 1 },
  ratingBox: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { fontFamily: THEME.font.bold, fontSize: 11.5 },
  reviewsCount: { fontFamily: THEME.font.medium, fontSize: 10.5 },
  doctorText: { fontFamily: THEME.font.bold, fontSize: 11.5 },
  addressText: { fontFamily: THEME.font.medium, fontSize: 10.5 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 5, marginVertical: 2 },
  tagPill: { paddingHorizontal: 7, paddingVertical: 2.5, borderRadius: 5 },
  tagText: { fontFamily: THEME.font.bold, fontSize: 9.5 },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 9,
    borderWidth: 1.2,
  },
  callBtnText: { fontFamily: THEME.font.bold, fontSize: 11 },
  bookBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
    borderRadius: 9,
  },
  bookBtnText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 11.5 },

  // ── MODAL STYLES ──
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: SCREEN_HEIGHT * 0.85,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
  },
  modalHandleWrap: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  modalHandleBar: {
    width: 44,
    height: 4,
    borderRadius: 2,
  },
  modalScroll: {
    paddingBottom: 24,
    gap: 16,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  modalAvatar: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
  },
  modalTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.2,
    flex: 1,
  },
  modalCloseBtn: {
    padding: 4,
  },
  modalTagline: {
    fontFamily: THEME.font.medium,
    fontSize: 11.5,
  },
  modalBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 6,
  },
  modalBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
  },
  segmentWrap: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 12,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 9,
  },
  segmentBtnActive: {
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4 },
      android: { elevation: 2 },
    }),
  },
  segmentText: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  tabContent: {
    gap: 14,
  },
  infoCard: {
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  sectionHeading: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },
  doctorItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  doctorAvatarBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorItemName: {
    fontFamily: THEME.font.bold,
    fontSize: 12.5,
  },
  doctorItemSpeciality: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  feeBox: {
    alignItems: 'flex-end',
  },
  feeLabel: {
    fontFamily: THEME.font.medium,
    fontSize: 9.5,
    color: '#64748B',
  },
  feeValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  facilitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  facilityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },
  facilityText: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  addressFull: {
    fontFamily: THEME.font.medium,
    fontSize: 11.5,
    lineHeight: 16,
  },
  hoursFull: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
  primaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 14,
    marginTop: 4,
  },
  primaryActionBtnText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },
  formGroup: {
    gap: 6,
  },
  formLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  formInput: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1.2,
    paddingHorizontal: 12,
    fontFamily: THEME.font.medium,
    fontSize: 12.5,
  },
  formInputMulti: {
    height: 72,
    borderRadius: 12,
    borderWidth: 1.2,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontFamily: THEME.font.medium,
    fontSize: 12.5,
    textAlignVertical: 'top',
  },
  serviceChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  serviceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 9,
    borderWidth: 1.2,
  },
  serviceChipText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  slotsScroll: {
    gap: 8,
    paddingVertical: 2,
  },
  timeSlotPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1.2,
  },
  timeSlotText: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
});
