// app/(tabs)/profile.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';

// IMPORT STORE
import { useAuthStore } from '@/store/useAuthStore';
import { useProfileStore } from '@/store/useProfileStore';
import { useSecurityStore } from '@/store/useSecurityStore';


const { width } = Dimensions.get('window');

// ─────────────────────────────────────────────
// Helper: resolve avatar URI
// Priority: user.avatar_url → DiceBear fallback
// ─────────────────────────────────────────────
function resolveAvatarUri(user: { name?: string | null; avatar_url?: string | null } | null): string {
  if (user?.avatar_url && user.avatar_url.trim() !== '') {
    return user.avatar_url;
  }
  const seed = encodeURIComponent(user?.name || 'Anima');
  return `https://api.dicebear.com/7.x/avataaars/png?seed=${seed}&backgroundColor=FFD166`;
}

export default function ProfileScreen() {
  const user        = useAuthStore((state) => state.user);
  const logout      = useAuthStore((state) => state.logout);
  const mfaEnabled  = useSecurityStore((state) => state.mfaEnabled); 
  const updateAvatar = useProfileStore((state) => state.updateAvatar);



  // Local state khusus UI upload — pisah dari isLoading global
  const [avatarUploading, setAvatarUploading] = useState(false);

  // ─────────────────────────────────────────────
  // HANDLER: Logout
  // ─────────────────────────────────────────────
  const handleLogout = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    try {
      await logout();
      router.replace('/(auth)/login');
    } catch (error) {
      console.error('LOGOUT_ERROR:', error);
    }
  };

  // ─────────────────────────────────────────────
  // HANDLER: Navigasi MFA (sesuai state akun)
  // ─────────────────────────────────────────────
  const handleMfaMenuPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (mfaEnabled) {
      router.push('/(auth)/mfa-disable');
    } else {
      router.push('/(auth)/mfa-setup');
    }
  };

  // ─────────────────────────────────────────────
  // HANDLER: Navigasi ke Settings
  // ─────────────────────────────────────────────
  const handleSettingsPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/profile/settings');
  };

  // ─────────────────────────────────────────────
  // HANDLER: Avatar Press → Tampilkan action sheet
  // ─────────────────────────────────────────────
  const handleAvatarPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    Alert.alert(
      'UPDATE AVATAR',
      'Pilih sumber foto untuk profil kamu',
      [
        {
          text: '📷  Kamera',
          onPress: () => pickImage('camera'),
        },
        {
          text: '🖼️  Galeri',
          onPress: () => pickImage('gallery'),
        },
        {
          text: 'Batal',
          style: 'cancel',
        },
      ],
      { cancelable: true }
    );
  };

  // ─────────────────────────────────────────────
  // CORE: Pick image → upload ke server
  // ─────────────────────────────────────────────
  const pickImage = async (source: 'camera' | 'gallery') => {
    try {
      // 1. Minta permission
      if (source === 'camera') {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert(
            'PERMISSION DENIED',
            'Akses kamera diperlukan. Aktifkan di Pengaturan aplikasi.'
          );
          return;
        }
      } else {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert(
            'PERMISSION DENIED',
            'Akses galeri diperlukan. Aktifkan di Pengaturan aplikasi.'
          );
          return;
        }
      }

      // 2. Buka picker
      const result =
        source === 'camera'
          ? await ImagePicker.launchCameraAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              allowsEditing: true,
              aspect: [1, 1],   // Square crop
              quality: 0.8,
            })
          : await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              allowsEditing: true,
              aspect: [1, 1],   // Square crop
              quality: 0.8,
            });

      // 3. User cancel → diam saja
      if (result.canceled || !result.assets || result.assets.length === 0) return;

      const imageUri = result.assets[0].uri;

      // 4. Upload via store action
      setAvatarUploading(true);
      await updateAvatar(imageUri);

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('SUCCESS', 'Avatar berhasil diperbarui! 🎉');
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('UPLOAD FAILED', error?.message || 'Gagal mengunggah avatar.');
    } finally {
      setAvatarUploading(false);
    }
  };

  // Resolve URI untuk ditampilkan (real atau fallback DiceBear)
  const avatarUri = resolveAvatarUri(user);
  const hasRealAvatar = !!user?.avatar_url && user.avatar_url.trim() !== '';

  return (
    <SafeAreaView style={styles.container}>

      {/* ================= HEADER: SYSTEM_OP ================= */}
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>IDENTITY_MATRIX // SECURE</Text>
          <Text style={styles.headerTitle}>SYS_PROFILE</Text>
        </View>
        <BentoCard
          bg={PALETTE.card}
          shadowBg={PALETTE.coral}
          radius={12}
          onPress={handleSettingsPress}
          style={styles.settingsBtn}
        >
          <Ionicons name="settings-sharp" size={16} color={PALETTE.ink} />
        </BentoCard>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* ================= HERO PROFILE CARD ================= */}
        <View style={styles.heroWrap}>
          <BentoCard bg={PALETTE.ink} shadowBg={PALETTE.teal} radius={24} style={styles.heroCard}>
            <View style={styles.heroTop}>

              {/* ── AVATAR ZONE (tapable) ── */}
              <TouchableOpacity
                style={styles.avatarTouchable}
                onPress={handleAvatarPress}
                activeOpacity={0.8}
                disabled={avatarUploading}
              >
                {/* Avatar image */}
                <View style={styles.avatarWrap}>
                  <Image
                    source={{ uri: avatarUri }}
                    style={styles.avatar}
                    // Fallback kalau URI avatar_url gagal load → reload DiceBear
                    onError={() => {
                      // React Native Image akan re-render jika source berubah;
                      // error ini terjadi saat server URL sementara tidak bisa diakses.
                      // Biarkan saja — resolveAvatarUri sudah handle fallback.
                    }}
                  />

                  {/* Online status dot */}
                  <View style={[styles.statusDot, { backgroundColor: PALETTE.green }]} />
                </View>

                {/* Camera overlay — muncul di atas avatar */}
                <View style={styles.avatarOverlay}>
                  {avatarUploading ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Ionicons name="camera" size={14} color="#FFFFFF" />
                  )}
                </View>

                {/* Badge "LIVE" kalau pakai foto asli, "AI" kalau DiceBear */}
                <View
                  style={[
                    styles.avatarBadge,
                    { backgroundColor: hasRealAvatar ? PALETTE.green : PALETTE.purple },
                  ]}
                >
                  <Text style={styles.avatarBadgeText}>
                    {hasRealAvatar ? 'LIVE' : 'AI'}
                  </Text>
                </View>
              </TouchableOpacity>

              {/* ── USER INFO ── */}
              <View style={styles.heroInfo}>
                <Text style={styles.userName}>
                  {user?.name?.toUpperCase() || 'UNKNOWN_RECRUIT'}
                </Text>
                <Text style={styles.userRole}>
                  {user?.email?.toUpperCase() || 'NO_EMAIL_ID'}
                </Text>
                <View style={styles.badgeRow}>
                  <View style={[styles.microBadge, { backgroundColor: PALETTE.purple }]}>
                    <Text style={styles.microBadgeText}>LVL.1</Text>
                  </View>
                  <View
                    style={[
                      styles.microBadge,
                      { backgroundColor: user?.role === 'admin' ? PALETTE.yellow : PALETTE.teal },
                    ]}
                  >
                    <Text
                      style={[
                        styles.microBadgeText,
                        { color: user?.role === 'admin' ? PALETTE.ink : '#FFFFFF' },
                      ]}
                    >
                      {user?.role?.toUpperCase() || 'USER'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Upload progress bar — visible saat uploading */}
            {avatarUploading && (
              <View style={styles.uploadProgressBar}>
                <View style={styles.uploadProgressFill} />
                <Text style={styles.uploadProgressText}>UPLOADING AVATAR...</Text>
              </View>
            )}

            <View style={styles.heroDivider} />

            <View style={styles.heroMeta}>
              <View style={styles.metaCol}>
                <Ionicons name="finger-print" size={12} color={PALETTE.teal} />
                <Text style={styles.metaText}>
                  ID: {user?.id?.substring(0, 8).toUpperCase() || 'N/A'}
                </Text>
              </View>
              <View style={styles.metaCol}>
                <Ionicons name="location-sharp" size={12} color={PALETTE.coral} />
                <Text style={styles.metaText}>LOC: BEKASI, ID</Text>
              </View>
            </View>
          </BentoCard>
        </View>

        {/* ================= OPERATIONAL OKRs / STATS ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>OPERATIONAL_OKRs</Text>
          <Text style={styles.sectionLink}>[ METRICS ]</Text>
        </View>

        <View style={styles.okrGrid}>
          <View style={styles.okrCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} style={styles.okrCard}>
              <Text style={styles.okrValue}>0</Text>
              <Text style={styles.okrLabel}>MISSIONS</Text>
            </BentoCard>
          </View>
          <View style={styles.okrCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.green} radius={16} style={styles.okrCard}>
              <Text style={styles.okrValue}>0</Text>
              <Text style={styles.okrLabel}>ADOPTS</Text>
            </BentoCard>
          </View>
          <View style={styles.okrCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={16} style={styles.okrCard}>
              <Text style={styles.okrValue}>0</Text>
              <Text style={styles.okrLabel}>DONATED</Text>
            </BentoCard>
          </View>
        </View>

        {/* ================= ADMIN CONSOLE (OVERRIDE) ================= */}
        {user?.role === 'admin' && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>ADMIN_CONSOLE</Text>
              <View style={[styles.authTag, { backgroundColor: PALETTE.coral }]}>
                <Text style={styles.authText}>AUTH: GRANTED</Text>
              </View>
            </View>

            <View style={styles.menuGroup}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={20} style={styles.menuContainer}>
                <TouchableOpacity style={styles.menuItem}>
                  <View style={[styles.menuIconBox, { backgroundColor: PALETTE.ink }]}>
                    <Ionicons name="shield" size={16} color="#FFFFFF" />
                  </View>
                  <View style={styles.menuTextWrap}>
                    <Text style={styles.menuTitle}>SYSTEM DASHBOARD</Text>
                    <Text style={styles.menuSub}>/admin/dashboard</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
                </TouchableOpacity>

                <View style={styles.menuDivider} />

                <TouchableOpacity style={styles.menuItem}>
                  <View style={[styles.menuIconBox, { backgroundColor: PALETTE.purple }]}>
                    <Ionicons name="people" size={16} color="#FFFFFF" />
                  </View>
                  <View style={styles.menuTextWrap}>
                    <Text style={styles.menuTitle}>USER MANAGEMENT</Text>
                    <Text style={styles.menuSub}>/admin/users</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
                </TouchableOpacity>

                <View style={styles.menuDivider} />

                <TouchableOpacity style={styles.menuItem}>
                  <View style={[styles.menuIconBox, { backgroundColor: PALETTE.teal }]}>
                    <Ionicons name="medical" size={16} color="#FFFFFF" />
                  </View>
                  <View style={styles.menuTextWrap}>
                    <Text style={styles.menuTitle}>VET APPROVALS</Text>
                    <Text style={styles.menuSub}>/admin/doctor/approve</Text>
                  </View>
                  <View style={styles.notifBadge}>
                    <Text style={styles.notifText}>3</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
                </TouchableOpacity>
              </BentoCard>
            </View>
          </>
        )}

        {/* ================= USER MODULES (PARA ARCHIVE) ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>PARA_ARCHIVE</Text>
        </View>

        <View style={styles.menuGroup}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={20} style={styles.menuContainer}>

            {/* TWO-FACTOR AUTH (MFA) ROW */}
            <TouchableOpacity style={styles.menuItem} onPress={handleMfaMenuPress}>
              <View
                style={[
                  styles.menuIconBox,
                  { backgroundColor: mfaEnabled ? PALETTE.green : PALETTE.yellow },
                ]}
              >
                <Ionicons
                  name={mfaEnabled ? 'shield-checkmark' : 'shield-outline'}
                  size={16}
                  color={mfaEnabled ? '#FFFFFF' : PALETTE.ink}
                />
              </View>
              <View style={styles.menuTextWrap}>
                <Text style={styles.menuTitle}>TWO-FACTOR AUTH (MFA)</Text>
                <Text style={[styles.menuSub, { color: mfaEnabled ? PALETTE.green : PALETTE.gray }]}>
                  {mfaEnabled ? 'STATUS: ACTIVE // SECURED' : 'STATUS: UNPROTECTED // TAP TO SETUP'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIconBox, { backgroundColor: PALETTE.yellow }]}>
                <Ionicons name="calendar" size={16} color={PALETTE.ink} />
              </View>
              <View style={styles.menuTextWrap}>
                <Text style={styles.menuTitle}>MY APPOINTMENTS</Text>
                <Text style={styles.menuSub}>Upcoming Vet Visits</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIconBox, { backgroundColor: PALETTE.green }]}>
                <Ionicons name="heart" size={16} color="#FFFFFF" />
              </View>
              <View style={styles.menuTextWrap}>
                <Text style={styles.menuTitle}>DONATION LOGS</Text>
                <Text style={styles.menuSub}>PawHelp History</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity style={styles.menuItem}>
              <View
                style={[
                  styles.menuIconBox,
                  { backgroundColor: PALETTE.paper, borderWidth: 1, borderColor: PALETTE.ink },
                ]}
              >
                <Ionicons name="document-text" size={16} color={PALETTE.ink} />
              </View>
              <View style={styles.menuTextWrap}>
                <Text style={styles.menuTitle}>TERMS & PRIVACY</Text>
                <Text style={styles.menuSub}>Legal Documents</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
            </TouchableOpacity>
          </BentoCard>
        </View>

        {/* ================= DANGER ZONE ================= */}
        <View style={styles.dangerZoneWrap}>
          <BentoCard
            bg={PALETTE.paper}
            shadowBg={PALETTE.coral}
            radius={20}
            style={styles.dangerCard}
          >
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <Ionicons name="power" size={18} color={PALETTE.coral} />
              <Text style={styles.logoutText}>TERMINATE_SESSION</Text>
            </TouchableOpacity>
          </BentoCard>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:          { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent:      { padding: 16, paddingBottom: 140 },

  // Header
  header:             { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 },
  headerTitleWrap:    { flex: 1 },
  sysTag:             { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.purple, letterSpacing: 1, marginBottom: 2 },
  headerTitle:        { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink, letterSpacing: -0.5 },
  settingsBtn:        { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },

  // Hero card
  heroWrap:           { marginBottom: 24 },
  heroCard:           { padding: 20 },
  heroTop:            { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },

  // Avatar zone (touchable container)
  avatarTouchable:    { position: 'relative', marginRight: 16 },
  avatarWrap: {
    width: 64,
    height: 64,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: PALETTE.card,
    overflow: 'hidden',
  },
  avatar:             { width: '100%', height: '100%' },
  statusDot: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: PALETTE.ink,
  },

  // Camera overlay (semi-transparent, bottom half of avatar)
  avatarOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 24,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // LIVE / AI badge (top-left corner of avatar)
  avatarBadge: {
    position: 'absolute',
    top: -6,
    left: -6,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: PALETTE.ink,
  },
  avatarBadgeText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 7,
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },

  // Upload progress indicator (appears below heroTop during upload)
  uploadProgressBar: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  uploadProgressFill: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PALETTE.teal,
  },
  uploadProgressText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.teal,
    letterSpacing: 1,
  },

  // Hero info
  heroInfo:           { flex: 1 },
  userName:           { fontFamily: THEME.font.bold, fontSize: 20, color: '#FFFFFF', letterSpacing: 0.5, marginBottom: 4 },
  userRole:           { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.teal, letterSpacing: 1, marginBottom: 8 },
  badgeRow:           { flexDirection: 'row', gap: 8 },
  microBadge:         { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  microBadgeText:     { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF', letterSpacing: 0.5 },
  heroDivider:        { height: 1, backgroundColor: '#FFFFFF', opacity: 0.2, marginBottom: 12 },
  heroMeta:           { flexDirection: 'row', justifyContent: 'space-between' },
  metaCol:            { flexDirection: 'row', alignItems: 'center' },
  metaText:           { fontFamily: THEME.font.monoBold, fontSize: 9, color: '#FFFFFF', opacity: 0.8, marginLeft: 6, letterSpacing: 1 },

  // Section headers
  sectionHeader:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, marginTop: 8 },
  sectionTitle:       { fontFamily: THEME.font.monoBold, color: PALETTE.ink, fontSize: 12, letterSpacing: 1 },
  sectionLink:        { fontFamily: THEME.font.monoBold, color: PALETTE.teal, fontSize: 10 },
  authTag:            { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, borderWidth: 1, borderColor: PALETTE.ink },
  authText:           { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF', letterSpacing: 0.5 },

  // OKR grid
  okrGrid:            { flexDirection: 'row', gap: 12, marginBottom: 28 },
  okrCol:             { flex: 1 },
  okrCard:            { paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  okrValue:           { fontFamily: THEME.font.bold, fontSize: 20, color: PALETTE.ink, marginBottom: 4 },
  okrLabel:           { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 1 },

  // Menu
  menuGroup:          { marginBottom: 24 },
  menuContainer:      { padding: 8 },
  menuItem:           { flexDirection: 'row', alignItems: 'center', padding: 12 },
  menuIconBox:        { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  menuTextWrap:       { flex: 1, marginLeft: 16 },
  menuTitle:          { fontFamily: THEME.font.bold, fontSize: 12, color: PALETTE.ink, letterSpacing: 0.5, marginBottom: 2 },
  menuSub:            { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray },
  menuDivider:        { height: 1, backgroundColor: PALETTE.ink, opacity: 0.1, marginHorizontal: 12 },
  notifBadge:         { backgroundColor: PALETTE.coral, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10, marginRight: 8 },
  notifText:          { fontFamily: THEME.font.monoBold, fontSize: 10, color: '#FFFFFF' },

  // Danger zone
  dangerZoneWrap:     { marginBottom: 32 },
  dangerCard:         { padding: 0, overflow: 'hidden', borderWidth: 2, borderColor: PALETTE.coral },
  logoutBtn:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16 },
  logoutText:         { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.coral, marginLeft: 8, letterSpacing: 1 },
});
