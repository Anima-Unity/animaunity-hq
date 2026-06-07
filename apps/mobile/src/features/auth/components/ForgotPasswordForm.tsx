import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
// ✅ BrutalistModal diganti menjadi GlobalAlertModal agar konsisten dengan arsitektur store alert
import { BentoCard, BrutalistInput, GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useForgotPasswordForm } from '../hooks/useForgotPasswordForm';

export default function ForgotPasswordForm() {
  const {
    email,
    setEmail,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    handleRequestReset,
  } = useForgotPasswordForm();

  // Dynamic system style hooks untuk konsistensi adaptif
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const infoColor = useThemeColor({}, 'info');           // Purple
  const secondaryColor = useThemeColor({}, 'secondary');   // Teal

  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');

  // Mechanical Pop Micro-interaction Physics
  const submitBtnAnim = useRef(new Animated.Value(0)).current;

  const createPressAnimation = (toValue: number) => {
    return Animated.spring(submitBtnAnim, {
      toValue,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    });
  };

  return (
    <>
      {/* ✅ Pemanggilan GlobalAlertModal disesuaikan tanpa menggunakan props */}
      <GlobalAlertModal />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          {/* ================= BACK TO LOGIN TRIGGER ================= */}
          <Pressable 
            style={({ pressed }) => [styles.backBtn, pressed && styles.linkPressed]} 
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.back();
            }}
          >
            <Ionicons name="arrow-back" size={14} color={secondaryColor} />
            <Text style={[styles.backBtnText, { color: secondaryColor }]}>RETURN_TO_HANDSHAKE</Text>
          </Pressable>

          {/* ================= BRANDING SECTION ================= */}
          <View style={styles.brandSection}>
            <View style={styles.logoFrame}>
              <BentoCard 
                bg={subtleBgInfo} 
                shadowBg={borderColor} 
                radius={24} 
                style={[styles.logoBox, { borderColor: borderColor, borderWidth: THEME.border.width }]}
              >
                <Ionicons name="key-outline" size={42} color={infoColor} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, { backgroundColor: cardBg, borderColor: borderColor, borderWidth: 1.5 }]}>
              <Text style={[styles.sysTagText, { color: infoColor }]}>RECOVERY_PROTOCOL</Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>ACCESS_RECOVERY</Text>
            <Text style={[styles.headerSub, { color: textColor }]}>Initiate remote identity patch override sequence</Text>
          </View>

          {/* ================= INTRO INFO BANNER ================= */}
          <View style={[styles.introBanner, { backgroundColor: infoColor + '15', borderColor: infoColor + '30' }]}>
            <Ionicons name="git-network" size={16} color={infoColor} style={{ marginTop: 2 }} />
            <Text style={[styles.introText, { color: textColor }]}>
              Input the registered primary terminal routing address. The core intelligence module will dispatch a cryptographically secured transmission containing link state overrides.
            </Text>
          </View>

          {/* ================= DATA INPUT FORM SECTION ================= */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="TARGET_EMAIL_ADDRESS"
              iconName="mail"
              placeholder="guardian@animaunity.org"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!isLoading}
            />
          </View>

          {/* ================= PRIMARY RESET SUBMIT ACTION ================= */}
          <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ translateX: submitBtnAnim }, { translateY: submitBtnAnim }] }]}>
            <BentoCard
              bg={infoColor}
              shadowBg={borderColor}
              radius={THEME.border.smallRadius}
              onPressIn={() => createPressAnimation(THEME.shadow.offset / 2).start()}
              onPressOut={() => createPressAnimation(0).start()}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                handleRequestReset();
              }}
              style={{ borderColor: borderColor, borderWidth: THEME.border.width }}
            >
              <View style={styles.actionBtnContent}>
                <Text style={[styles.actionBtnText, { color: PALETTE.paper }]}>
                  {isLoading ? 'DISPATCHING_PACKETS...' : 'REQUEST_OVERRIDE_LINK'}
                </Text>
                {!isLoading && <Ionicons name="paper-plane" size={16} color={PALETTE.paper} />}
              </View>
            </BentoCard>
          </Animated.View>

        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent:    { flexGrow: 1, paddingHorizontal: THEME.spacing.xl, paddingTop: 40, paddingBottom: 40, justifyContent: 'center' },
  
  // --- NAVIGATION BACK LINK ---
  backBtn:          { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 32, alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 2 },
  backBtnText:      { fontFamily: THEME.font.monoBold, fontSize: 11, letterSpacing: 0.2 },
  
  // --- BRANDING SECTION ---
  brandSection:     { alignItems: 'center', marginBottom: 36, position: 'relative' },
  logoFrame:        { width: 88, height: 88, overflow: 'visible' },
  logoBox:          { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag:           { position: 'absolute', bottom: -12, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 6 },
  sysTagText:       { fontFamily: THEME.font.monoBold, fontSize: 8, letterSpacing: 0.5 },
  
  // --- TITLES ---
  titleSection:     { marginBottom: 16, alignItems: 'center' },
  headerTitle:      { fontFamily: THEME.font.bold, fontSize: 26, letterSpacing: -0.5, marginBottom: 6, textAlign: 'center' },
  headerSub:        { fontFamily: THEME.font.monoBold, fontSize: 10, opacity: 0.5, textAlign: 'center', lineHeight: 16, paddingHorizontal: 12 },
  
  // --- INTRO BANNER ---
  introBanner:      { flexDirection: 'row', gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 24 },
  introText:        { flex: 1, fontFamily: THEME.font.monoBold, fontSize: 10, lineHeight: 16, letterSpacing: 0.2 },

  // --- FORM FIELDS & INTERNALS ---
  formSection:      { gap: THEME.spacing.md, marginBottom: THEME.spacing.xl },
  linkPressed:      { opacity: 0.65 },
  
  // --- BUTTON GRID COMPOSITION ---
  btnWrapper:       { width: '100%' },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: THEME.spacing.md },
  actionBtnText:    { fontFamily: THEME.font.monoBold, fontSize: 12, letterSpacing: 1, marginRight: 8 }
});
