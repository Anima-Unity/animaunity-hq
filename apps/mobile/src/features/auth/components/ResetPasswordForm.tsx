// features/auth/components/ResetPasswordForm.tsx
import React, { useRef, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  Pressable,
  Animated,
  TextInput,
  ActivityIndicator
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router'; 
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useResetPasswordForm } from '../hooks/useResetPasswordForm';

export default function ResetPasswordForm() {
  const insets = useSafeAreaInsets();
  const {
    token,
    setToken,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    isLoading,
    handleResetPassword,
  } = useResetPasswordForm();

  // Focus tracking for form inputs
  const [focusedField, setFocusedField] = useState<'token' | 'newPassword' | 'confirmPassword' | null>(null);

  // ===== ADAPTIVE DESIGN TOKENS =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');
  const accentColor         = useThemeColor({}, 'accent');       
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');

  // Animation Scale Physics
  const executeBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: appBackground }]}>
      <GlobalAlertModal />

      {/* ================= FIXED TOP HEADER BAR ================= */}
      <View style={[styles.topHeader, { paddingTop: insets.top + 8, borderBottomColor: borderDefault + '10' }]}>
        <Pressable 
          style={({ pressed }) => [styles.backBtn, pressed && styles.linkPressed]} 
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.replace('/login' as Href);
          }}
          disabled={isLoading}
          hitSlop={12}
        >
          <Ionicons name="arrow-back-outline" size={18} color={primaryTint} />
          <Text style={[styles.backBtnText, { color: primaryTint }]}>Back to Login</Text>
        </Pressable>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 32 }]} 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled" 
        >

          {/* ================= BRANDING / HERO AREA ================= */}
          <View style={styles.brandSection}>
            <View style={[styles.logoBox, { backgroundColor: subtleBgAccent, borderColor: accentColor + '20' }]}>
              <Ionicons name="shield-checkmark-sharp" size={32} color={accentColor} />
            </View>
            
            <View style={[styles.sysTag, { backgroundColor: borderDefault + '15' }]}>
              <Text style={[styles.sysTagText, { color: accentColor }]}>Security Credentials</Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>Set New Password</Text>
            <Text style={[styles.headerSub, { color: textSecondaryColor }]}>
              Enter your reset token and configure your new secure access password.
            </Text>
          </View>

          {/* ================= FORM CARD CONTAINER ================= */}
          <View style={styles.formCardContainer}>
            {/* DECORATIVE AMBIENT BUBBLES */}
            <View style={[styles.bubbleLarge, { backgroundColor: primaryTint + '12' }]} pointerEvents="none" />
            <View style={[styles.bubbleSmall, { backgroundColor: primaryTint + '0A' }]} pointerEvents="none" />

            {/* HEADER */}
            <View style={styles.formHeader}>
              <View style={styles.titleRow}>
                <View style={[styles.iconPill, { backgroundColor: primaryTint + '18' }]}>
                  <Ionicons name="key-sharp" size={15} color={primaryTint} />
                </View>
                <Text style={[styles.cardTitle, { color: textColor }]}>Update Credentials</Text>
              </View>
              <Text style={[styles.cardDescription, { color: textSecondaryColor }]}>
                Your recovery token is single-use. Ensure your new password meets standard security guidelines.
              </Text>
            </View>

            {/* FORM INPUTS */}
            <View style={styles.formSection}>
              {/* FIELD 1: TOKEN */}
              <View style={styles.fieldGroup}>
                <Text style={[styles.inputLabel, { color: textColor }]}>Recovery Token</Text>
                <View style={[
                  styles.cleanInputWrapper, 
                  focusedField === 'token' && [styles.inputBoxFocused, { borderColor: primaryTint }]
                ]}>
                  <Ionicons 
                    name="keypad-outline" 
                    size={18} 
                    color={focusedField === 'token' ? primaryTint : '#94A3B8'} 
                    style={{ marginRight: 8 }} 
                  />
                  <TextInput
                    style={[styles.cleanInput, { color: textColor }]}
                    placeholder="Enter security token..."
                    placeholderTextColor="#94A3B8"
                    value={token}
                    onChangeText={setToken}
                    onFocus={() => setFocusedField('token')}
                    onBlur={() => setFocusedField(null)}
                    editable={!isLoading}
                  />
                </View>
              </View>

              {/* FIELD 2: NEW PASSWORD */}
              <View style={styles.fieldGroup}>
                <Text style={[styles.inputLabel, { color: textColor }]}>New Password</Text>
                <View style={[
                  styles.cleanInputWrapper, 
                  focusedField === 'newPassword' && [styles.inputBoxFocused, { borderColor: primaryTint }]
                ]}>
                  <Ionicons 
                    name="lock-open-outline" 
                    size={18} 
                    color={focusedField === 'newPassword' ? primaryTint : '#94A3B8'} 
                    style={{ marginRight: 8 }} 
                  />
                  <TextInput
                    style={[styles.cleanInput, { color: textColor }]}
                    placeholder="Enter new password..."
                    placeholderTextColor="#94A3B8"
                    secureTextEntry
                    value={newPassword}
                    onChangeText={setNewPassword}
                    onFocus={() => setFocusedField('newPassword')}
                    onBlur={() => setFocusedField(null)}
                    editable={!isLoading}
                  />
                </View>
              </View>

              {/* FIELD 3: CONFIRM PASSWORD */}
              <View style={styles.fieldGroup}>
                <Text style={[styles.inputLabel, { color: textColor }]}>Confirm New Password</Text>
                <View style={[
                  styles.cleanInputWrapper, 
                  focusedField === 'confirmPassword' && [styles.inputBoxFocused, { borderColor: primaryTint }]
                ]}>
                  <Ionicons 
                    name="shield-checkmark-outline" 
                    size={18} 
                    color={focusedField === 'confirmPassword' ? primaryTint : '#94A3B8'} 
                    style={{ marginRight: 8 }} 
                  />
                  <TextInput
                    style={[styles.cleanInput, { color: textColor }]}
                    placeholder="Re-enter new password..."
                    placeholderTextColor="#94A3B8"
                    secureTextEntry
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    onFocus={() => setFocusedField('confirmPassword')}
                    onBlur={() => setFocusedField(null)}
                    editable={!isLoading}
                  />
                </View>
              </View>
            </View>

            {/* PRIMARY EXECUTE SUBMIT ACTION */}
            <Animated.View 
              pointerEvents={isLoading ? 'none' : 'auto'}
              style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ scale: executeBtnScale }] }]}
            >
              <Pressable
                onPressIn={() => createPressAnimation(executeBtnScale, 0.97).start()}
                onPressOut={() => createPressAnimation(executeBtnScale, 1).start()}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  handleResetPassword();
                }}
                disabled={isLoading}
                style={styles.pressableContainer}
              >
                <View style={[styles.actionBtn, { backgroundColor: primaryTint }]}>
                  {isLoading ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <View style={styles.actionBtnContent}>
                      <Text style={styles.actionBtnText}>Update Password</Text>
                      <Ionicons name="checkmark-done" size={16} color="#FFFFFF" />
                    </View>
                  )}
                </View>
              </Pressable>
            </Animated.View>

            {/* FOOTER SECURITY NOTE */}
            <View style={styles.securityBanner}>
              <Ionicons name="lock-closed" size={14} color={primaryTint} />
              <Text style={[styles.securityBannerText, { color: textSecondaryColor }]}>
                After updating your password, you will be redirected to log in with your new credentials.
              </Text>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  topHeader: {
    width: '100%',
    paddingHorizontal: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6, 
    alignSelf: 'flex-start', 
    paddingVertical: 6 
  },
  backBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    letterSpacing: -0.1 
  },
  scrollContent: { 
    flexGrow: 1, 
    paddingHorizontal: 20, 
    paddingTop: 24, 
  },
  brandSection: { 
    alignItems: 'center', 
    marginBottom: 16, 
    gap: 10,
  },
  logoBox: { 
    width: 68, 
    height: 68, 
    borderRadius: 20,
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 1,
  },
  sysTag: { 
    paddingHorizontal: 12, 
    paddingVertical: 3, 
    borderRadius: 99,
  },
  sysTagText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    letterSpacing: -0.1 
  },
  titleSection: { 
    marginBottom: 16, 
    alignItems: 'center' 
  },
  headerTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 24, 
    letterSpacing: -0.5, 
    marginBottom: 4, 
    textAlign: 'center' 
  },
  headerSub: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12.5, 
    textAlign: 'center', 
    lineHeight: 18, 
    paddingHorizontal: 16 
  },
  formCardContainer: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 14,
    position: 'relative',
    overflow: 'hidden',
  },
  bubbleLarge: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -80,
    right: -40,
  },
  bubbleSmall: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    bottom: -40,
    left: -30,
  },
  formHeader: {
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconPill: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    letterSpacing: -0.3,
  },
  cardDescription: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  formSection: { 
    gap: 12,
    width: '100%' 
  },
  fieldGroup: {
    gap: 6,
  },
  inputLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: -0.1
  },
  cleanInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
    backgroundColor: '#F8FAFC',
  },
  inputBoxFocused: {
    backgroundColor: '#FFFFFF',
  },
  cleanInput: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 13.5,
    padding: 0,
    margin: 0,
  },
  linkPressed: { 
    opacity: 0.5 
  },
  btnWrapper: { 
    width: '100%',
    marginTop: 4,
  },
  pressableContainer: { 
    width: '100%' 
  },
  actionBtn: {
    height: 50,
    borderRadius: THEME.border.pillRadius,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  actionBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14.5, 
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  securityBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },
  securityBannerText: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 11,
    lineHeight: 15,
  },
});
