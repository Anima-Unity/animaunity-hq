// apps/mobile/src/app/pet/[id]/passport.tsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  Pressable,
  ActivityIndicator,
  Share,
  Linking,
  Animated,
  Easing,
  Modal,
  ScrollView,
  Platform,
  AccessibilityInfo,
  useWindowDimensions,
  GestureResponderEvent,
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

const MONO = Platform.select({ ios: 'Menlo', default: 'monospace' });
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/* Sudut "viewfinder" di sekeliling QR */
function Corner({ pos, color }: { pos: 'tl' | 'tr' | 'bl' | 'br'; color: string }) {
  const top = pos[0] === 't';
  const left = pos[1] === 'l';
  return (
    <View
      pointerEvents="none"
      style={[
        styles.corner,
        top ? { top: 0, borderTopWidth: 2.5 } : { bottom: 0, borderBottomWidth: 2.5 },
        left ? { left: 0, borderLeftWidth: 2.5 } : { right: 0, borderRightWidth: 2.5 },
        {
          borderColor: color,
          borderTopLeftRadius: top && left ? 6 : 0,
          borderTopRightRadius: top && !left ? 6 : 0,
          borderBottomLeftRadius: !top && left ? 6 : 0,
          borderBottomRightRadius: !top && !left ? 6 : 0,
        },
      ]}
    />
  );
}

export default function DigitalPassportScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const [loading, setLoading] = useState(true);
  const [pet, setPet] = useState<PetProfile | null>(null);

  // UI-only state
  const [reduceMotion, setReduceMotion] = useState(false);
  const [qrStatus, setQrStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [qrKey, setQrKey] = useState(0);
  const [qrOpen, setQrOpen] = useState(false);

  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const appBackground = useThemeColor({}, 'background');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const successColor = useThemeColor({}, 'success');

  /* ── Nilai animasi ── */
  const enterH = useRef(new Animated.Value(0)).current; // header
  const enter = useRef(new Animated.Value(0)).current; // kartu
  const enterB = useRef(new Animated.Value(0)).current; // tombol aksi
  const stamp = useRef(new Animated.Value(0)).current; // cap VERIFIED
  const pulse = useRef(new Animated.Value(0)).current; // denyut badge
  const scan = useRef(new Animated.Value(0)).current; // garis scan QR
  const tiltX = useRef(new Animated.Value(0)).current; // -1..1
  const tiltY = useRef(new Animated.Value(0)).current; // -1..1
  const shine = useRef(new Animated.Value(-1)).current; // kilau holografik
  const skel = useRef(new Animated.Value(0)).current; // skeleton

  const cardRef = useRef<View>(null);
  const frame = useRef<{ x: number; y: number; w: number; h: number } | null>(null);

  const cardW = windowWidth - THEME.container.padding * 2;
  const ready = !loading && !!pet;

  /* Hormati pengaturan Reduce Motion sistem */
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => {
      if (mounted) setReduceMotion(v);
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  /* Skeleton berdenyut saat loading */
  useEffect(() => {
    if (!loading || reduceMotion) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(skel, { toValue: 1, duration: 750, useNativeDriver: true }),
        Animated.timing(skel, { toValue: 0, duration: 750, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [loading, reduceMotion, skel]);

  /* Entrance berurutan: header → kartu → kilau → cap VERIFIED → tombol */
  useEffect(() => {
    if (!ready) return;
    if (reduceMotion) {
      enterH.setValue(1);
      enter.setValue(1);
      enterB.setValue(1);
      stamp.setValue(1);
      return;
    }
    shine.setValue(-1);
    const seq = Animated.parallel([
      Animated.timing(enterH, { toValue: 1, duration: 380, useNativeDriver: true }),
      Animated.timing(enter, {
        toValue: 1,
        duration: 650,
        delay: 100,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(enterB, {
        toValue: 1,
        duration: 480,
        delay: 450,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(700),
        Animated.spring(stamp, { toValue: 1, tension: 160, friction: 7, useNativeDriver: true }),
      ]),
      Animated.sequence([
        Animated.delay(550),
        Animated.timing(shine, {
          toValue: 1,
          duration: 1100,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ]);
    seq.start();
    // Getaran "cap mendarat" bersamaan dengan stamp VERIFIED
    const t = setTimeout(
      () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
      850
    );
    return () => {
      seq.stop();
      clearTimeout(t);
    };
  }, [ready, reduceMotion, enterH, enter, enterB, stamp, shine]);

  /* Denyut halus pada badge VERIFIED */
  useEffect(() => {
    if (!ready || reduceMotion) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(1400),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1500,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, { toValue: 0, duration: 0, useNativeDriver: true }),
        Animated.delay(900),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [ready, reduceMotion, pulse]);

  /* Garis scan menyapu QR setelah QR termuat */
  useEffect(() => {
    if (!ready || reduceMotion || qrStatus !== 'ready') return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scan, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(scan, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [ready, reduceMotion, qrStatus, scan]);

  const fetchPet = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      const data = await animalApi.getPetById(id);
      setPet(data);
    } catch (err: any) {
      showAlert({
        type: 'ERROR',
        title: 'GAGAL MEMUAT',
        message: 'Gagal memuat paspor digital hewan.',
        buttons: [
          {
            text: 'Kembali',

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
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&ecc=H&data=${encodeURIComponent(passportUrl)}${qrKey > 0 ? `&r=${qrKey}` : ''}`;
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
      type: 'SYSTEM',
      title: 'BAGIKAN PASPOR',
      message: 'Pilih tindakan untuk paspor digital hewan Anda:',
      buttons: [
        {
          text: 'Bagikan Tautan Verifikasi',

          onPress: () => {
            hideAlert();
            handleSharePassport();
          },
        },
        {
          text: 'Buka Halaman Web Paspor',

          onPress: () => {
            hideAlert();
            handleOpenWebPassport();
          },
        },
        {
          text: 'Batal',

          onPress: hideAlert,
        },
      ],
    });
  };

  /* ── Kartu miring mengikuti sentuhan + kilau holografik ── */
  const applyTilt = (e: GestureResponderEvent) => {
    const f = frame.current;
    if (!f) return;
    const nx = clamp(((e.nativeEvent.pageX - f.x) / f.w) * 2 - 1, -1, 1);
    const ny = clamp(((e.nativeEvent.pageY - f.y) / f.h) * 2 - 1, -1, 1);
    tiltX.setValue(ny);
    tiltY.setValue(nx);
    shine.setValue(nx);
  };

  const handleCardTouchStart = (e: GestureResponderEvent) => {
    if (reduceMotion) return;
    shine.stopAnimation();
    cardRef.current?.measureInWindow((x, y, w, h) => {
      frame.current = { x, y, w, h };
    });
    applyTilt(e);
  };

  const handleCardTouchMove = (e: GestureResponderEvent) => {
    if (reduceMotion) return;
    applyTilt(e);
  };

  const resetTilt = () => {
    if (reduceMotion) return;
    const cfg = { tension: 120, friction: 9, useNativeDriver: true };
    Animated.parallel([
      Animated.spring(tiltX, { toValue: 0, ...cfg }),
      Animated.spring(tiltY, { toValue: 0, ...cfg }),
      Animated.spring(shine, { toValue: -1, ...cfg }),
    ]).start();
  };

  const openQr = () => {
    Haptics.selectionAsync();
    setQrOpen(true);
  };

  const retryQr = () => {
    Haptics.selectionAsync();
    setQrStatus('loading');
    setQrKey((k) => k + 1);
  };

  /* ── Loading: skeleton kartu paspor ── */
  if (loading || !pet) {
    const skelOpacity = skel.interpolate({ inputRange: [0, 1], outputRange: [0.45, 1] });
    return (
      <View
        style={[
          styles.centerContainer,
          { backgroundColor: appBackground, padding: THEME.container.padding },
        ]}
      >
        <Animated.View
          style={[
            styles.skeletonCard,
            { backgroundColor: cardBg, borderColor: borderDefault, opacity: skelOpacity },
          ]}
        >
          <View style={styles.skelRow}>
            <View style={[styles.skelBlock, { width: 34, height: 34, borderRadius: 9, backgroundColor: borderDefault }]} />
            <View style={{ gap: 6 }}>
              <View style={[styles.skelBlock, { width: 96, height: 10, backgroundColor: borderDefault }]} />
              <View style={[styles.skelBlock, { width: 64, height: 8, backgroundColor: borderDefault }]} />
            </View>
          </View>
          <View style={styles.skelRow}>
            <View style={[styles.skelBlock, { width: 82, height: 82, borderRadius: 18, backgroundColor: borderDefault }]} />
            <View style={{ flex: 1, gap: 8 }}>
              <View style={[styles.skelBlock, { width: '70%', height: 18, backgroundColor: borderDefault }]} />
              <View style={[styles.skelBlock, { width: '50%', height: 12, backgroundColor: borderDefault }]} />
              <View style={[styles.skelBlock, { width: '38%', height: 22, backgroundColor: borderDefault }]} />
            </View>
          </View>
          <View style={[styles.skelBlock, { width: 108, height: 108, borderRadius: 14, backgroundColor: borderDefault }]} />
        </Animated.View>

        <View style={styles.loadingRow}>
          <ActivityIndicator size="small" color={primaryTint} />
          <Text style={[styles.loadingText, { color: textSecondary }]}>Mempersiapkan Paspor Digital...</Text>
        </View>
      </View>
    );
  }

  /* ── Turunan data (setelah pet tersedia) ── */
  const mrzName = (pet.name || '').toUpperCase().replace(/[^A-Z0-9]+/g, '<');
  const mrzId = String(pet.microchipId || pet.id)
    .replace(/[^A-Za-z0-9]/g, '')
    .toUpperCase();
  const mrzLine1 = `P<ANIMA<<${mrzName}`.padEnd(34, '<').slice(0, 34);
  const mrzLine2 = `${mrzId}<${isMale ? 'M' : 'F'}<UNITY`.padEnd(34, '<').slice(0, 34);

  const bigQr = Math.min(windowWidth - 96, 300);

  const cardTranslateY = enter.interpolate({ inputRange: [0, 1], outputRange: [28, 0] });
  const cardScale = enter.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] });
  const rotateX = tiltX.interpolate({ inputRange: [-1, 1], outputRange: ['7deg', '-7deg'] });
  const rotateY = tiltY.interpolate({ inputRange: [-1, 1], outputRange: ['-7deg', '7deg'] });
  const shineX = shine.interpolate({
    inputRange: [-1, 1],
    outputRange: [-(cardW / 2 + 60), cardW / 2 + 60],
  });
  const stampScale = stamp.interpolate({ inputRange: [0, 1], outputRange: [2, 1] });
  const stampOpacity = stamp.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 1] });
  const stampRotate = stamp.interpolate({ inputRange: [0, 1], outputRange: ['-14deg', '0deg'] });
  const pulseScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.4] });
  const pulseOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0] });
  const scanY = scan.interpolate({ inputRange: [0, 1], outputRange: [0, 94] });
  const actionsY = enterB.interpolate({ inputRange: [0, 1], outputRange: [20, 0] });

  return (
    <>
      <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
        {/* ── Header Bar ── */}
        <Animated.View style={[styles.headerBar, { opacity: enterH }]}>
          <Pressable
            onPress={() => {
              Haptics.selectionAsync();
              router.back();
            }}
            style={({ pressed }) => [
              styles.backBtn,
              {
                backgroundColor: cardBg,
                borderColor: borderDefault,
                transform: [{ scale: pressed ? 0.92 : 1 }],
              },
            ]}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Kembali"
          >
            <Ionicons name="arrow-back" size={18} color={textColor} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: textColor }]}>Paspor Digital</Text>
          <Pressable
            onPress={showShareOptions}
            style={({ pressed }) => [
              styles.backBtn,
              {
                backgroundColor: cardBg,
                borderColor: borderDefault,
                transform: [{ scale: pressed ? 0.92 : 1 }],
              },
            ]}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Bagikan paspor"
          >
            <Ionicons name="share-outline" size={18} color={textColor} />
          </Pressable>
        </Animated.View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Math.max(insets.bottom, 12) + 12 },
          ]}
        >
          {/* ── Passport Bento Card (miring mengikuti sentuhan) ── */}
          <Animated.View
            onTouchStart={handleCardTouchStart}
            onTouchMove={handleCardTouchMove}
            onTouchEnd={resetTilt}
            onTouchCancel={resetTilt}
            style={[
              styles.passportShadow,
              { backgroundColor: cardBg },
              {
                opacity: enter,
                transform: [
                  { perspective: 900 },
                  { translateY: cardTranslateY },
                  { scale: cardScale },
                  { rotateX },
                  { rotateY },
                ],
              },
            ]}
          >
            <View
              ref={cardRef}
              collapsable={false}
              style={[styles.passportCard, { backgroundColor: cardBg, borderColor: borderDefault }]}
            >
              {/* Dekorasi: wash warna tint + watermark kaki */}
              <View
                pointerEvents="none"
                style={[styles.tintWash, { backgroundColor: primaryTint }]}
              />
              <View pointerEvents="none" style={styles.pawWatermark}>
                <Ionicons name="paw" size={112} color={primaryTint} />
              </View>

              <View style={styles.cardBody}>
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

                  {/* Cap VERIFIED: mendarat dengan efek stamp */}
                  <Animated.View
                    style={{
                      opacity: stampOpacity,
                      transform: [{ scale: stampScale }, { rotate: stampRotate }],
                    }}
                  >
                    {!reduceMotion && (
                      <Animated.View
                        pointerEvents="none"
                        style={[
                          styles.badgePulse,
                          {
                            backgroundColor: successColor,
                            opacity: pulseOpacity,
                            transform: [{ scale: pulseScale }],
                          },
                        ]}
                      />
                    )}
                    <View style={[styles.statusBadge, { backgroundColor: subtleBgSuccess }]}>
                      <Ionicons name="shield-checkmark" size={12} color={successColor} />
                      <Text style={[styles.statusBadgeText, { color: successColor }]}>VERIFIED</Text>
                    </View>
                  </Animated.View>
                </View>

                {/* Pet Identity Details */}
                <View style={styles.profileSection}>
                  <View style={[styles.avatarRing, { borderColor: primaryTint }]}>
                    <Image source={{ uri: mainPhoto }} style={styles.petAvatar} />
                    <View
                      style={[
                        styles.avatarCheck,
                        { backgroundColor: successColor, borderColor: cardBg },
                      ]}
                    >
                      <Ionicons name="checkmark" size={10} color="#FFFFFF" />
                    </View>
                  </View>
                  <View style={styles.petIdentity}>
                    <Text style={[styles.fieldLabel, { color: textSecondary }]}>NAMA</Text>
                    <Text style={[styles.petName, { color: textColor }]} numberOfLines={1}>
                      {pet.name}
                    </Text>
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

                {/* Pembatas ala tiket: garis putus-putus + lubang di tepi */}
                <View style={styles.perforation}>
                  <View
                    style={[
                      styles.notch,
                      { left: -30, backgroundColor: appBackground, borderColor: borderDefault },
                    ]}
                  />
                  <View style={styles.dashClip}>
                    <View style={[styles.dashLine, { borderColor: borderDefault }]} />
                  </View>
                  <View
                    style={[
                      styles.notch,
                      { right: -30, backgroundColor: appBackground, borderColor: borderDefault },
                    ]}
                  />
                </View>

                {/* QR Code with Snug Center Logo (ketuk untuk perbesar) */}
                <View style={styles.qrSection}>
                  <Pressable
                    onPress={openQr}
                    accessibilityRole="button"
                    accessibilityLabel="Perbesar kode QR paspor"
                    style={({ pressed }) => [
                      styles.qrFrame,
                      { transform: [{ scale: pressed ? 0.96 : 1 }] },
                    ]}
                  >
                    <Corner pos="tl" color={primaryTint} />
                    <Corner pos="tr" color={primaryTint} />
                    <Corner pos="bl" color={primaryTint} />
                    <Corner pos="br" color={primaryTint} />

                    <View style={[styles.qrWrapper, { borderColor: borderDefault }]}>
                      <Image
                        key={qrKey}
                        source={{ uri: qrUrl }}
                        style={styles.qrImage}
                        onLoad={() => setQrStatus('ready')}
                        onError={() => setQrStatus('error')}
                      />

                      {qrStatus === 'ready' && (
                        <>
                          <View style={styles.qrCenterBadge}>
                            <Image source={APP_LOGO} style={styles.qrCenterLogoAdjusted} resizeMode="cover" />
                          </View>
                          {!reduceMotion && (
                            <Animated.View
                              pointerEvents="none"
                              style={[
                                styles.scanLine,
                                { backgroundColor: primaryTint, transform: [{ translateY: scanY }] },
                              ]}
                            />
                          )}
                        </>
                      )}

                      {qrStatus === 'loading' && (
                        <View style={styles.qrOverlay}>
                          <ActivityIndicator size="small" color={primaryTint} />
                        </View>
                      )}

                      {qrStatus === 'error' && (
                        <Pressable
                          onPress={retryQr}
                          style={styles.qrOverlay}
                          accessibilityRole="button"
                          accessibilityLabel="Muat ulang kode QR"
                        >
                          <Ionicons name="refresh" size={22} color={primaryTint} />
                          <Text style={[styles.qrRetryText, { color: textSecondary }]}>Coba lagi</Text>
                        </Pressable>
                      )}
                    </View>

                    {qrStatus === 'ready' && (
                      <View style={[styles.expandBadge, { backgroundColor: primaryTint, borderColor: cardBg }]}>
                        <Ionicons name="expand" size={11} color="#FFFFFF" />
                      </View>
                    )}
                  </Pressable>

                  <View style={styles.qrDetails}>
                    <Text style={[styles.qrTitle, { color: textColor }]}>Pindai Paspor</Text>
                    <Text style={[styles.qrDesc, { color: textSecondary }]}>
                      Scan QR code untuk mengakses sertifikat vaksin, identitas pemilik, dan rekam medis darurat.
                    </Text>
                  </View>
                </View>
              </View>

              {/* Zona baca mesin (MRZ) ala paspor */}
              <View
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                style={[styles.mrzStrip, { backgroundColor: appBackground, borderColor: borderDefault }]}
              >
                <Text style={[styles.mrzText, { color: textSecondary }]} numberOfLines={1}>
                  {mrzLine1}
                </Text>
                <Text style={[styles.mrzText, { color: textSecondary }]} numberOfLines={1}>
                  {mrzLine2}
                </Text>
              </View>

              {/* Kilau holografik yang menyapu / mengikuti jari */}
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.shineBand,
                  { left: cardW / 2 - 40, transform: [{ translateX: shineX }, { rotate: '18deg' }] },
                ]}
              />
            </View>
          </Animated.View>

          {/* ── Share Action Button ── */}
          <Animated.View
            style={[
              styles.actionContainer,
              { opacity: enterB, transform: [{ translateY: actionsY }] },
            ]}
          >
            <Pressable
              style={({ pressed }) => [
                styles.exportBtn,
                {
                  backgroundColor: primaryTint,
                  opacity: pressed ? 0.88 : 1,
                  transform: [{ scale: pressed ? 0.98 : 1 }],
                },
              ]}
              onPress={showShareOptions}
              accessibilityRole="button"
            >
              <Ionicons name="share-social-outline" size={18} color="#FFFFFF" />
              <Text style={styles.exportBtnText}>Bagikan Paspor Digital</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.secondaryBtn,
                {
                  backgroundColor: cardBg,
                  borderColor: borderDefault,
                  transform: [{ scale: pressed ? 0.98 : 1 }],
                },
              ]}
              onPress={handleOpenWebPassport}
              accessibilityRole="button"
            >
              <Ionicons name="open-outline" size={16} color={textColor} />
              <Text style={[styles.secondaryBtnText, { color: textColor }]}>Buka Versi Web</Text>
            </Pressable>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>

      {/* ── QR layar penuh ── */}
      <Modal
        visible={qrOpen}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setQrOpen(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setQrOpen(false)}
          accessibilityRole="button"
          accessibilityLabel="Tutup"
        >
          <View style={[styles.modalCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <View style={styles.modalQrBox}>
              <Image source={{ uri: qrUrl }} style={{ width: bigQr, height: bigQr }} />
            </View>
            <Text style={[styles.modalName, { color: textColor }]} numberOfLines={1}>
              {pet.name}
            </Text>
            <Text style={[styles.modalHint, { color: textSecondary }]}>Ketuk di mana saja untuk menutup</Text>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 18 },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  loadingText: { fontFamily: THEME.font.medium, fontSize: 14 },

  // Skeleton
  skeletonCard: {
    width: '100%',
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    gap: 18,
  },
  skelRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  skelBlock: { borderRadius: 6 },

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
    flexGrow: 1,
    padding: THEME.container.padding,
    justifyContent: 'space-between',
    gap: 20,
  },

  // Kartu paspor
  passportShadow: {
    borderRadius: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  passportCard: {
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
  },
  tintWash: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 96,
    opacity: 0.07,
  },
  pawWatermark: {
    position: 'absolute',
    top: -14,
    right: -16,
    opacity: 0.07,
    transform: [{ rotate: '16deg' }],
  },
  cardBody: {
    padding: 20,
    gap: 18,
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
  badgePulse: {
    ...StyleSheet.absoluteFillObject,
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
  avatarRing: {
    padding: 3,
    borderRadius: 22,
    borderWidth: 2,
  },
  petAvatar: {
    width: 76,
    height: 76,
    borderRadius: 17,
  },
  avatarCheck: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  petIdentity: {
    flex: 1,
    gap: 3,
  },
  fieldLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 1,
    opacity: 0.8,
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

  // Pembatas ala tiket
  perforation: {
    height: 20,
    justifyContent: 'center',
    marginVertical: -4,
  },
  dashClip: {
    height: 1,
    overflow: 'hidden',
  },
  dashLine: {
    height: 2,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 1,
  },
  notch: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
  },

  // QR
  qrSection: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  qrFrame: {
    width: 122,
    height: 122,
    alignItems: 'center',
    justifyContent: 'center',
  },
  corner: {
    position: 'absolute',
    width: 16,
    height: 16,
  },
  qrWrapper: {
    padding: 6,
    borderRadius: 14,
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  qrImage: {
    width: 96,
    height: 96,
    borderRadius: 8,
  },
  qrOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  qrRetryText: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  scanLine: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    height: 2,
    borderRadius: 1,
    opacity: 0.75,
  },
  expandBadge: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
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

  // MRZ
  mrzStrip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 2,
  },
  mrzText: {
    fontFamily: MONO,
    fontSize: 10,
    letterSpacing: 1.2,
    opacity: 0.7,
  },

  // Kilau holografik
  shineBand: {
    position: 'absolute',
    top: -40,
    bottom: -40,
    width: 80,
    backgroundColor: '#FFFFFF',
    opacity: 0.14,
  },

  // Aksi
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
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1,
    gap: 8,
  },
  secondaryBtnText: {
    fontFamily: THEME.font.bold,
    fontSize: 13.5,
  },

  // Modal QR
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 18,
    alignItems: 'center',
    gap: 10,
  },
  modalQrBox: {
    padding: 14,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  modalName: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    letterSpacing: -0.3,
    marginTop: 4,
  },
  modalHint: {
    fontFamily: THEME.font.medium,
    fontSize: 12,
  },
});
