import React, { useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  Pressable,
  Animated 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router'; // ✅ Href ditambahkan
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
// ✅ BrutalistModal diganti menjadi GlobalAlertModal agar seirama dengan useAlertStore global
import { BentoCard, BrutalistInput, GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useResetPasswordForm } from '../hooks/useResetPasswordForm';

export default function ResetPasswordForm() {
  const {
    token,
    setToken,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    modalVisible, // Dipertahankan agar destructuring tidak rusak
    modalConfig,  // Dipertahankan agar destructuring tidak rusak
    handleCloseModal,
    isLoading,
    handleResetPassword,
  } = useResetPasswordForm();

  // Dynamic system style hooks untuk konsistensi adaptif
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const accentColor = useThemeColor({}, 'accent');       // Coral
  const secondaryColor = useThemeColor({}, 'secondary');   // Teal

  // Fetch adaptive flat-tint matrix components
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');

  // Mechanical Pop Micro-interaction Physics
  const executeBtnAnim = useRef(new Animated.Value(0)).current;

  const createPressAnimation = (toValue: number) => {
    return Animated.spring(executeBtnAnim, {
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

          {/* ================= BRANDING SECTION ================= */}
          <View style={styles.brandSection}>
            <View style={styles.logoFrame}>
              <BentoCard 
                bg={subtleBgAccent} 
                shadowBg={borderColor} 
                radius={24} 
                style={[styles.logoBox, { borderColor: borderColor, borderWidth: THEME.border.width }]}
              >
                <Ionicons name="shield-half" size={42} color={accentColor} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, { backgroundColor: cardBg, borderColor: borderColor, borderWidth: 1.5 }]}>
              <Text style={[styles.sysTagText, { color: accentColor }]}>OVERRIDE_MODE</Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>RESET_ACCESS_CODE</Text>
            <Text style={[styles.headerSub, { color: textColor }]}>
              Inject structural cryptography parameters to claim terminal node access
            </Text>
          </View>

          {/* ================= INTRO INFO BANNER ================= */}
          <View style={[styles.introBanner, { backgroundColor: accentColor + '15', borderColor: accentColor + '30' }]}>
            <Ionicons name="alert-circle" size={16} color={accentColor} style={{ marginTop: 2 }} />
            <Text style={[styles.introText, { color: textColor }]}>
              ATTENTION: The authorization token is volatile and single-use. Ensure your new access credentials strictly meet protected network policy standards before execution.
            </Text>
          </View>

          {/* ================= DATA INPUT FORM SECTION ================= */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="DISPATCHED_RECOVERY_TOKEN"
              iconName="keypad"
              placeholder="Enter cryptographic secure token..."
              value={token}
              onChangeText={setToken}
              editable={!isLoading}
            />
            <BrutalistInput
              label="NEW_ACCESS_CODE"
              iconName="lock-open"
              placeholder="Deploy new security password..."
              isPassword={true}
              value={newPassword}
              onChangeText={setNewPassword}
              editable={!isLoading}
            />
            <BrutalistInput
              label="VERIFY_ACCESS_CODE"
              iconName="shield-checkmark"
              placeholder="Repeat new security password..."
              isPassword={true}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              editable={!isLoading}
            />
          </View>

          {/* ================= PRIMARY EXECUTE SUBMIT ACTION ================= */}
          <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ translateX: executeBtnAnim }, { translateY: executeBtnAnim }] }]}>
            <BentoCard
              bg={accentColor}
              shadowBg={borderColor}
              radius={THEME.border.smallRadius}
              onPressIn={() => createPressAnimation(THEME.shadow.offset / 2).start()}
              onPressOut={() => createPressAnimation(0).start()}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                handleResetPassword();
              }}
              style={{ borderColor: borderColor, borderWidth: THEME.border.width }}
            >
              <View style={styles.actionBtnContent}>
                <Text style={[styles.actionBtnText, { color: PALETTE.white }]}>
                  {isLoading ? 'EXECUTING_OVERRIDE...' : 'COMMIT_CREDENTIAL_PATCH'}
                </Text>
                {!isLoading && <Ionicons name="checkmark-done" size={16} color={PALETTE.white} />}
              </View>
            </BentoCard>
          </Animated.View>
          
          {/* ================= ABORT BACK TO DIRECTORY ================= */}
          <Pressable 
            style={({ pressed }) => [styles.abortBtn, pressed && styles.linkPressed]} 
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.replace('/login' as Href);
            }}
          >
            <Text style={[styles.abortBtnText, { color: secondaryColor }]}>
              ABORT_FLOW // RETURN_TO_HANDSHAKE
            </Text>
          </Pressable>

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
  scrollContent:    { flexGrow: 1, paddingHorizontal: THEME.spacing.xl, paddingTop: 60, paddingBottom: 40, justifyContent: 'center' },
  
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
  btnWrapper:       { width: '100%', marginBottom: THEME.spacing.md },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: THEME.spacing.md },
  actionBtnText:    { fontFamily: THEME.font.monoBold, fontSize: 12, letterSpacing: 1, marginRight: 8 },
  
  // --- ABORT TRIGGER CONTROLS ---
  abortBtn:         { alignItems: 'center', paddingVertical: THEME.spacing.sm, alignSelf: 'center' },
  abortBtnText:     { fontFamily: THEME.font.monoBold, fontSize: 11, letterSpacing: 0.2 }
});
