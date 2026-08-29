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
  ViewToken,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.84;
const CARD_SPACING = 14;

// Posisi User (Simulasi Geospasial Pusat Bekasi)
const USER_LOCATION = {
  latitude: -6.2383,
  longitude: 106.9756,
  label: 'Lokasi Anda (Bekasi Barat)',
};

interface VetSpot {
  id: string;
  name: string;
  tagline: string;
  distance: string;
  eta: string;
  hours: string;
  isOpen: boolean;
  isEmergency24h: boolean;
  rating: number;
  totalReviews: number;
  latitude: number;
  longitude: number;
  address: string;
  phone: string;
  doctorInCharge: string;
  facilities: string[];
  image: string;
  color: string;
}

const VET_SPOTS: VetSpot[] = [
  {
    id: 'spot-1',
    name: 'Klinik Satwa Sejahtera',
    tagline: 'Layanan Bedah, Laboratorium & Rawat Inap',
    distance: '1.2 km',
    eta: '4 mnt',
    hours: '08:00 - 22:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 128,
    address: 'Bekasi Cyber Park, Wing A No. 10',
    phone: '+6281234567890',
    doctorInCharge: 'drh. Sarah Wijaya, M.Si',
    facilities: ['IGD 24 Jam', 'USG & Rontgen', 'Rawat Inap', 'Bedah Minor/Mayor'],
    image: 'https://images.unsplash.com/photo-1584467746872-9599d073b521?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2415,
    longitude: 106.9924,
    color: '#059669',
  },
  {
    id: 'spot-2',
    name: 'Galaxy Pet Medical Center',
    tagline: 'Spesialis Kucing & Dermatologi Hewan',
    distance: '2.4 km',
    eta: '8 mnt',
    hours: '09:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 95,
    address: 'Grand Galaxy City Blok RGB No. 12',
    phone: '+6281298765432',
    doctorInCharge: 'drh. Dimas Anggara',
    facilities: ['Cat Friendly Clinic', 'Grooming Medis', 'Vaksinasi', 'Dental Care'],
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2678,
    longitude: 106.9721,
    color: '#2563EB',
  },
  {
    id: 'spot-3',
    name: 'Summarecon Animal Hospital',
    tagline: 'Pusat Rujukan Modern & ICU Hewan',
    distance: '3.1 km',
    eta: '11 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 5.0,
    totalReviews: 240,
    address: 'Emerald Commercial Blok UA-05, Summarecon',
    phone: '+6281311223344',
    doctorInCharge: 'drh. Hendra Kurniawan, Sp.KH',
    facilities: ['ICU & Inkubator', 'Bedah Ortopedi', 'Lab Darah Lengkap', 'Ambulans'],
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2234,
    longitude: 106.9989,
    color: '#7C3AED',
  },
  {
    id: 'spot-4',
    name: 'Harapan Indah Exotic Care',
    tagline: 'Klinik Satwa Eksotis, Reptil & Unggas',
    distance: '4.8 km',
    eta: '15 mnt',
    hours: '10:00 - 19:00 WIB',
    isOpen: false,
    isEmergency24h: false,
    rating: 4.7,
    totalReviews: 64,
    address: 'Boulevard Harapan Indah No. 5',
    phone: '+6285711224455',
    doctorInCharge: 'drh. Maya Lestari',
    facilities: ['Reptil & Aves', 'Konsultasi Nutrisi', 'Karantina Khusus', 'Mikrochip'],
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1821,
    longitude: 106.9745,
    color: '#D97706',
  },
];

function generateLeafletHTML(spots: VetSpot[], userLoc: typeof USER_LOCATION, activeId: string) {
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
    body, html, #map { width: 100%; height: 100%; background: #f1f5f9; overflow: hidden; }
    .leaflet-control-attribution { display: none !important; }
    
    /* Marker Foto Klinik */
    .photo-marker-icon {
      background: transparent;
      border: none;
    }
    .photo-pin-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .photo-pin-wrap.active {
      transform: scale(1.35) translateY(-8px);
      z-index: 9999 !important;
    }
    .photo-avatar-box {
      width: 44px;
      height: 44px;
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 4px 14px rgba(0,0,0,0.35);
      border: 3px solid #ffffff;
      background: #ffffff;
      position: relative;
    }
    .photo-avatar-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .photo-pin-arrow {
      width: 0;
      height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      margin-top: -2px;
    }

    /* Radar Lokasi User */
    .user-beacon {
      position: relative;
      width: 24px;
      height: 24px;
    }
    .user-dot {
      width: 14px;
      height: 14px;
      background: #2563eb;
      border: 2.5px solid #ffffff;
      border-radius: 50%;
      position: absolute;
      top: 5px;
      left: 5px;
      box-shadow: 0 2px 8px rgba(37,99,235,0.6);
      z-index: 2;
    }
    .user-pulse {
      width: 24px;
      height: 24px;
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

    const map = L.map('map', {
      zoomControl: false,
      attributionControl: false
    }).setView([spots[0].latitude, spots[0].longitude], 14.5);

    // Menggunakan OSM Standard Tile (Tanpa Watermark / 100% Bebas Key)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);

    // Marker Lokasi Saya
    const userIcon = L.divIcon({
      className: 'photo-marker-icon',
      html: '<div class="user-beacon"><div class="user-pulse"></div><div class="user-dot"></div></div>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
    L.marker([userLoc.latitude, userLoc.longitude], { icon: userIcon, zIndexOffset: 1000 }).addTo(map);

    // Marker Foto Masing-masing Klinik
    spots.forEach(spot => {
      const isSelected = spot.id === activeId;
      const html = \`
        <div class="photo-pin-wrap \${isSelected ? 'active' : ''}" id="wrap-\${spot.id}">
          <div class="photo-avatar-box" style="border-color: \${spot.color};">
            <img src="\${spot.image}" alt="\${spot.name}" />
          </div>
          <div class="photo-pin-arrow" style="border-top: 7px solid \${spot.color};"></div>
        </div>
      \`;

      const customIcon = L.divIcon({
        className: 'photo-marker-icon',
        html: html,
        iconSize: [44, 52],
        iconAnchor: [22, 50]
      });

      const marker = L.marker([spot.latitude, spot.longitude], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'MARKER_CLICK', spotId: spot.id }));
      });

      markers[spot.id] = marker;
    });

    window.flyToSpot = function(lat, lng, id) {
      activeId = id;
      Object.keys(markers).forEach(k => {
        const el = document.getElementById('wrap-' + k);
        if (el) {
          if (k === id) {
            el.classList.add('active');
          } else {
            el.classList.remove('active');
          }
        }
      });
      map.flyTo([lat, lng], 15.5, {
        animate: true,
        duration: 0.7
      });
    };

    window.centerToUser = function() {
      map.flyTo([userLoc.latitude, userLoc.longitude], 15, { animate: true, duration: 0.7 });
    };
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

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpotId, setSelectedSpotId] = useState<string>(VET_SPOTS[0].id);

  const webViewRef = useRef<WebView>(null);
  const flatListRef = useRef<FlatList>(null);
  const isUserScrollingRef = useRef(false);

  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');

  const filteredSpots = useMemo(() => {
    return VET_SPOTS.filter(
      (s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.facilities.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  const mapHtml = useMemo(
    () => generateLeafletHTML(VET_SPOTS, USER_LOCATION, selectedSpotId),
    []
  );

  // Fungsi Zoom & Fokus ke Pin Klinik
  const triggerMapFocus = useCallback((spot: VetSpot) => {
    webViewRef.current?.injectJavaScript(
      `window.flyToSpot(${spot.latitude}, ${spot.longitude}, '${spot.id}'); true;`
    );
  }, []);

  // Handler saat kartu diklik
  const handleSelectSpot = (spot: VetSpot, index: number) => {
    Haptics.selectionAsync();
    setSelectedSpotId(spot.id);
    triggerMapFocus(spot);

    flatListRef.current?.scrollToIndex({
      index,
      animated: true,
      viewPosition: 0.5,
    });
  };

  // Auto-Zoom saat Swipe Carousel (Syarat 1)
  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0 && viewableItems[0].item) {
      const currentSpot = viewableItems[0].item as VetSpot;
      if (currentSpot.id !== selectedSpotId) {
        setSelectedSpotId(currentSpot.id);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        triggerMapFocus(currentSpot);
      }
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 60,
  }).current;

  // Interaksi dari Marker Web ke Mobile
  const handleWebViewMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'MARKER_CLICK') {
        const index = filteredSpots.findIndex((s) => s.id === data.spotId);
        if (index !== -1) {
          handleSelectSpot(filteredSpots[index], index);
        }
      }
    } catch {
      // ignore
    }
  };

  const handleCall = (spot: VetSpot) => {
    Linking.openURL(`tel:${spot.phone}`);
  };

  const handleBook = (spot: VetSpot) => {
    showAlert({
      type: 'info',
      title: 'RESERVASI DOKTER HEWAN',
      message: `Buat jadwal konsultasi & pemeriksaan dengan ${spot.doctorInCharge} di ${spot.name}?`,
      buttons: [
        { text: 'Batal', variant: 'cancel', onPress: hideAlert },
        {
          text: 'Konfirmasi',
          variant: 'primary',
          onPress: () => {
            hideAlert();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            showAlert({
              type: 'success',
              title: 'JADWAL DITERIMA',
              message: `Antrean pemeriksaan di ${spot.name} berhasil dibuat. Kami telah mengirim konfirmasi via WhatsApp.`,
              buttons: [{ text: 'Selesai', variant: 'primary', onPress: hideAlert }],
            });
          },
        },
      ],
    });
  };

  return (
    <View style={styles.container}>
      {/* ── 1. LEAFLET OSM CLEAN MAP CANVAS ── */}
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

      {/* ── 2. FLOATING TOP HEADER & SEARCH ── */}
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
                  {USER_LOCATION.label}
                </Text>
              </View>
            </View>
          </View>

          <View style={[styles.searchBar, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <TextInput
              style={[styles.searchInput, { color: textColor }]}
              placeholder="Cari klinik, fasilitas (USG, IGD), dokter..."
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
        </View>

        {/* FAB Re-center Lokasi Saya */}
        <Pressable
          style={[styles.myLocationFab, { backgroundColor: cardBg, borderColor: borderDefault }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            webViewRef.current?.injectJavaScript(`window.centerToUser(); true;`);
          }}
          hitSlop={8}
        >
          <Ionicons name="navigate" size={18} color="#2563EB" />
        </Pressable>
      </SafeAreaView>

      {/* ── 3. BOTTOM CAROUSEL DETAIL CARDS KOMPREHENSIF ── */}
      <View style={[styles.bottomCarouselWrap, { paddingBottom: insets.bottom + 14 }]}>
        <FlatList
          ref={flatListRef}
          data={filteredSpots}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + CARD_SPACING}
          decelerationRate="fast"
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          contentContainerStyle={styles.carouselContent}
          getItemLayout={(_, index) => ({
            length: CARD_WIDTH + CARD_SPACING,
            offset: (CARD_WIDTH + CARD_SPACING) * index,
            index,
          })}
          renderItem={({ item, index }) => {
            const isSelected = item.id === selectedSpotId;

            return (
              <Pressable
                onPress={() => handleSelectSpot(item, index)}
                style={[
                  styles.spotCard,
                  { backgroundColor: cardBg, borderColor: isSelected ? item.color : borderDefault },
                  isSelected && styles.spotCardActive,
                ]}
              >
                {/* Header Gambar & Badge Status */}
                <View style={styles.cardImageContainer}>
                  <Image source={{ uri: item.image }} style={styles.cardImage} />
                  
                  {/* Badge Buka / Tutup */}
                  <View style={[styles.statusBadge, { backgroundColor: item.isOpen ? '#059669' : '#DC2626' }]}>
                    <Text style={styles.statusBadgeText}>
                      {item.isOpen ? 'Buka Sekarang' : 'Tutup'}
                    </Text>
                  </View>

                  {/* Badge 24H Emergency */}
                  {item.isEmergency24h && (
                    <View style={styles.emergencyBadge}>
                      <MaterialCommunityIcons name="ambulance" size={12} color="#FFFFFF" />
                      <Text style={styles.emergencyText}>IGD 24 Jam</Text>
                    </View>
                  )}

                  {/* Distance & ETA Pill */}
                  <View style={styles.etaPill}>
                    <Ionicons name="car" size={11} color="#FFFFFF" />
                    <Text style={styles.etaPillText}>{item.distance} • {item.eta}</Text>
                  </View>
                </View>

                {/* Detail Klinik */}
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

                  {/* Facility Tags */}
                  <View style={styles.tagsRow}>
                    {item.facilities.slice(0, 3).map((facility, fIdx) => (
                      <View key={fIdx} style={[styles.tagPill, { backgroundColor: `${item.color}15` }]}>
                        <Text style={[styles.tagText, { color: item.color }]}>{facility}</Text>
                      </View>
                    ))}
                  </View>

                  {/* Action Buttons */}
                  <View style={styles.actionRow}>
                    <Pressable
                      onPress={() => handleCall(item)}
                      style={[styles.callBtn, { borderColor: borderDefault }]}
                    >
                      <Ionicons name="call-outline" size={15} color={textColor} />
                      <Text style={[styles.callBtnText, { color: textColor }]}>Hubungi</Text>
                    </Pressable>

                    <Pressable
                      onPress={() => handleBook(item)}
                      style={[styles.bookBtn, { backgroundColor: item.color }]}
                    >
                      <Text style={styles.bookBtnText}>Buat Janji</Text>
                      <Ionicons name="chevron-forward" size={13} color="#FFFFFF" />
                    </Pressable>
                  </View>
                </View>
              </Pressable>
            );
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    zIndex: 20,
  },
  searchHeaderWrapper: {
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 17,
    letterSpacing: -0.3,
  },
  myLocationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  greenLiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  myLocationText: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 46,
    borderRadius: 14,
    borderWidth: 1.2,
    paddingHorizontal: 14,
    gap: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  searchInput: {
    flex: 1,
    fontFamily: THEME.font.medium,
    fontSize: 13,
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
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  bottomCarouselWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },
  carouselContent: {
    paddingHorizontal: 16,
    gap: CARD_SPACING,
  },
  spotCard: {
    width: CARD_WIDTH,
    borderRadius: 20,
    borderWidth: 1.4,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.14,
        shadowRadius: 14,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  spotCardActive: {
    borderWidth: 2.2,
  },
  cardImageContainer: {
    width: '100%',
    height: 108,
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E2E8F0',
  },
  statusBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  statusBadgeText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
    letterSpacing: 0.2,
  },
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
  emergencyText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
  },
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
  etaPillText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  cardInfo: {
    padding: 12,
    gap: 5,
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spotName: {
    fontFamily: THEME.font.bold,
    fontSize: 14.5,
    letterSpacing: -0.2,
    flex: 1,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
  reviewsCount: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  doctorText: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
  addressText: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginVertical: 3,
  },
  tagPill: {
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 5,
  },
  tagText: {
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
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
  callBtnText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  bookBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
    borderRadius: 9,
  },
  bookBtnText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
});
