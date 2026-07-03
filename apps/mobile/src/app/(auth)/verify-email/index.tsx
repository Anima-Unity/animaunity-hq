// apps/mobile/src/app/profile/security/verify-email.tsx atau lokasi file VerifyEmailScreen Anda
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Animated, Platform, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuthStore } from '@/store/useAuthStore';
import { useAlertStore } from '@/store/useAlertStore'; // Terintegrasi dengan Sistem Alert Global
import { api } from '@/services/api/client';

export default function VerifyEmailScreen() {
  const { email } = useLocalSearchParams(); 
  
  const [countdown, setCountdown] = useState(60);
  const [isResending, setIsResending] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  
  const resendEmailVerification = useAuthStore((state) => state.resendEmailVerification);
  const showAlert = useAlertStore((state) => state.showAlert);

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const successColor        = useThemeColor({}, 'success');      // Calm Green

  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');

  // Premium Micro-interaction Animation Scale Physics (Anti-Crash)
  const actionBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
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
        // Silent polling catch
      }
    }, 4000);

    return () => clearInterval(pollingInterval);
  }, [email, isVerified]);

  const handleResendEmail = async () => {
    if (countdown > 0 || isResending || !email) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsResending(true);

    try {
      await resendEmailVerification(email as string);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showAlert({
        title: 'Email Dispatched',
        message: 'A new secure verification link has been successfully sent to your mailbox.',
        type: 'success'
      });
      setCountdown(60);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showAlert({
        title: 'Delivery Failed',
        message: error?.message || 'Failed to resend the verification email. Please check your network connection.',
        type: 'error'
      });
    } finally {
      setIsResending(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {isVerified ? (
          /* ================= STATE: SUCCESS VERIFIED (CLEAN PRE-BUILT UI) ================= */
          <View style={styles.fadeContainer}>
            <View style={styles.brandSection}>
              <BentoCard bg={subtleBgSuccess} borderColor={successColor + '15'} radius={24} noShadow={false} style={styles.logoBox}>
                <Ionicons name="shield-checkmark-outline" size={48} color={successColor} />
              </BentoCard>
              
              <View style={[styles.sysTag, { backgroundColor: borderDefault + '15' }]}>
                <Text style={[styles.sysTagText, { color: successColor }]}>Account Verified</Text>
              </View>
            </View>

            <View style={styles.titleSection}>
              <Text style={[styles.headerTitle, { color: textColor }]}>Verification Complete</Text>
              <Text style={[styles.messageText, { color: textSecondaryColor }]}>
                Your profile <Text style={[styles.highlightText, { color: textColor }]}>{email}</Text> has been successfully verified. Your access link is now fully activated.
              </Text>
            </View>

            <Animated.View style={[styles.btnWrapper, { transform: [{ scale: actionBtnScale }] }]}>
              <Pressable
                onPressIn={() => createPressAnimation(actionBtnScale, 0.96).start()}
                onPressOut={() => createPressAnimation(actionBtnScale, 1).start()}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                  router.replace('/login');
                }}
                style={styles.pressableContainer}
              >
                <View style={[styles.actionBtn, { backgroundColor: primaryTint }]}>
                  <Text style={styles.actionBtnText}>Continue to Login</Text>
                  <Ionicons name="arrow-forward-outline" size={16} color="#FFFFFF" />
                </View>
              </Pressable>
            </Animated.View>
          </View>
        ) : (
          /* ================= STATE: AWAITING VERIFICATION ================= */
          <View style={styles.fadeContainer}>
            <View style={styles.brandSection}>
              <BentoCard bg={subtleBgPrimary} borderColor={primaryTint + '15'} radius={24} noShadow={false} style={styles.logoBox}>
                <Ionicons name="mail-open-outline" size={44} color={primaryTint} />
              </BentoCard>
              
              <View style={[styles.sysTag, { backgroundColor: borderDefault + '15' }]}>
                <Text style={[styles.sysTagText, { color: primaryTint }]}>Awaiting Verification</Text>
              </View>
            </View>

            <View style={styles.titleSection}>
              <Text style={[styles.headerTitle, { color: textColor }]}>Verify Your Email</Text>
              <Text style={[styles.messageText, { color: textSecondaryColor }]}>
                We have sent a secure verification link to <Text style={[styles.highlightText, { color: textColor }]}>{email || 'your email address'}</Text>. Please open the link inside to confirm your identity.
              </Text>
            </View>

            <Animated.View style={[styles.btnWrapper, { transform: [{ scale: actionBtnScale }] }]}>
              <Pressable
                onPressIn={() => countdown === 0 && createPressAnimation(actionBtnScale, 0.96).start()}
                onPressOut={() => countdown === 0 && createPressAnimation(actionBtnScale, 1).start()}
                onPress={handleResendEmail}
                disabled={countdown > 0 || isResending}
                style={styles.pressableContainer}
              >
                <View 
                  style={[
                    styles.actionBtn, 
                    { backgroundColor: countdown > 0 ? borderDefault + '20' : primaryTint },
                    countdown > 0 && { opacity: 0.7 }
                  ]}
                >
                  {isResending ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <>
                      <Text style={[styles.actionBtnText, { color: countdown > 0 ? textSecondaryColor : '#FFFFFF' }]}>
                        {countdown > 0 ? `Resend Code (${countdown}s)` : 'Resend Verification Email'}
                      </Text>
                      {countdown === 0 && <Ionicons name="refresh-outline" size={15} color="#FFFFFF" />}
                    </>
                  )}
                </View>
              </Pressable>
            </Animated.View>

            {/* ================= AUXILIARY RETURN DIRECTION ================= */}
            <View style={styles.footerSection}>
              <Text style={[styles.footerText, { color: textSecondaryColor }]}>Need to change accounts?</Text>
              <Pressable 
                style={({ pressed }) => [styles.toggleBtn, pressed && styles.linkPressed]} 
                onPress={() => router.replace('/login')}
              >
                <Text style={[styles.toggleBtnText, { color: primaryTint }]}>Back to Login</Text>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>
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
  scrollContent: { 
    flexGrow: 1, 
    paddingHorizontal: 24, // Konsistensi mutlak spasial 24px grid horizontal utuh ekosistem
    paddingTop: 40, 
    paddingBottom: 32, 
    justifyContent: 'center' 
  },
  fadeContainer: { 
    width: '100%' 
  },
  
  // Branding Presentation Layout
  brandSection: { 
    alignItems: 'center', 
    marginBottom: 24, 
    gap: 12 
  },
  logoBox: { 
    width: 84, 
    height: 84, 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 1,
  },
  sysTag: { 
    paddingHorizontal: 12, 
    paddingVertical: 3, 
    borderRadius: 99, // Sudut bulat kapsul premium penuh
  },
  sysTagText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    letterSpacing: -0.1 
  },
  
  // Titles & Headings Block
  titleSection: { 
    marginBottom: 24, 
    alignItems: 'center' 
  },
  headerTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 26, 
    letterSpacing: -0.5, 
    marginBottom: 8, 
    textAlign: 'center' 
  },
  messageText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 13, 
    textAlign: 'center', 
    lineHeight: 19, 
  },
  highlightText: { 
    fontFamily: THEME.font.bold 
  },
  
  // Master Interactive Button Components
  btnWrapper: { 
    width: '100%', 
    marginBottom: 12 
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
  },
  
  // Auxiliary Direction Elements
  footerSection: { 
    alignItems: 'center', 
    marginTop: 16, 
    gap: 4 
  },
  footerText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 13, 
  },
  toggleBtn: { 
    paddingVertical: 4, 
    paddingHorizontal: 6 
  },
  toggleBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    textDecorationLine: 'underline',
  },
  linkPressed: { 
    opacity: 0.6 
  }
});
