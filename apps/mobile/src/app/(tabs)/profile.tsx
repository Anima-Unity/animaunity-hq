import React, { useState, useEffect } from 'react';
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

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

import { useAuthStore } from '@/store/useAuthStore';
import { useProfileStore } from '@/store/useProfileStore';
import { useSecurityStore } from '@/store/useSecurityStore';

const { width } = Dimensions.get('window');

function resolveAvatarUri(user: { name?: string | null; avatar_url?: string | null } | null): string {
  if (user?.avatar_url && user.avatar_url.trim() !== '') {
    return user.avatar_url;
  }
  const seed = encodeURIComponent(user?.name || 'Anima');
  return `https://api.dicebear.com/7.x/avataaars/png?seed=${seed}&backgroundColor=FFD166`;
}

export default function ProfileScreen() {
  const user         = useAuthStore((state) => state.user);
  const logout       = useAuthStore((state) => state.logout);
  const mfaEnabled   = useSecurityStore((state) => state.mfaEnabled);
  
  const updateAvatar            = useProfileStore((state) => state.updateAvatar);
  const fetchCurrentUserProfile = useProfileStore((state) => state.fetchCurrentUserProfile);
  const currentUserProfile      = useProfileStore((state) => state.currentUserProfile);
  const isFetchingMe            = useProfileStore((state) => state.isFetchingMe);

  const [avatarUploading, setAvatarUploading] = useState(false);

  useEffect(() => {
    fetchCurrentUserProfile();
  }, []);

  const handleLogout = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    try {
      await logout();
      router.replace('/(auth)/login');
    } catch (error) {
      console.error('LOGOUT_ERROR:', error);
    }
  };

  const handleMfaMenuPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (mfaEnabled) {
      router.push('/profile/settings/mfa-disable');
    } else {
      router.push('/profile/settings/mfa-setup');
    }
  };

  const handleSettingsPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/profile/settings');
  };

  const handleAvatarPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      'Update Profile Photo',
      'Choose where to pick your photo from.',
      [
        { text: '📷  Take a Photo', onPress: () => pickImage('camera') },
        { text: '🖼️  Choose from Gallery', onPress: () => pickImage('gallery') },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const pickImage = async (source: 'camera' | 'gallery') => {
    try {
      if (source === 'camera') {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert(
            'Camera Access Needed',
            'Please allow camera access in your device Settings to take a photo.'
          );
          return;
        }
      } else {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert(
            'Gallery Access Needed',
            'Please allow photo library access in your device Settings to pick a photo.'
          );
          return;
        }
      }

      const result =
        source === 'camera'
          ? await ImagePicker.launchCameraAsync({
              mediaTypes: ['images'],
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.8,
            })
          : await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ['images'],
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.8,
            });

      if (result.canceled || !result.assets || result.assets.length === 0) return;

      const imageUri = result.assets[0].uri;
      setAvatarUploading(true);
      await updateAvatar(imageUri);

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('Photo Updated! 🎉', 'Your profile photo has been saved.');
      
      fetchCurrentUserProfile();
      
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Upload Failed', error?.message || 'Something went wrong. Please try again.');
    } finally {
      setAvatarUploading(false);
    }
  };

  // 🔥 Perbaikan di sini: Lakukan casting menggunakan Type Intersection secara aman agar properti profil opsional dapat dibaca statis
  const displayData = (currentUserProfile || user) as (typeof user & {
    bio?: string | null;
    phone?: string | null;
    gender?: string | null;
    date_of_birth?: string | null;
    city?: string | null;
    country?: string | null;
    created_at?: string | null;
    email_verified_at?: string | null;
  });

  const avatarUri = resolveAvatarUri(displayData);
  const hasRealAvatar = !!displayData?.avatar_url && displayData.avatar_url.trim() !== '';

  return (
    <SafeAreaView style={styles.container}>

      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MY ACCOUNT</Text>
          <Text style={styles.headerTitle}>Profile</Text>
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
              <TouchableOpacity
                style={styles.avatarTouchable}
                onPress={handleAvatarPress}
                activeOpacity={0.8}
                disabled={avatarUploading}
              >
                <View style={styles.avatarWrap}>
                  <Image source={{ uri: avatarUri }} style={styles.avatar} onError={() => {}} />
                  <View style={[styles.statusDot, { backgroundColor: PALETTE.green }]} />
                </View>

                <View style={styles.avatarOverlay}>
                  {avatarUploading ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Ionicons name="camera" size={14} color="#FFFFFF" />
                  )}
                </View>

                <View style={[styles.avatarBadge, { backgroundColor: hasRealAvatar ? PALETTE.green : PALETTE.purple }]}>
                  <Text style={styles.avatarBadgeText}>{hasRealAvatar ? 'PHOTO' : 'AUTO'}</Text>
                </View>
              </TouchableOpacity>

              <View style={styles.heroInfo}>
                <Text style={styles.userName}>{displayData?.name?.toUpperCase() || 'No Name Yet'}</Text>
                <Text style={styles.userRole}>{displayData?.email || 'No email on record'}</Text>
                <View style={styles.badgeRow}>
                  <View style={[styles.microBadge, { backgroundColor: PALETTE.purple }]}>
                    <Text style={styles.microBadgeText}>LVL.1</Text>
                  </View>
                  <View style={[styles.microBadge, { backgroundColor: displayData?.role === 'admin' ? PALETTE.yellow : PALETTE.teal }]}>
                    <Text style={[styles.microBadgeText, { color: displayData?.role === 'admin' ? PALETTE.ink : '#FFFFFF' }]}>
                      {displayData?.role?.toUpperCase() || 'MEMBER'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {avatarUploading && (
              <View style={styles.uploadProgressBar}>
                <View style={styles.uploadProgressFill} />
                <Text style={styles.uploadProgressText}>Uploading photo...</Text>
              </View>
            )}

            <View style={styles.heroDivider} />

            <View style={styles.heroMeta}>
              <View style={styles.metaCol}>
                <Ionicons name="finger-print" size={12} color={PALETTE.teal} />
                <Text style={styles.metaText}>
                  ID: {displayData?.id?.substring(0, 8).toUpperCase() || 'N/A'}
                </Text>
              </View>
              <View style={styles.metaCol}>
                <Ionicons name="location-sharp" size={12} color={PALETTE.coral} />
                <Text style={styles.metaText}>
                  {isFetchingMe 
                    ? 'Loading location...' 
                    : `${currentUserProfile?.city || 'City not set'}, ${currentUserProfile?.country?.toUpperCase() || 'ID'}`
                  }
                </Text>
              </View>
            </View>
          </BentoCard>
        </View>

        {/* ================= ABOUT ME ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ABOUT ME</Text>
        </View>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={20} style={styles.dossierCard}>
          {/* BIO */}
          <View style={styles.dossierRow}>
            <View style={styles.dossierTextWrap}>
              <Text style={styles.dossierLabel}>BIO</Text>
              <Text style={styles.dossierBioText}>
                {displayData?.bio 
                  ? `"${displayData.bio}"` 
                  : 'No bio yet. Tell the community a little about yourself and your love for animals.'}
              </Text>
            </View>
          </View>
          
          <View style={styles.dossierDivider} />

          {/* PHONE & GENDER */}
          <View style={styles.dossierGrid}>
            <View style={styles.dossierCol}>
              <Text style={styles.dossierLabel}>PHONE</Text>
              <Text style={styles.dossierValue}>{displayData?.phone || 'Not added'}</Text>
            </View>
            <View style={styles.dossierCol}>
              <Text style={styles.dossierLabel}>GENDER</Text>
              <Text style={styles.dossierValue}>{displayData?.gender || 'Not added'}</Text>
            </View>
          </View>

          <View style={styles.dossierDivider} />

          {/* DOB & JOINED */}
          <View style={styles.dossierGrid}>
            <View style={styles.dossierCol}>
              <Text style={styles.dossierLabel}>BIRTHDAY</Text>
              <Text style={styles.dossierValue}>{displayData?.date_of_birth || 'Not added'}</Text>
            </View>
            <View style={styles.dossierCol}>
              <Text style={styles.dossierLabel}>MEMBER SINCE</Text>
              <Text style={styles.dossierValue}>
                {displayData?.created_at ? displayData.created_at.split('T')[0] : '—'}
              </Text>
            </View>
          </View>
          
          <View style={styles.dossierDivider} />
          
          <View style={styles.dossierRow}>
            <View style={styles.dossierTextWrap}>
              <Text style={styles.dossierLabel}>ACCOUNT STATUS</Text>
              <Text style={[styles.dossierValue, { color: displayData?.email_verified_at ? PALETTE.green : PALETTE.coral }]}>
                {displayData?.email_verified_at 
                  ? 'Verified ✓' 
                  : 'Not verified — check your email to confirm'}
              </Text>
            </View>
          </View>
        </BentoCard>

        {/* ================= MY IMPACT ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>MY IMPACT</Text>
          <Text style={styles.sectionLink}>[ See All ]</Text>
        </View>

        <View style={styles.okrGrid}>
          <View style={styles.okrCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} style={styles.okrCard}>
              <Text style={styles.okrValue}>0</Text>
              <Text style={styles.okrLabel}>RESCUES</Text>
            </BentoCard>
          </View>
          <View style={styles.okrCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.green} radius={16} style={styles.okrCard}>
              <Text style={styles.okrValue}>0</Text>
              <Text style={styles.okrLabel}>ADOPTIONS</Text>
            </BentoCard>
          </View>
          <View style={styles.okrCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={16} style={styles.okrCard}>
              <Text style={styles.okrValue}>0</Text>
              <Text style={styles.okrLabel}>DONATED</Text>
            </BentoCard>
          </View>
        </View>

        {/* ================= ADMIN CONSOLE ================= */}
        {displayData?.role === 'admin' && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>ADMIN PANEL</Text>
              <View style={[styles.authTag, { backgroundColor: PALETTE.coral }]}>
                <Text style={styles.authText}>ADMIN ACCESS</Text>
              </View>
            </View>

            <View style={styles.menuGroup}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={20} style={styles.menuContainer}>
                <TouchableOpacity style={styles.menuItem}>
                  <View style={[styles.menuIconBox, { backgroundColor: PALETTE.ink }]}>
                    <Ionicons name="shield" size={16} color="#FFFFFF" />
                  </View>
                  <View style={styles.menuTextWrap}>
                    <Text style={styles.menuTitle}>System Dashboard</Text>
                    <Text style={styles.menuSub}>Overview & platform stats</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
                </TouchableOpacity>
                <View style={styles.menuDivider} />
                <TouchableOpacity style={styles.menuItem}>
                  <View style={[styles.menuIconBox, { backgroundColor: PALETTE.purple }]}>
                    <Ionicons name="people" size={16} color="#FFFFFF" />
                  </View>
                  <View style={styles.menuTextWrap}>
                    <Text style={styles.menuTitle}>Manage Users</Text>
                    <Text style={styles.menuSub}>View and manage all members</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
                </TouchableOpacity>
                <View style={styles.menuDivider} />
                <TouchableOpacity style={styles.menuItem}>
                  <View style={[styles.menuIconBox, { backgroundColor: PALETTE.teal }]}>
                    <Ionicons name="medical" size={16} color="#FFFFFF" />
                  </View>
                  <View style={styles.menuTextWrap}>
                    <Text style={styles.menuTitle}>Vet Approvals</Text>
                    <Text style={styles.menuSub}>Pending verification requests</Text>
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

        {/* ================= MY ACTIVITY ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>MY ACTIVITY</Text>
        </View>

        <View style={styles.menuGroup}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={20} style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuItem} onPress={handleMfaMenuPress}>
              <View style={[styles.menuIconBox, { backgroundColor: mfaEnabled ? PALETTE.green : PALETTE.yellow }]}>
                <Ionicons
                  name={mfaEnabled ? 'shield-checkmark' : 'shield-outline'}
                  size={16}
                  color={mfaEnabled ? '#FFFFFF' : PALETTE.ink}
                />
              </View>
              <View style={styles.menuTextWrap}>
                <Text style={styles.menuTitle}>Two-Factor Authentication</Text>
                <Text style={[styles.menuSub, { color: mfaEnabled ? PALETTE.green : PALETTE.gray }]}>
                  {mfaEnabled ? 'Enabled — your account is protected' : 'Not enabled — tap to secure your account'}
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
                <Text style={styles.menuTitle}>My Appointments</Text>
                <Text style={styles.menuSub}>Upcoming vet visits</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
            </TouchableOpacity>
            <View style={styles.menuDivider} />
            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIconBox, { backgroundColor: PALETTE.green }]}>
                <Ionicons name="heart" size={16} color="#FFFFFF" />
              </View>
              <View style={styles.menuTextWrap}>
                <Text style={styles.menuTitle}>Donation History</Text>
                <Text style={styles.menuSub}>Your PawHelp contributions</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
            </TouchableOpacity>
            <View style={styles.menuDivider} />
            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIconBox, { backgroundColor: PALETTE.paper, borderWidth: 1, borderColor: PALETTE.ink }]}>
                <Ionicons name="document-text" size={16} color={PALETTE.ink} />
              </View>
              <View style={styles.menuTextWrap}>
                <Text style={styles.menuTitle}>Terms & Privacy</Text>
                <Text style={styles.menuSub}>How we handle your data</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
            </TouchableOpacity>
          </BentoCard>
        </View>

        {/* ================= SIGN OUT ================= */}
        <View style={styles.dangerZoneWrap}>
          <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.coral} radius={20} style={styles.dangerCard}>
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <Ionicons name="power" size={18} color={PALETTE.coral} />
              <Text style={styles.logoutText}>Sign Out</Text>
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
  header:             { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 },
  headerTitleWrap:    { flex: 1 },
  sysTag:             { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.purple, letterSpacing: 1, marginBottom: 2 },
  headerTitle:        { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink, letterSpacing: -0.5 },
  settingsBtn:        { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  heroWrap:           { marginBottom: 24 },
  heroCard:           { padding: 20 },
  heroTop:            { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  avatarTouchable:    { position: 'relative', marginRight: 16 },
  avatarWrap:         { width: 64, height: 64, borderRadius: 16, borderWidth: 2, borderColor: '#FFFFFF', backgroundColor: PALETTE.card, overflow: 'hidden' },
  avatar:             { width: '100%', height: '100%' },
  statusDot:          { position: 'absolute', bottom: 4, right: 4, width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: PALETTE.ink },
  avatarOverlay:      { position: 'absolute', bottom: 0, left: 0, right: 0, height: 24, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', borderBottomLeftRadius: 14, borderBottomRightRadius: 14 },
  avatarBadge:        { position: 'absolute', top: -6, right: -6, paddingHorizontal: 5, paddingVertical: 2, borderRadius: 6, borderWidth: 1.5, borderColor: '#FFFFFF' },
  avatarBadgeText:    { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF' },
  heroInfo:           { flex: 1 },
  userName:           { fontFamily: THEME.font.bold, fontSize: 18, color: '#FFFFFF', letterSpacing: -0.3, marginBottom: 4 },
  userRole:           { fontFamily: THEME.font.mono, fontSize: 10, color: PALETTE.gray, marginBottom: 8 },
  badgeRow:           { flexDirection: 'row', gap: 6 },
  microBadge:         { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  microBadgeText:     { fontFamily: THEME.font.monoBold, fontSize: 9, color: '#FFFFFF', letterSpacing: 0.5 },
  uploadProgressBar:  { marginTop: 12, height: 24, backgroundColor: PALETTE.card, borderRadius: 8, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  uploadProgressFill: { position: 'absolute', left: 0, top: 0, bottom: 0, width: '60%', backgroundColor: PALETTE.teal, opacity: 0.4 },
  uploadProgressText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: '#FFFFFF', letterSpacing: 1 },
  heroDivider:        { height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 16 },
  heroMeta:           { flexDirection: 'row', justifyContent: 'space-between' },
  metaCol:            { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText:           { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.gray },
  dossierCard:        { padding: 16, marginBottom: 24 },
  dossierRow:         { flexDirection: 'row', alignItems: 'flex-start' },
  dossierTextWrap:    { flex: 1 },
  dossierLabel:       { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, marginBottom: 4, letterSpacing: 1 },
  dossierValue:       { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink },
  dossierBioText:     { fontFamily: THEME.font.regular, fontSize: 13, color: PALETTE.ink, fontStyle: 'italic', lineHeight: 20 },
  dossierDivider:     { height: 1, backgroundColor: 'rgba(0,0,0,0.06)', marginVertical: 12 },
  dossierGrid:        { flexDirection: 'row', gap: 16 },
  dossierCol:         { flex: 1 },
  sectionHeader:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, marginTop: 8 },
  sectionTitle:       { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, letterSpacing: 1 },
  sectionLink:        { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.teal },
  okrGrid:            { flexDirection: 'row', gap: 8, marginBottom: 24 },
  okrCol:             { flex: 1 },
  okrCard:            { padding: 16, alignItems: 'center' },
  okrValue:           { fontFamily: THEME.font.bold, fontSize: 28, color: PALETTE.ink, letterSpacing: -1 },
  okrLabel:           { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 1, marginTop: 4 },
  menuGroup:          { marginBottom: 24 },
  menuContainer:      { padding: 4 },
  menuItem:           { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 12 },
  menuIconBox:        { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  menuTextWrap:       { flex: 1 },
  menuTitle:          { fontFamily: THEME.font.bold, fontSize: 13, color: PALETTE.ink, marginBottom: 2 },
  menuSub:            { fontFamily: THEME.font.mono, fontSize: 10, color: PALETTE.gray },
  menuDivider:        { height: 1, backgroundColor: PALETTE.card, marginHorizontal: 12 },
  notifBadge:         { backgroundColor: PALETTE.coral, borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2, marginRight: 4 },
  notifText:          { fontFamily: THEME.font.monoBold, fontSize: 10, color: '#FFFFFF' },
  authTag:            { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  authText:           { fontFamily: THEME.font.monoBold, fontSize: 9, color: '#FFFFFF', letterSpacing: 0.5 },
  dangerZoneWrap:     { marginBottom: 16 },
  dangerCard:         { padding: 4 },
  logoutBtn:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, gap: 10 },
  logoutText:         { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.coral, letterSpacing: 1 },
});
