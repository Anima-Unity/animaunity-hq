// features/auth/components/ForgotPasswordForm.tsx
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  TextInput,
  Keyboard,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'; 
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useForgotPasswordForm } from '../hooks/useForgotPasswordForm';
import { useAlertStore } from '@/store/useAlertStore'; 

export default function ForgotPasswordForm() {
  const insets = useSafeAreaInsets();
  const {
    email,
    setEmail,
    isLoading,
    handleRequestReset,
  } = useForgotPasswordForm();

  const [isFocused, setIsFocused] = useState(false);

  // ===== ADAPTIVE DESIGN TOKENS =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');
  const infoColor           = useThemeColor({}, 'info');
  const subtleBgInfo        = useThemeColor({}, 'subtleBgInfo');

  const showAlert = useAlertStore((state) => state.showAlert);
  const submitBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  const validateAndRequest = () => {
    Keyboard.dismiss();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Invalid Email Address',
        message: 'Please provide a valid email address so AnimaUnity can send your password recovery link.',
        type: 'WARNING'
      });
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    handleRequestReset();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      <GlobalAlertModal />

      {/* ================= FIXED TOP HEADER BAR ================= */}
      <View style={[styles.topHeader, { borderBottomColor: borderDefault + '10' }]}>
        <Pressable 
          style={({ pressed }) => [styles.backBtn, pressed && styles.linkPressed]} 
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.back();
          }}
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
        >

          {/* ================= BRANDING / HERO AREA ================= */}
          <View style={styles.brandSection}>
            <View style={[styles.logoBox, { backgroundColor: subtleBgInfo, borderColor: infoColor + '20' }]}>
              <Ionicons name="key-sharp" size={32} color={infoColor} />
            </View>
            
            <View style={[styles.sysTag, { backgroundColor: borderDefault + '15' }]}>
              <Text style={[styles.sysTagText, { color: infoColor }]}>Account Recovery</Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>Reset Password</Text>
            <Text style={[styles.headerSub, { color: textSecondaryColor }]}>
              Request a password reset link to regain secure access to your account.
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
                  <Ionicons name="mail-open" size={15} color={primaryTint} />
                </View>
                <Text style={[styles.cardTitle, { color: textColor }]}>Verification Details</Text>
              </View>
              <Text style={[styles.cardDescription, { color: textSecondaryColor }]}>
                Enter your registered primary email address below. We will send a secure password reset link directly to your inbox.
              </Text>
            </View>

            {/* FIELD: EMAIL */}
            <View style={styles.formSection}>
              <Text style={[styles.inputLabel, { color: textColor }]}>Registered Email Address</Text>
              <View style={[
                styles.cleanInputWrapper, 
                isFocused && [styles.inputBoxFocused, { borderColor: primaryTint }]
              ]}>
                <Ionicons 
                  name="mail-outline" 
                  size={18} 
                  color={isFocused ? primaryTint : '#94A3B8'} 
                  style={{ marginRight: 8 }} 
                />
                <TextInput
                  style={[styles.cleanInput, { color: textColor }]}
                  placeholder="guardian@animaunity.org"
                  placeholderTextColor="#94A3B8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  editable={!isLoading}
                />
              </View>
            </View>

            {/* PRIMARY RESET SUBMIT ACTION */}
            <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ scale: submitBtnScale }] }]}>
              <Pressable
                onPressIn={() => createPressAnimation(submitBtnScale, 0.97).start()}
                onPressOut={() => createPressAnimation(submitBtnScale, 1).start()}
                onPress={validateAndRequest}
                disabled={isLoading}
                style={styles.pressableContainer}
              >
                <View style={[styles.actionBtn, { backgroundColor: primaryTint }]}>
                  {isLoading ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <View style={styles.actionBtnContent}>
                      <Text style={styles.actionBtnText}>Send Recovery Link</Text>
                      <Ionicons name="paper-plane-outline" size={16} color="#FFFFFF" />
                    </View>
                  )}
                </View>
              </Pressable>
            </Animated.View>

            {/* FOOTER SECURITY BANNER */}
            <View style={styles.securityBanner}>
              <Ionicons name="shield-checkmark" size={14} color={primaryTint} />
              <Text style={[styles.securityBannerText, { color: textSecondaryColor }]}>
                Password reset tokens expire automatically after 15 minutes for security.
              </Text>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  topHeader: {
    width: '100%',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 12,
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
    gap: 6,
    width: '100%' 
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
