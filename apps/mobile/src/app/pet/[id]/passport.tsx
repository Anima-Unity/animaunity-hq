// apps/mobile/src/app/pet/[id]/passport.tsx
import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  Pressable,
  ActivityIndicator,
  Share,
  Linking,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';
import { animalApi } from '@/features/animal/services/animalApi';
import { PetProfile } from '@/features/animal/types';

const APP_LOGO = require('../../../../assets/images/icon.png');

export default function DigitalPassportScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const [loading, setLoading] = useState(true);
  const [pet, setPet] = useState<PetProfile | null>(null);

  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const appBackground = useThemeColor({}, 'background');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const successColor = useThemeColor({}, 'success');

  const fetchPet = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      const data = await animalApi.getPetById(id);
      setPet(data);
    } catch (err: any) {
      showAlert({
        type: 'error',
        title: 'GAGAL MEMUAT',
        message: 'Gagal memuat paspor digital hewan.',
        buttons: [
          {
            text: 'Kembali',
            variant: 'primary',
            onPress: () => {
              hideAlert();
              router.back();
            },
          },
        ],
      });
    } finally {
      setLoading(false);
    }
  }, [id, showAlert, hideAlert, router]);

  useEffect(() => {
    fetchPet();
  }, [fetchPet]);

  const mainPhoto =
    pet?.photos?.[0]?.photoUrl ||
    pet?.photoUrls?.[0] ||
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800';

  const passportUrl = `https://animaunity.app/passport/${pet?.id}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&ecc=H&data=${encodeURIComponent(passportUrl)}`;
  const isMale = pet?.gender?.toUpperCase() === 'MALE';

  // ── Share Teks & URL Paspor Terverifikasi ──
  const handleSharePassport = async () => {
    if (!pet) return;
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      await Share.share({
        title: `Paspor Digital AnimaUnity - ${pet.name}`,
        message: `🛡️ Paspor Digital Resmi AnimaUnity\nNama: ${pet.name}\nSpesies: ${pet.species}\nMicrochip: ${pet.microchipId || 'N/A'}\nVerifikasi Identitas: ${passportUrl}`,
      });
    } catch (error) {
      console.error('Error sharing passport:', error);
    }
  };

  // ── Buka Versi Cetak / Web Paspor ──
  const handleOpenWebPassport = () => {
    Haptics.selectionAsync();
    Linking.openURL(passportUrl);
  };

  const showShareOptions = () => {
    Haptics.selectionAsync();
    showAlert({
      type: 'info',
      title: 'BAGIKAN PASPOR',
      message: 'Pilih tindakan untuk paspor digital hewan Anda:',
      buttons: [
        {
          text: 'Bagikan Tautan Verifikasi',
          variant: 'primary',
          onPress: () => {
            hideAlert();
            handleSharePassport();
          },
        },
        {
          text: 'Buka Halaman Web Paspor',
          variant: 'secondary',
          onPress: () => {
            hideAlert();
            handleOpenWebPassport();
          },
        },
        {
          text: 'Batal',
          variant: 'cancel',
          onPress: hideAlert,
        },
      ],
    });
  };

  if (loading || !pet) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: appBackground }]}>
        <ActivityIndicator size="large" color={primaryTint} />
        <Text style={[styles.loadingText, { color: textSecondary }]}>Mempersiapkan Paspor Digital...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      {/* ── Header Bar ── */}
      <View style={styles.headerBar}>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            router.back();
          }}
          style={[styles.backBtn, { backgroundColor: cardBg, borderColor: borderDefault }]}
          hitSlop={10}
        >
          <Ionicons name="arrow-back" size={18} color={textColor} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: textColor }]}>Paspor Digital</Text>
        <Pressable
          onPress={showShareOptions}
          style={[styles.backBtn, { backgroundColor: cardBg, borderColor: borderDefault }]}
          hitSlop={10}
        >
          <Ionicons name="share-outline" size={18} color={textColor} />
        </Pressable>
      </View>

      <View style={styles.content}>
        {/* ── Passport Bento Card ── */}
        <View style={[styles.passportCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
          {/* Brand Header */}
          <View style={styles.cardHeader}>
            <View style={styles.brandRow}>
              <View style={[styles.logoIconBox, { borderColor: borderDefault }]}>
                <Image source={APP_LOGO} style={styles.appLogoAdjusted} resizeMode="cover" />
              </View>
              <View style={styles.brandTitleWrap}>
                <Text style={[styles.brandText, { color: textColor }]}>ANIMA UNITY</Text>
                <Text style={[styles.brandSubText, { color: textSecondary }]}>OFFICIAL PASSPORT</Text>
              </View>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: subtleBgSuccess }]}>
              <Ionicons name="shield-checkmark" size={12} color={successColor} />
              <Text style={[styles.statusBadgeText, { color: successColor }]}>VERIFIED</Text>
            </View>
          </View>

          {/* Pet Identity Details */}
          <View style={styles.profileSection}>
            <Image source={{ uri: mainPhoto }} style={styles.petAvatar} />
            <View style={styles.petIdentity}>
              <Text style={[styles.petName, { color: textColor }]}>{pet.name}</Text>
              <Text style={[styles.petBreed, { color: textSecondary }]}>
                {pet.breed || pet.species} · {isMale ? 'Jantan ♂' : 'Betina ♀'}
              </Text>
              <View style={[styles.chipBadge, { backgroundColor: appBackground, borderColor: borderDefault }]}>
                <Ionicons name="hardware-chip-outline" size={14} color={primaryTint} />
                <Text style={[styles.chipText, { color: textColor }]}>
                  {pet.microchipId ? `#${pet.microchipId.replace('#', '')}` : `#${pet.id.slice(0, 10).toUpperCase()}`}
                </Text>
              </View>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: borderDefault }]} />

          {/* QR Code with Snug Center Logo */}
          <View style={styles.qrSection}>
            <View style={[styles.qrWrapper, { borderColor: borderDefault }]}>
              <Image source={{ uri: qrUrl }} style={styles.qrImage} />
              <View style={styles.qrCenterBadge}>
                <Image source={APP_LOGO} style={styles.qrCenterLogoAdjusted} resizeMode="cover" />
              </View>
            </View>
            <View style={styles.qrDetails}>
              <Text style={[styles.qrTitle, { color: textColor }]}>Pindai Paspor</Text>
              <Text style={[styles.qrDesc, { color: textSecondary }]}>
                Scan QR code untuk mengakses sertifikat vaksin, identitas pemilik, dan rekam medis darurat.
              </Text>
            </View>
          </View>
        </View>

        {/* ── Share Action Button ── */}
        <View style={styles.actionContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.exportBtn,
              { backgroundColor: primaryTint, opacity: pressed ? 0.88 : 1 },
            ]}
            onPress={showShareOptions}
          >
            <Ionicons name="share-social-outline" size={18} color="#FFFFFF" />
            <Text style={styles.exportBtnText}>Bagikan Paspor Digital</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 12, fontFamily: THEME.font.medium, fontSize: 14 },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.container.padding,
    paddingVertical: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 16 },
  content: {
    flex: 1,
    padding: THEME.container.padding,
    justifyContent: 'space-between',
    paddingBottom: 24,
  },
  passportCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    gap: 18,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoIconBox: {
    width: 34,
    height: 34,
    borderRadius: 9,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
  },
  appLogoAdjusted: {
    width: 34,
    height: 34,
    transform: [{ scale: 1.5 }],
  },
  brandTitleWrap: {
    gap: 1,
  },
  brandText: {
    fontFamily: THEME.font.bold,
    fontSize: 12.5,
    letterSpacing: 0.6,
  },
  brandSubText: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 0.8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
    letterSpacing: 0.5,
  },
  profileSection: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  petAvatar: {
    width: 82,
    height: 82,
    borderRadius: 18,
  },
  petIdentity: {
    flex: 1,
    gap: 4,
  },
  petName: {
    fontFamily: THEME.font.bold,
    fontSize: 22,
    letterSpacing: -0.4,
  },
  petBreed: {
    fontFamily: THEME.font.medium,
    fontSize: 13,
  },
  chipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 4.5,
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 3,
    alignSelf: 'flex-start',
  },
  chipText: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
  divider: {
    height: 1,
  },
  qrSection: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  qrWrapper: {
    padding: 6,
    borderRadius: 14,
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrImage: {
    width: 96,
    height: 96,
    borderRadius: 8,
  },
  qrCenterBadge: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 5,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  qrCenterLogoAdjusted: {
    width: 22,
    height: 22,
    transform: [{ scale: 1.5 }],
  },
  qrDetails: {
    flex: 1,
    gap: 4,
  },
  qrTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 14.5,
  },
  qrDesc: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  actionContainer: {
    gap: 10,
  },
  exportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: THEME.border.pillRadius,
    gap: 8,
  },
  exportBtnText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 14.5,
  },
});
