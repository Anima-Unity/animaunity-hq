import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Animated, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuthStore } from '@/store/useAuthStore';
import { api } from '@/services/api/client';

export default function VerifyEmailScreen() {
  const { email } = useLocalSearchParams(); 
  
  const [countdown, setCountdown] = useState(60);
  const [isResending, setIsResending] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({ 
    title: '', 
    message: '', 
    type: 'info' as 'error' | 'warning' | 'success' | 'info'
  });

  const resendEmailVerification = useAuthStore((state) => state.resendEmailVerification);

  // Dynamic system style hooks for light/dark responsive UI
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const backgroundBg = useThemeColor({}, 'background');
  
  const successColor = useThemeColor({}, 'success');     // Green
  const primaryColor = useThemeColor({}, 'primary');     // Yellow
  const infoColor = useThemeColor({}, 'info');           // Purple
  const accentColor = useThemeColor({}, 'accent');       // Coral

  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');

  // Mechanical Pop Micro-interaction Physics
  const actionBtnAnim = useRef(new Animated.Value(0)).current;

  const createPressAnimation = (toValue: number) => {
    return Animated.spring(actionBtnAnim, {
      toValue,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    });
  };

  useEffect(() => {
    let timer: any;
    if (countdown > 0 && !isVerified) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [countdown, isVerified]);

  useEffect(() => {
    if (isVerified) return;

    const pollingInterval = setInterval(async () => {
      if (!email) return;

      try {
        const response = await api.get(`/auth/email/check?email=${email}`);
        
        if (response.data?.data?.verified === true) {
          clearInterval(pollingInterval);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          setIsVerified(true);
        }
      } catch (error) {
        // Silent error
      }
    }, 4000);

    return () => clearInterval(pollingInterval);
  }, [email, isVerified]);

  const showModal = (title: string, message: string, type: 'error' | 'warning' | 'success' | 'info') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  const handleResendEmail = async () => {
    if (countdown > 0 || isResending || !email) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsResending(true);

    try {
      await resendEmailVerification(email as string);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showModal('Email Dispatched', 'A new verification link has been sent to your email address.', 'success');
      setCountdown(60);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('System Error', error?.message || 'Failed to resend verification email.', 'error');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <BrutalistModal
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={() => setModalVisible(false)}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {isVerified ? (
          /* ================= STATE: SUCCESS VERIFIED ================= */
          <View style={styles.fadeContainer}>
            <View style={styles.brandSection}>
              <View style={styles.logoFrame}>
                <BentoCard bg={subtleBgSuccess} shadowBg={borderColor} radius={24} style={[styles.logoBox, { borderColor: borderColor, borderWidth: THEME.border.width }]}>
                  <Ionicons name="shield-checkmark" size={54} color={successColor} />
                </BentoCard>
              </View>
              <View style={[styles.sysTag, { backgroundColor: cardBg, borderColor: borderColor, borderWidth: 1.5 }]}>
                <Text style={[styles.sysTagText, { color: textColor }]}>IDENTITY CONFIRMED</Text>
              </View>
            </View>

            <View style={styles.titleSection}>
              <Text style={[styles.headerTitle, { color: textColor }]}>Account Verified!</Text>
              <Text style={[styles.messageText, { color: textColor }]}>
                Your rescuer profile <Text style={[styles.highlightText, { color: successColor }]}>{email}</Text> has been successfully verified. You are now ready to join active operations.
              </Text>
            </View>

            <Animated.View style={[styles.btnWrapper, { transform: [{ translateX: actionBtnAnim }, { translateY: actionBtnAnim }] }]}>
              <Pressable
                onPressIn={() => createPressAnimation(THEME.shadow.offset / 2).start()}
                onPressOut={() => createPressAnimation(0).start()}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                  router.replace('/login');
                }}
                style={styles.pressableContainer}
              >
                <BentoCard 
                  bg={successColor} 
                  shadowBg={borderColor} 
                  radius={THEME.border.smallRadius} 
                  style={{ width: '100%', borderColor: borderColor, borderWidth: THEME.border.width }}
                >
                  <View style={styles.actionBtnContent}>
                    <Text style={[styles.actionBtnText, { color: cardBg }]}>LAUNCH APPLICATION</Text>
                    <Ionicons name="log-in" size={18} color={cardBg} />
                  </View>
                </BentoCard>
              </Pressable>
            </Animated.View>
          </View>
        ) : (
          /* ================= STATE: AWAITING VERIFICATION ================= */
          <View style={styles.fadeContainer}>
            <View style={styles.brandSection}>
              <View style={styles.logoFrame}>
                <BentoCard bg={subtleBgPrimary} shadowBg={borderColor} radius={24} style={[styles.logoBox, { borderColor: borderColor, borderWidth: THEME.border.width }]}>
                  <Ionicons name="mail-unread" size={50} color={primaryColor} />
                </BentoCard>
              </View>
              <View style={[styles.sysTag, { backgroundColor: cardBg, borderColor: borderColor, borderWidth: 1.5 }]}>
                <Text style={[styles.sysTagText, { color: textColor }]}>PENDING VERIFICATION</Text>
              </View>
            </View>

            <View style={styles.titleSection}>
              <Text style={[styles.headerTitle, { color: textColor }]}>Verify Your Email</Text>
              <Text style={[styles.messageText, { color: textColor }]}>
                We sent a secure verification link to <Text style={[styles.highlightText, { color: textColor }]}>{email || 'your email address'}</Text>. Please tap the link inside to activate your portal.
              </Text>
            </View>

            <Animated.View style={[styles.btnWrapper, { transform: [{ translateX: actionBtnAnim }, { translateY: actionBtnAnim }] }]}>
              <Pressable
                onPressIn={() => countdown === 0 && createPressAnimation(THEME.shadow.offset / 2).start()}
                onPressOut={() => countdown === 0 && createPressAnimation(0).start()}
                onPress={handleResendEmail}
                disabled={countdown > 0 || isResending}
                style={styles.pressableContainer}
              >
                <BentoCard 
                  bg={countdown > 0 ? backgroundBg : infoColor} 
                  shadowBg={borderColor} 
                  radius={THEME.border.smallRadius} 
                  style={StyleSheet.flatten([
                    { width: '100%', borderColor: borderColor, borderWidth: THEME.border.width },
                    countdown > 0 && { opacity: 0.6 }
                  ])}
                >
                  <View style={styles.actionBtnContent}>
                    <Text style={[styles.actionBtnText, { color: countdown > 0 ? textColor : PALETTE.white }]}>
                      {isResending 
                        ? 'SENDING...' 
                        : countdown > 0 
                          ? `RESEND EMAIL (${countdown}s)` 
                          : 'RESEND LINK'}
                    </Text>
                    {countdown === 0 && !isResending && (
                      <Ionicons name="refresh" size={16} color={PALETTE.white} />
                    )}
                  </View>
                </BentoCard>
              </Pressable>
            </Animated.View>

            {/* ================= AUXILIARY EXIT ROUTE ================= */}
            <View style={styles.footerSection}>
              <Text style={[styles.footerText, { color: textColor }]}>ALREADY VERIFIED?</Text>
              <Pressable 
                style={({ pressed }) => [styles.toggleBtn, pressed && styles.linkPressed]} 
                onPress={() => router.replace('/login')}
              >
                <Text style={[styles.toggleBtnText, { color: textColor }]}>Return to Sign In</Text>
                <View style={[styles.squiggle, { backgroundColor: primaryColor }]} />
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container:        { flex: 1 },
  scrollContent:    { flexGrow: 1, paddingHorizontal: THEME.spacing.xl, paddingTop: 60, paddingBottom: 40, justifyContent: 'center' },
  fadeContainer:    { width: '100%' },
  
  // --- BRANDING SECTION ---
  brandSection:     { alignItems: 'center', marginBottom: 36, position: 'relative' },
  logoFrame:        { width: 96, height: 96, overflow: 'visible' },
  logoBox:          { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag:           { position: 'absolute', bottom: -12, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 6 },
  sysTagText:       { fontFamily: THEME.font.monoBold, fontSize: 8, letterSpacing: 0.5 },
  
  // --- TITLES & HEADERS ---
  titleSection:     { marginBottom: THEME.spacing.xl, alignItems: 'center' },
  headerTitle:      { fontFamily: THEME.font.bold, fontSize: 34, letterSpacing: -0.8, marginBottom: 12, textAlign: 'center', lineHeight: 38 },
  messageText:      { fontFamily: THEME.font.regular, fontSize: 14, textAlign: 'center', lineHeight: 22, opacity: 0.6 },
  highlightText:    { fontFamily: THEME.font.bold },
  
  // --- BUTTON GRID COMPOSITION ---
  btnWrapper:       { width: '100%', marginBottom: THEME.spacing.md },
  pressableContainer: { width: '100%', overflow: 'visible' },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: THEME.spacing.md },
  actionBtnText:    { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: 0.5, marginRight: 8 },
  
  // --- AUXILIARY LINK DIRECTORY ---
  footerSection:    { alignItems: 'center', marginTop: THEME.spacing.lg, paddingTop: 20 },
  footerText:       { fontFamily: THEME.font.bold, fontSize: 11, opacity: 0.4, letterSpacing: 0.5, marginBottom: 4 },
  toggleBtn:        { position: 'relative', paddingVertical: 4, paddingHorizontal: 6 },
  toggleBtnText:    { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.1 },
  squiggle:         { position: 'absolute', bottom: 2, left: 0, right: 0, height: 3, borderRadius: 2, opacity: 0.8 },
  linkPressed:      { opacity: 0.65 }
});
