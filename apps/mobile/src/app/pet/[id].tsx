// apps/mobile/src/app/pet/[id].tsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  Dimensions,
  ActivityIndicator,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Share,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuthStore } from '@/store/useAuthStore';
import { animalApi } from '@/features/animal/services/animalApi';
import { petService } from '@/services/api/pet.service';
import { MedicalSummarySection } from '@/components/MedicalSummarySection';
import { PublicMedicalRecordDto } from '@animaunity/api-client';
import { PetProfile } from '@/features/animal/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_HEIGHT = 400;

export default function PetDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const currentUser = useAuthStore((state) => state.user);

  const [pet, setPet] = useState<PetProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [medicalSummary, setMedicalSummary] = useState<PublicMedicalRecordDto[]>([]);
  const [summaryLoading, setSummaryLoading] = useState(true);

  // Theme Tokens
  const appBackground = useThemeColor({}, 'background');
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const accentColor = useThemeColor({}, 'accent');
  const genderMaleColor = useThemeColor({}, 'genderMale') || '#0284C7';
  const genderFemaleColor = useThemeColor({}, 'genderFemale') || '#E11D48';

  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');

  const loadPetDetail = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      const data = await animalApi.getPetById(id);
      setPet(data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal memuat profil hewan');
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadMedicalSummary = useCallback(async () => {
    if (!id) return;
    try {
      setSummaryLoading(true);
      const data = await petService.getMedicalSummary(id);
      setMedicalSummary(data);
    } catch (err) {
      console.warn('[MedicalSummary] Failed to fetch:', err);
    } finally {
      setSummaryLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadPetDetail();
    loadMedicalSummary();
  }, [loadPetDetail, loadMedicalSummary]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    if (slide !== activePhotoIndex) {
      setActivePhotoIndex(slide);
    }
  };

  const handleShare = async () => {
    if (!pet) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      await Share.share({
        title: `Paspor Digital AnimaUnity - ${pet.name}`,
        message: `🛡️ Paspor Digital Resmi AnimaUnity\nNama: ${pet.name}\nSpesies: ${pet.species}\nMicrochip: ${pet.microchipId || 'N/A'}\nVerifikasi Identitas: animaunity://passport/${pet.id}`,
      });
    } catch (_) {}
  };

  const formattedAge = useMemo(() => {
    if (!pet) return 'N/A';
    const months = pet.ageMonths;
    if (months === undefined || months === null || months <= 0) {
      if (pet.dateOfBirth) {
        const birth = new Date(pet.dateOfBirth);
        if (!isNaN(birth.getTime())) {
          const now = new Date();
          const diffMonths =
            (now.getFullYear() - birth.getFullYear()) * 12 +
            (now.getMonth() - birth.getMonth());
          if (diffMonths > 0 && diffMonths < 360) {
            const y = Math.floor(diffMonths / 12);
            const m = diffMonths % 12;
            if (y === 0) return `${m} Bln`;
            return `${y} Thn ${m} Bln`;
          }
        }
      }
      return 'Usia N/A';
    }
    if (months > 360) return 'Dewasa';
    if (months < 12) return `${months} Bulan`;
    const y = Math.floor(months / 12);
    const m = months % 12;
    return `${y} Thn${m > 0 ? ` ${m} Bln` : ''}`;
  }, [pet]);

  const formattedSize = useMemo(() => {
    if (!pet?.size) return 'Medium';
    switch (pet.size.toUpperCase()) {
      case 'S':
      case 'SMALL':
        return 'Small (S)';
      case 'M':
      case 'MEDIUM':
        return 'Medium (M)';
      case 'L':
      case 'LARGE':
        return 'Large (L)';
      case 'XL':
      case 'EXTRA_LARGE':
        return 'Extra Large';
      default:
        return pet.size;
    }
  }, [pet?.size]);

  const formattedMicrochip = useMemo(() => {
    if (!pet?.microchipId) {
      return `#${pet?.id ? pet.id.slice(0, 8).toUpperCase() : 'N/A'}`;
    }
    return pet.microchipId.startsWith('#') ? pet.microchipId : `#${pet.microchipId}`;
  }, [pet?.microchipId, pet?.id]);

  const isOwner = useMemo(() => {
    if (!pet || !currentUser?.id) return false;
    return pet.userId === currentUser.id || !pet.shelterId;
  }, [pet, currentUser?.id]);

  if (loading) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: appBackground }]}>
        <ActivityIndicator size="large" color={primaryTint} />
        <Text style={[styles.loadingText, { color: textSecondary }]}>Menghubungkan Paspor Digital...</Text>
      </View>
    );
  }

  if (error || !pet) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: appBackground, paddingTop: insets.top }]}>
        <View style={[styles.errorIconWrap, { backgroundColor: subtleBgAccent }]}>
          <Ionicons name="alert-circle" size={38} color={accentColor} />
        </View>
        <Text style={[styles.errorTitle, { color: textColor }]}>Profil Tidak Ditemukan</Text>
        <Text style={[styles.errorDesc, { color: textSecondary }]}>
          {error || 'Data hewan peliharaan ini tidak tersedia atau sudah dihapus.'}
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.retryBtn,
            { backgroundColor: primaryTint, opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={loadPetDetail}
        >
          <Text style={styles.retryBtnText}>Muat Ulang</Text>
        </Pressable>
      </View>
    );
  }

  const galleryPhotos = pet.photoUrls?.length
    ? pet.photoUrls
    : pet.photos?.length
    ? pet.photos.map((p) => p.photoUrl)
    : pet.photoPath
    ? [pet.photoPath]
    : ['https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&q=80'];

  const isMale = pet.gender?.toUpperCase() === 'MALE' || pet.gender?.toUpperCase() === 'M';

  return (
    <View style={[styles.container, { backgroundColor: appBackground }]}>
      {/* ── 1. Floating Glassmorphic Header ── */}
      <View style={[styles.floatingHeader, { top: insets.top + 10 }]}>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            router.back();
          }}
          style={({ pressed }) => [styles.glassHeaderBtn, pressed && styles.btnPressed]}
          hitSlop={10}
        >
          <Ionicons name="arrow-back" size={19} color="#FFFFFF" />
        </Pressable>

        <View style={styles.floatingHeaderRight}>
          <Pressable
            onPress={() => {
              Haptics.selectionAsync();
              router.push(`/pet/${pet.id}/passport` as any);
            }}
            style={({ pressed }) => [styles.glassHeaderBtn, pressed && styles.btnPressed]}
            hitSlop={10}
          >
            <Ionicons name="qr-code-outline" size={18} color="#FFFFFF" />
          </Pressable>

          <Pressable
            onPress={handleShare}
            style={({ pressed }) => [styles.glassHeaderBtn, pressed && styles.btnPressed]}
            hitSlop={10}
          >
            <Ionicons name="share-social-outline" size={18} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 20) + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── 2. Immersive Full-Bleed Carousel ── */}
        <View style={styles.heroWrapper}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            style={styles.heroScroll}
          >
            {galleryPhotos.map((url, idx) => (
              <View key={`${url}-${idx}`} style={styles.slideItem}>
                <Image source={{ uri: url }} style={styles.heroImage} resizeMode="cover" />
              </View>
            ))}
          </ScrollView>

          {galleryPhotos.length > 1 && (
            <View style={styles.heroIndicatorBar}>
              <View style={styles.heroCounterPill}>
                <Ionicons name="images-outline" size={11} color="#FFFFFF" />
                <Text style={styles.heroCounterText}>
                  {activePhotoIndex + 1}/{galleryPhotos.length}
                </Text>
              </View>

              <View style={styles.heroDotsRow}>
                {galleryPhotos.map((_, i) => (
                  <View
                    key={i}
                    style={[
                      styles.heroDot,
                      {
                        backgroundColor: i === activePhotoIndex ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
                        width: i === activePhotoIndex ? 22 : 6,
                      },
                    ]}
                  />
                ))}
              </View>
            </View>
          )}
        </View>

        {/* ── 3. Overlapping Modern Bento Sheet ── */}
        <View style={[styles.mainSheet, { backgroundColor: appBackground }]}>
          {/* Top Identity Header */}
          <View style={styles.identityHeader}>
            <View style={styles.titleInfo}>
              <View style={styles.nameRow}>
                <Text style={[styles.petName, { color: textColor }]}>{pet.name}</Text>
                <View
                  style={[
                    styles.genderPill,
                    {
                      backgroundColor: isMale ? 'rgba(2, 132, 199, 0.12)' : 'rgba(225, 29, 72, 0.12)',
                    },
                  ]}
                >
                  <Ionicons
                    name={isMale ? 'male' : 'female'}
                    size={12}
                    color={isMale ? genderMaleColor : genderFemaleColor}
                  />
                  <Text
                    style={[
                      styles.genderText,
                      { color: isMale ? genderMaleColor : genderFemaleColor },
                    ]}
                  >
                    {isMale ? 'Jantan' : 'Betina'}
                  </Text>
                </View>
              </View>
              <Text style={[styles.petBreedSubtitle, { color: textSecondary }]}>
                {pet.breed || pet.species || 'Domestik'} • {pet.color || 'Warna Alami'}
              </Text>
            </View>

            <View
              style={[
                styles.statusBadge,
                { backgroundColor: isOwner ? subtleBgSuccess : subtleBgPrimary },
              ]}
            >
              <View style={[styles.statusPulseDot, { backgroundColor: isOwner ? successColor : primaryTint }]} />
              <Text
                style={[
                  styles.statusBadgeText,
                  { color: isOwner ? successColor : primaryTint },
                ]}
              >
                {isOwner ? 'MILIK SAYA' : pet.status || 'TERVERIFIKASI'}
              </Text>
            </View>
          </View>

          {/* ── 4. ASYMMETRICAL SAAS BENTO GRID ── */}
          <View style={styles.bentoContainer}>
            {/* HERO PASSPORT TILE */}
            <Pressable
              style={({ pressed }) => [
                styles.passportHeroTile,
                {
                  backgroundColor: cardBg,
                  borderColor: borderDefault || 'rgba(16, 185, 129, 0.2)',
                },
                pressed && styles.cardPressed,
              ]}
              onPress={() => {
                Haptics.selectionAsync();
                router.push(`/pet/${pet.id}/passport` as any);
              }}
            >
              <View style={[styles.ambientGlow, { backgroundColor: primaryTint }]} />
              <Ionicons name="shield-checkmark" size={80} color={primaryTint} style={styles.watermarkIcon} />

              <View style={styles.passportHeroTop}>
                <View style={[styles.iconCircleBadge, { backgroundColor: subtleBgSuccess }]}>
                  <Ionicons name="finger-print-outline" size={18} color={successColor} />
                </View>
                <View style={[styles.verifiedPill, { backgroundColor: subtleBgSuccess }]}>
                  <Text style={[styles.verifiedPillText, { color: successColor }]}>E-PASSPORT READY</Text>
                </View>
              </View>

              <View style={styles.passportHeroBottom}>
                <View>
                  <Text style={[styles.passportHeroTitle, { color: textColor }]}>Paspor Digital Resmi</Text>
                  <Text style={[styles.passportHeroSub, { color: textSecondary }]}>Ketuk untuk QR & sertifikat identitas</Text>
                </View>
                <View style={[styles.heroArrowBtn, { backgroundColor: subtleBgPrimary }]}>
                  <Ionicons name="arrow-forward" size={14} color={primaryTint} />
                </View>
              </View>
            </Pressable>

            {/* DUAL SPLIT ROW */}
            <View style={styles.bentoSplitRow}>
              {/* Umur */}
              <View style={[styles.bentoSplitCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
                <View style={[styles.splitIconBox, { backgroundColor: subtleBgPrimary }]}>
                  <Ionicons name="sparkles" size={16} color={primaryTint} />
                </View>
                <View style={styles.splitContent}>
                  <Text style={[styles.splitLabel, { color: textSecondary }]}>ESTIMASI UMUR</Text>
                  <Text style={[styles.splitValue, { color: textColor }]}>{formattedAge}</Text>
                </View>
              </View>

              {/* Ukuran Tubuh */}
              <View style={[styles.bentoSplitCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
                <View style={[styles.splitIconBox, { backgroundColor: subtleBgInfo }]}>
                  <Ionicons name="resize-outline" size={16} color={infoColor} />
                </View>
                <View style={styles.splitContent}>
                  <Text style={[styles.splitLabel, { color: textSecondary }]}>UKURAN TUBUH</Text>
                  <Text style={[styles.splitValue, { color: textColor }]}>{formattedSize}</Text>
                </View>
              </View>
            </View>
          </View>

          {/* ── 5. ORIGIN & NFC MICROCHIP CARD ── */}
          <View style={[styles.infoTileCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <View style={styles.metaCardRow}>
              <View style={[styles.metaIconWrap, { backgroundColor: subtleBgInfo }]}>
                <Ionicons name="home-outline" size={18} color={infoColor} />
              </View>
              <View style={styles.metaTextGroup}>
                <Text style={[styles.metaLabel, { color: textSecondary }]}>PENGASUH / SHELTER</Text>
                <Text style={[styles.metaTitle, { color: textColor }]}>
                  {pet.shelterName || 'Adopsi Mandiri (U2U)'}
                </Text>
              </View>
            </View>

            <View style={[styles.cardDivider, { backgroundColor: borderDefault || 'rgba(0,0,0,0.06)' }]} />

            <View style={styles.metaCardRow}>
              <View style={[styles.metaIconWrap, { backgroundColor: subtleBgPrimary }]}>
                <Ionicons name="hardware-chip-outline" size={18} color={primaryTint} />
              </View>
              <View style={styles.metaTextGroup}>
                <Text style={[styles.metaLabel, { color: textSecondary }]}>MICROCHIP NFC ID</Text>
                <View style={styles.chipTextRow}>
                  <Text style={[styles.chipMonoText, { color: textColor }]}>{formattedMicrochip}</Text>
                  <View style={[styles.chipLiveTag, { backgroundColor: subtleBgSuccess }]}>
                    <Text style={[styles.chipLiveTagText, { color: successColor }]}>ACTIVE</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* ── 6. CIRI KHUSUS & KARAKTER ── */}
          <MedicalSummarySection data={medicalSummary} isLoading={summaryLoading} />
          {pet.distinctiveFeatures ? (
            <View style={[styles.traitsContainer, { backgroundColor: subtleBgPrimary, borderColor: borderDefault }]}>
              <View style={styles.traitsHeader}>
                <View style={[styles.starIconBox, { backgroundColor: primaryTint }]}>
                  <Ionicons name="star" size={12} color="#FFFFFF" />
                </View>
                <Text style={[styles.traitsTitle, { color: primaryTint }]}>Ciri Khusus & Karakteristik</Text>
              </View>
              <Text style={[styles.traitsBody, { color: textColor }]}>
                {pet.distinctiveFeatures}
              </Text>
            </View>
          ) : null}

          {/* ── 7. DESKRIPSI PROFIL ── */}
          <View style={styles.descriptionBlock}>
            <Text style={[styles.sectionHeading, { color: textColor }]}>Tentang {pet.name}</Text>
            <Text style={[styles.descriptionText, { color: textSecondary }]}>
              {pet.description || 'Pemilik belum menambahkan cerita atau deskripsi lengkap mengenai kebiasaan hewan ini.'}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* ── 8. FLOATING ISLAND DOCK (SAAS 2026 CAPSULE) ── */}
      <View
        pointerEvents="box-none"
        style={[styles.floatingDockWrapper, { bottom: Math.max(insets.bottom, 16) }]}
      >
        <View style={[styles.islandDock, { backgroundColor: cardBg, borderColor: borderDefault || 'rgba(0,0,0,0.08)' }]}>
          {isOwner ? (
            <>
              {/* Squircle Edit Icon Button */}
              <Pressable
                style={({ pressed }) => [
                  styles.dockSquareBtn,
                  { backgroundColor: subtleBgPrimary, borderColor: borderDefault },
                  pressed && styles.btnPressed,
                ]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push(`/pet/${pet.id}/edit` as any);
                }}
                hitSlop={6}
              >
                <Ionicons name="create-outline" size={19} color={textColor} />
              </Pressable>

              {/* Primary Capsule Action Pill */}
              <Pressable
                style={({ pressed }) => [
                  styles.dockPrimaryPill,
                  { backgroundColor: primaryTint },
                  pressed && styles.btnPressed,
                ]}
                onPress={() => {
                  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                  router.push(`/pet/${pet.id}/medical-log` as any);
                }}
              >
                <Ionicons name="document-text-outline" size={18} color="#FFFFFF" />
                <Text style={styles.dockPrimaryText}>Paspor & Log Medis</Text>
              </Pressable>
            </>
          ) : (
            <Pressable
              style={({ pressed }) => [
                styles.dockPrimaryPill,
                { backgroundColor: primaryTint, width: '100%' },
                pressed && styles.btnPressed,
              ]}
              onPress={() => {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                router.push({
                  pathname: '/(tabs)/community',
                  params: { adoptPetId: pet.id, petName: pet.name },
                });
              }}
            >
              <Ionicons name="heart" size={18} color="#FFFFFF" />
              <Text style={styles.dockPrimaryText}>Ajukan Adopsi {pet.name}</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: THEME.container.padding,
  },
  loadingText: {
    fontFamily: THEME.font.medium,
    fontSize: 14,
    marginTop: 14,
  },
  errorIconWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  errorTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 19,
    letterSpacing: -0.3,
  },
  errorDesc: {
    fontFamily: THEME.font.regular,
    fontSize: 13.5,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  retryBtn: {
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: THEME.border.pillRadius,
  },
  retryBtnText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 13.5,
  },

  // ── Glassmorphic Floating Header ──
  floatingHeader: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  glassHeaderBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
  },
  btnPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.96 }],
  },
  floatingHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  scrollContent: {
    // Ruang bawah diisi secara dinamis melalui inline style
  },

  // ── Hero Carousel ──
  heroWrapper: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
    position: 'relative',
    backgroundColor: '#0F172A',
  },
  heroScroll: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
  },
  slideItem: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroIndicatorBar: {
    position: 'absolute',
    bottom: 34,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroCounterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  heroCounterText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
  },
  heroDotsRow: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  heroDot: {
    height: 5,
    borderRadius: 3,
  },

  // ── Content Sheet ──
  mainSheet: {
  borderTopLeftRadius: 30,
  borderTopRightRadius: 30,
  marginTop: -24,
  paddingTop: 24,
  paddingHorizontal: THEME.container.padding,
  gap: 18,
  // Shadow lembut di iOS
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: -4 },
  shadowOpacity: 0.05,
  shadowRadius: 12,
  // Matikan garis border & hardware shadow di Android
  elevation: 0,
  borderWidth: 0,
},

  identityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  petName: {
    fontFamily: THEME.font.bold,
    fontSize: 27,
    letterSpacing: -0.6,
  },
  genderPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3.5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  genderText: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
  },
  petBreedSubtitle: {
    fontFamily: THEME.font.medium,
    fontSize: 13.5,
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  statusPulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
    letterSpacing: 0.4,
  },

  // ── Bento Grid ──
  bentoContainer: {
    gap: 10,
  },
  passportHeroTile: {
    borderRadius: 22,
    borderWidth: 1.2,
    padding: 16,
    gap: 12,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  ambientGlow: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 90,
    height: 90,
    borderRadius: 45,
    opacity: 0.07,
  },
  watermarkIcon: {
    position: 'absolute',
    bottom: -15,
    right: -10,
    opacity: 0.05,
    transform: [{ rotate: '-10deg' }],
  },
  passportHeroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconCircleBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedPill: {
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  verifiedPillText: {
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
    letterSpacing: 0.5,
  },
  passportHeroBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  passportHeroTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.2,
  },
  passportHeroSub: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    marginTop: 1,
  },
  heroArrowBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },

  bentoSplitRow: {
    flexDirection: 'row',
    gap: 10,
  },
  bentoSplitCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1.2,
    padding: 12,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 1,
  },
  splitIconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  splitContent: {
    flex: 1,
    gap: 1,
  },
  splitLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.5,
  },
  splitValue: {
    fontFamily: THEME.font.bold,
    fontSize: 13.5,
    letterSpacing: -0.2,
  },

  // ── Info Tile Card ──
  infoTileCard: {
    borderRadius: 22,
    borderWidth: 1.2,
    padding: 16,
    gap: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  metaCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metaIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaTextGroup: {
    flex: 1,
    gap: 2,
  },
  metaLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.5,
  },
  metaTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 13.5,
  },
  chipTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chipMonoText: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    letterSpacing: 0.5,
  },
  chipLiveTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  chipLiveTagText: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 0.5,
  },
  cardDivider: {
    height: StyleSheet.hairlineWidth,
  },

  // ── Traits ──
  traitsContainer: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 1.2,
    gap: 8,
  },
  traitsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  starIconBox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  traitsTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    letterSpacing: 0.2,
  },
  traitsBody: {
    fontFamily: THEME.font.medium,
    fontSize: 13,
    lineHeight: 20,
  },

  // ── Description ──
  descriptionBlock: {
    gap: 6,
  },
  sectionHeading: {
    fontFamily: THEME.font.bold,
    fontSize: 16.5,
    letterSpacing: -0.3,
  },
  descriptionText: {
    fontFamily: THEME.font.regular,
    fontSize: 13.5,
    lineHeight: 21,
  },

  // ── Floating Island Dock (2026 SaaS Capsule) ──
  floatingDockWrapper: {
    position: 'absolute',
    left: 20,
    right: 20,
    zIndex: 30,
    alignItems: 'center',
  },
  islandDock: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 26,
    borderWidth: 1.2,
    gap: 10,
    width: '100%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  dockSquareBtn: {
    width: 48,
    height: 48,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dockPrimaryPill: {
    flex: 1,
    height: 48,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dockPrimaryText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 14,
    letterSpacing: 0.2,
  },
});
