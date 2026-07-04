// features/auth/components/ForgotPasswordForm.tsx atau lokasi file ForgotPasswordForm Anda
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
  TextInput,
  Keyboard,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'; 
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; 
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

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const infoColor           = useThemeColor({}, 'info');           // Muted Blue/Purple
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
        title: 'Invalid Email',
        message: 'Please provide a valid email address so Anima can send you the link.',
        type: 'warning'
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

          {/* ================= BRANDING AREA (FIXED OVERLAP BUG) ================= */}
          <View style={styles.brandSection}>
            <BentoCard 
              bg={subtleBgInfo} 
              borderColor={infoColor + '15'} 
              radius={24} 
              noShadow={false}
              style={styles.logoBox}
            >
              <Ionicons name="key-outline" size={36} color={infoColor} />
            </BentoCard>
            
            {/* Menggunakan Susunan Stack Vertikal Alami Tanpa Posisi Absolut */}
            <View style={[styles.sysTag, { backgroundColor: borderDefault + '15' }]}>
              <Text style={[styles.sysTagText, { color: infoColor }]}>Account Security</Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>Reset Password</Text>
            <Text style={[styles.headerSub, { color: textSecondaryColor }]}>
              Enter your registration details below to regain portal access.
            </Text>
          </View>

          {/* ================= INTRO INFO BANNER ================= */}
          <View style={[styles.introBanner, { backgroundColor: borderDefault + '20', borderColor: borderDefault }]}>
            <Ionicons name="mail-open-outline" size={18} color={infoColor} style={{ marginTop: 1 }} />
            <Text style={[styles.introText, { color: textSecondaryColor }]}>
              Input your registered primary email address. Anima will promptly send a secure password reset link directly to your inbox.
            </Text>
          </View>

          {/* ================= DATA INPUT FORM SECTION ================= */}
          <View style={styles.formSection}>
            <Text style={[styles.inputLabel, { color: textColor }]}>Email Address</Text>
            <View style={[styles.cleanInputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
              <Ionicons name="mail-outline" size={16} color={primaryTint} style={{ marginRight: 8 }} />
              <TextInput
                style={[styles.cleanInput, { color: textColor }]}
                placeholder="guardian@animaunity.org"
                placeholderTextColor={textSecondaryColor}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                editable={!isLoading}
              />
            </View>
          </View>

          {/* ================= PRIMARY RESET SUBMIT ACTION ================= */}
          <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ scale: submitBtnScale }] }]}>
            <Pressable
              onPressIn={() => createPressAnimation(submitBtnScale, 0.96).start()}
              onPressOut={() => createPressAnimation(submitBtnScale, 1).start()}
              onPress={validateAndRequest}
              disabled={isLoading}
              style={styles.pressableContainer}
            >
              <View style={[styles.actionBtn, { backgroundColor: primaryTint }]}>
                <Text style={styles.actionBtnText}>
                  {isLoading ? 'Sending Link...' : 'Send Password Reset Link'}
                </Text>
                {!isLoading && <Ionicons name="paper-plane-outline" size={15} color="#FFFFFF" />}
              </View>
            </Pressable>
          </Animated.View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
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
    paddingHorizontal: 24, // Standardisasi 24px horizontal grid system
    paddingTop: 24, 
  },
  brandSection: { 
    alignItems: 'center', 
    marginBottom: 24, 
    gap: 12 // Spacing yang aman antar elemen lencana
  },
  logoFrame: { 
    width: 80, 
    height: 80 
  },
  logoBox: { 
    width: 76, 
    height: 76, 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 1 
  },
  sysTag: { 
    paddingHorizontal: 12, 
    paddingVertical: 3, 
    borderRadius: 99 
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
    fontSize: 26, 
    letterSpacing: -0.5, 
    marginBottom: 4, 
    textAlign: 'center' 
  },
  headerSub: { 
    fontFamily: THEME.font.regular, 
    fontSize: 13, 
    textAlign: 'center', 
    lineHeight: 18, 
    paddingHorizontal: 16 
  },
  introBanner: { 
    flexDirection: 'row', 
    gap: 10, 
    padding: 12, 
    borderRadius: 12, 
    borderWidth: 1, 
    marginBottom: 20 
  },
  introText: { 
    flex: 1, 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    lineHeight: 17 
  },
  formSection: { 
    marginBottom: 24,
    width: '100%' 
  },
  inputLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    marginBottom: 8,
    letterSpacing: -0.1
  },
  cleanInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: THEME.border.smallRadius,
    paddingHorizontal: 12,
    height: 46,
  },
  cleanInput: {
    flex: 1,
    fontFamily: THEME.font.bold,
    fontSize: 14,
    padding: 0,
    margin: 0,
  },
  linkPressed: { 
    opacity: 0.5 
  },
  btnWrapper: { 
    width: '100%' 
  },
  pressableContainer: { 
    width: '100%' 
  },
  actionBtn: {
    height: 48,
    borderRadius: THEME.border.radius - 8,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    width: '100%',
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    color: '#FFFFFF' 
  }
});
