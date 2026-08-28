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
import { PetProfile } from '@/features/animal/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_HEIGHT = 360;

export default function PetDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const currentUser = useAuthStore((state) => state.user);

  const [pet, setPet] = useState<PetProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  // Theme Tokens
  const appBackground = useThemeColor({}, 'background');
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const dividerColor = useThemeColor({}, 'divider');
  const primaryTint = useThemeColor({}, 'tint');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const accentColor = useThemeColor({}, 'accent');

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

  useEffect(() => {
    loadPetDetail();
  }, [loadPetDetail]);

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
        message: `Lihat profil paspor ${pet.name} (${pet.breed || pet.species}) di AnimaUnity!`,
      });
    } catch (_) {}
  };

  // Smart Age Formatter
  const formattedAge = useMemo(() => {
    if (!pet) return 'N/A';
    const months = pet.ageMonths;
    if (months === undefined || months === null || months <= 0) {
      if (pet.dateOfBirth) {
        const birth = new Date(pet.dateOfBirth);
        if (!isNaN(birth.getTime())) {
          const diffMonths =
            (new Date().getFullYear() - birth.getFullYear()) * 12 +
            (new Date().getMonth() - birth.getMonth());
          if (diffMonths > 0 && diffMonths < 360) {
            const y = Math.floor(diffMonths / 12);
            const m = diffMonths % 12;
            if (y === 0) return `${m} Bulan`;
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
    return `${y} Tahun${m > 0 ? ` ${m} Bln` : ''}`;
  }, [pet]);

  // Cek apakah hewan ini milik user yang sedang login
  const isOwner = useMemo(() => {
    if (!pet || !currentUser?.id) return false;
    return pet.userId === currentUser.id || !pet.shelterId;
  }, [pet, currentUser?.id]);

  if (loading) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: appBackground }]}>
        <ActivityIndicator size="large" color={primaryTint} />
        <Text style={[styles.loadingText, { color: textSecondary }]}>Menghubungkan Paspor Hewan...</Text>
      </View>
    );
  }

  if (error || !pet) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: appBackground, paddingTop: insets.top }]}>
        <View style={[styles.errorIconWrap, { backgroundColor: subtleBgAccent }]}>
          <Ionicons name="alert-circle" size={40} color={accentColor} />
        </View>
        <Text style={[styles.errorTitle, { color: textColor }]}>Profil Tidak Ditemukan</Text>
        <Text style={[styles.errorDesc, { color: textSecondary }]}>
          {error || 'Data hewan peliharaan ini tidak tersedia atau sudah dihapus.'}
        </Text>
        <Pressable
          style={[styles.retryBtn, { backgroundColor: primaryTint }]}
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

  const isMale = pet.gender?.toUpperCase() === 'MALE';

  return (
    <View style={[styles.container, { backgroundColor: appBackground }]}>
      {/* ── Floating Header Actions ── */}
      <View style={[styles.floatingHeader, { top: insets.top + 8 }]}>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            router.back();
          }}
          style={styles.floatingNavBtn}
          hitSlop={10}
        >
          <Ionicons name="arrow-back" size={19} color="#FFFFFF" />
        </Pressable>

        <View style={styles.floatingHeaderRight}>
          {/* Tombol QR Code Digital Passport */}
          <Pressable
            onPress={() => {
              Haptics.selectionAsync();
              router.push(`/pet/${pet.id}/passport` as any);
            }}
            style={styles.floatingNavBtn}
            hitSlop={10}
          >
            <Ionicons name="qr-code-outline" size={18} color="#FFFFFF" />
          </Pressable>

          <Pressable onPress={handleShare} style={styles.floatingNavBtn} hitSlop={10}>
            <Ionicons name="share-social-outline" size={18} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Immersive Full-Bleed Carousel ── */}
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

          {/* Photo Counter & Dot Indicator */}
          {galleryPhotos.length > 1 && (
            <View style={styles.heroIndicatorBar}>
              <View style={styles.heroCounterPill}>
                <Ionicons name="images" size={10} color="#FFFFFF" />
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
                        backgroundColor: i === activePhotoIndex ? '#FFFFFF' : 'rgba(255,255,255,0.45)',
                        width: i === activePhotoIndex ? 18 : 6,
                      },
                    ]}
                  />
                ))}
              </View>
            </View>
          )}
        </View>

        {/* ── Content Container (Overlapping Card) ── */}
        <View style={[styles.mainSheet, { backgroundColor: appBackground }]}>
          {/* Top Identity Row */}
          <View style={styles.identityHeader}>
            <View style={styles.titleInfo}>
              <View style={styles.nameRow}>
                <Text style={[styles.petName, { color: textColor }]}>{pet.name}</Text>
                <View
                  style={[
                    styles.genderBadge,
                    { backgroundColor: isMale ? '#EBF5FF' : '#FFF0F5' },
                  ]}
                >
                  <Ionicons
                    name={isMale ? 'male' : 'female'}
                    size={13}
                    color={isMale ? '#0284C7' : '#E11D48'}
                  />
                </View>
              </View>
              <Text style={[styles.petBreedSubtitle, { color: textSecondary }]}>
                {pet.breed || pet.species || 'Peliharaan'} • {pet.color || 'Warna Alami'}
              </Text>
            </View>

            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: pet.status === 'AVAILABLE' ? subtleBgSuccess : subtleBgPrimary,
                },
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: pet.status === 'AVAILABLE' ? successColor : primaryTint },
                ]}
              />
              <Text
                style={[
                  styles.statusBadgeText,
                  { color: pet.status === 'AVAILABLE' ? successColor : primaryTint },
                ]}
              >
                {isOwner ? 'MILIK SAYA' : pet.status || 'ACTIVE'}
              </Text>
            </View>
          </View>

          {/* ── Digital Passport Bento Metrics ── */}
          <View style={styles.bentoGrid}>
            <View style={[styles.bentoCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
              <View style={[styles.bentoIconBox, { backgroundColor: subtleBgPrimary }]}>
                <Ionicons name="sparkles" size={15} color={primaryTint} />
              </View>
              <Text style={[styles.bentoLabel, { color: textSecondary }]}>UMUR</Text>
              <Text style={[styles.bentoValue, { color: textColor }]}>{formattedAge}</Text>
            </View>

            <View style={[styles.bentoCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
              <View style={[styles.bentoIconBox, { backgroundColor: subtleBgInfo }]}>
                <Ionicons name="scale-outline" size={15} color={infoColor} />
              </View>
              <Text style={[styles.bentoLabel, { color: textSecondary }]}>UKURAN</Text>
              <Text style={[styles.bentoValue, { color: textColor }]}>
                {pet.size ? pet.size.toUpperCase() : 'MEDIUM'}
              </Text>
            </View>

            {/* Klik Bento Card Paspor Langsung Membuka passport.tsx */}
            <Pressable
              style={({ pressed }) => [
                styles.bentoCard,
                { backgroundColor: cardBg, borderColor: borderDefault, opacity: pressed ? 0.75 : 1 },
              ]}
              onPress={() => {
                Haptics.selectionAsync();
                router.push(`/pet/${pet.id}/passport` as any);
              }}
            >
              <View style={[styles.bentoIconBox, { backgroundColor: subtleBgSuccess }]}>
                <Ionicons name="shield-checkmark" size={15} color={successColor} />
              </View>
              <Text style={[styles.bentoLabel, { color: textSecondary }]}>PASPOR</Text>
              <Text style={[styles.bentoValue, { color: successColor }]}>Terverifikasi</Text>
            </Pressable>
          </View>

          {/* ── Digital Chip & Origin Verification Card ── */}
          <View style={[styles.cardContainer, { backgroundColor: cardBg, borderColor: borderDefault }]}>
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

            <View style={[styles.cardDivider, { backgroundColor: dividerColor }]} />

            <View style={styles.metaCardRow}>
              <View style={[styles.metaIconWrap, { backgroundColor: subtleBgPrimary }]}>
                <Ionicons name="hardware-chip-outline" size={18} color={primaryTint} />
              </View>
              <View style={styles.metaTextGroup}>
                <Text style={[styles.metaLabel, { color: textSecondary }]}>MICROCHIP NFC ID</Text>
                <Text style={[styles.metaTitle, { color: textColor }]}>
                  {pet.microchipId ? `#${pet.microchipId.toUpperCase()}` : 'Belum Dipasang'}
                </Text>
              </View>
            </View>
          </View>

          {/* ── Distinctive Traits Box ── */}
          {pet.distinctiveFeatures && (
            <View style={[styles.traitsContainer, { backgroundColor: subtleBgPrimary, borderColor: borderDefault }]}>
              <View style={styles.traitsHeader}>
                <Ionicons name="star" size={15} color={primaryTint} />
                <Text style={[styles.traitsTitle, { color: primaryTint }]}>Ciri Khusus & Karakter</Text>
              </View>
              <Text style={[styles.traitsBody, { color: textColor }]}>
                {pet.distinctiveFeatures}
              </Text>
            </View>
          )}

          {/* ── Description Section ── */}
          <View style={styles.descriptionBlock}>
            <Text style={[styles.sectionHeading, { color: textColor }]}>Tentang {pet.name}</Text>
            <Text style={[styles.descriptionText, { color: textSecondary }]}>
              {pet.description || 'Pemilik belum menambahkan deskripsi lengkap untuk profil hewan ini.'}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* ── Bottom Action Dock ── */}
      <View
        style={[
          styles.bottomDock,
          {
            backgroundColor: appBackground,
            borderTopColor: dividerColor,
            paddingBottom: Math.max(insets.bottom, 16),
          },
        ]}
      >
        {isOwner ? (
          <View style={styles.ownerActionsRow}>
            <Pressable
              style={({ pressed }) => [
                styles.secondaryDockBtn,
                { backgroundColor: cardBg, borderColor: borderDefault, opacity: pressed ? 0.75 : 1 },
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push(`/pet/${pet.id}/edit` as any);
              }}
            >
              <Ionicons name="create-outline" size={18} color={textColor} />
              <Text style={[styles.secondaryDockBtnText, { color: textColor }]}>Edit</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.primaryDockBtn,
                { backgroundColor: primaryTint, opacity: pressed ? 0.88 : 1 },
              ]}
              onPress={() => {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                router.push(`/pet/${pet.id}/medical-log` as any);
              }}
            >
              <Ionicons name="document-text-outline" size={18} color="#FFFFFF" />
              <Text style={styles.primaryDockBtnText}>Paspor & Log Medis</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.adoptButton,
              { backgroundColor: primaryTint, opacity: pressed ? 0.88 : 1 },
            ]}
            onPress={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              router.push({
                pathname: '/(tabs)/community',
                params: { adoptPetId: pet.id, petName: pet.name },
              });
            }}
          >
            <Ionicons name="heart" size={19} color="#FFFFFF" />
            <Text style={styles.adoptButtonText}>Ajukan Adopsi {pet.name}</Text>
          </Pressable>
        )}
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

  // Floating Header
  floatingHeader: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  floatingNavBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  scrollContent: {
    paddingBottom: 120,
  },

  // Hero Carousel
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
    bottom: 24,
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
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 8,
  },
  heroCounterText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 11,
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

  // Content Sheet
  mainSheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -20,
    paddingTop: 24,
    paddingHorizontal: THEME.container.padding,
    gap: 20,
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
    fontSize: 26,
    letterSpacing: -0.5,
  },
  genderBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  petBreedSubtitle: {
    fontFamily: THEME.font.medium,
    fontSize: 14,
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.border.pillRadius,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
    letterSpacing: 0.3,
  },

  // Bento Metrics
  bentoGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  bentoCard: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    gap: 4,
  },
  bentoIconBox: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  bentoLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
    letterSpacing: 0.6,
  },
  bentoValue: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },

  // Meta Cards
  cardContainer: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  metaCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metaIconWrap: {
    width: 38,
    height: 38,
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
    fontSize: 9.5,
    letterSpacing: 0.5,
  },
  metaTitle: {
    fontFamily: THEME.font.semiBold,
    fontSize: 13.5,
  },
  cardDivider: {
    height: 1,
  },

  // Traits
  traitsContainer: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    gap: 8,
  },
  traitsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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

  // Description
  descriptionBlock: {
    gap: 8,
  },
  sectionHeading: {
    fontFamily: THEME.font.bold,
    fontSize: 17,
    letterSpacing: -0.2,
  },
  descriptionText: {
    fontFamily: THEME.font.regular,
    fontSize: 14,
    lineHeight: 22,
  },

  // Bottom Dock
  bottomDock: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: THEME.container.padding,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  ownerActionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryDockBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1,
    gap: 6,
  },
  secondaryDockBtnText: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
  },
  primaryDockBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: THEME.border.pillRadius,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  primaryDockBtnText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 14.5,
  },
  adoptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: THEME.border.pillRadius,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  adoptButtonText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 15,
  },
});
