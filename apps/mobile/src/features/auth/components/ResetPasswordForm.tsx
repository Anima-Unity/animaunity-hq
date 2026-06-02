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
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';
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
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    handleResetPassword,
  } = useResetPasswordForm();

  // Dynamic system style hooks for light/dark responsive UI
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const accentColor = useThemeColor({}, 'accent');       // Coral
  const primaryColor = useThemeColor({}, 'primary');     // Yellow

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
      <BrutalistModal
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={handleCloseModal}
      />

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
              <Text style={[styles.sysTagText, { color: textColor }]}>CREDENTIAL UPDATE</Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>Reset Password</Text>
            <Text style={[styles.headerSub, { color: textColor }]}>
              Create a strong new password to secure your helper account
            </Text>
          </View>

          {/* ================= DATA INPUT FORM SECTION ================= */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="RECOVERY TOKEN"
              iconName="keypad"
              placeholder="Enter your verification token"
              value={token}
              onChangeText={setToken}
              editable={!isLoading}
            />
            <BrutalistInput
              label="NEW PASSWORD"
              iconName="lock-open"
              placeholder="Enter your new password"
              isPassword={true}
              value={newPassword}
              onChangeText={setNewPassword}
              editable={!isLoading}
            />
            <BrutalistInput
              label="CONFIRM PASSWORD"
              iconName="shield-checkmark"
              placeholder="Repeat your new password"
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
                  {isLoading ? 'SAVING CHANGES...' : 'UPDATE PASSWORD'}
                </Text>
                {!isLoading && <Ionicons name="checkmark-done" size={18} color={PALETTE.white} />}
              </View>
            </BentoCard>
          </Animated.View>
          
          {/* ================= ABORT BACK TO DIRECTORY ================= */}
          <Pressable 
            style={({ pressed }) => [styles.abortBtn, pressed && styles.linkPressed]} 
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.replace('/login');
            }}
          >
            <Text style={[styles.abortBtnText, { color: textColor }]}>
              Cancel & Return to Sign In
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
  container:        { flex: 1 },
  scrollContent:    { flexGrow: 1, paddingHorizontal: THEME.spacing.xl, paddingTop: 60, paddingBottom: 40, justifyContent: 'center' },
  
  // --- BRANDING SECTION ---
  brandSection:     { alignItems: 'center', marginBottom: 36, position: 'relative' },
  logoFrame:        { width: 88, height: 88, overflow: 'visible' },
  logoBox:          { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag:           { position: 'absolute', bottom: -12, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 6 },
  sysTagText:       { fontFamily: THEME.font.monoBold, fontSize: 8, letterSpacing: 0.5 },
  
  // --- TITLES ---
  titleSection:     { marginBottom: THEME.spacing.xl, alignItems: 'center' },
  headerTitle:      { fontFamily: THEME.font.bold, fontSize: 34, letterSpacing: -0.8, marginBottom: 6, textAlign: 'center' },
  headerSub:        { fontFamily: THEME.font.regular, fontSize: 13, opacity: 0.5, textAlign: 'center', lineHeight: 18 },
  
  // --- FORM FIELDS & INTERNALS ---
  formSection:      { gap: THEME.spacing.md, marginBottom: THEME.spacing.xl },
  linkPressed:      { opacity: 0.65 },
  
  // --- BUTTON GRID COMPOSITION ---
  btnWrapper:       { width: '100%', marginBottom: THEME.spacing.md },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: THEME.spacing.md },
  actionBtnText:    { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: 0.5, marginRight: 8 },
  
  // --- ABORT TRIGGER CONTROLS ---
  abortBtn:         { alignItems: 'center', paddingVertical: THEME.spacing.sm, alignSelf: 'center' },
  abortBtnText:     { fontFamily: THEME.font.mono, fontSize: 11, textDecorationLine: 'underline', opacity: 0.6 }
});
