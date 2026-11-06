// apps/mobile/src/app/profile/security/mfa-setup.tsx
import React, { useEffect, useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Platform, 
  Keyboard, 
  ActivityIndicator,
  Pressable,
  TextInput,
  Animated
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
import QRCode from 'react-native-qrcode-svg';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard';
import { useThemeColor } from '@/hooks/useThemeColor';

import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';
import { useAlertStore } from '@/store/useAlertStore';

export default function MfaSetupScreen() {
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  // ===== MASTER ADAPTIVE DESIGN TOKENS (SaaS 2026) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');
  const accentColor         = useThemeColor({}, 'accent');

  // Background Subtle Pastel Containers
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');

  const setupMfa          = useSecurityStore((state) => state.setupMfa);
  const verifyMfa         = useSecurityStore((state) => state.verifyMfa);
  const isSecurityLoading = useSecurityStore((state) => state.isLoading);
  const checkAuth         = useAuthStore((state) => state.checkAuth);
  const isAuthLoading     = useAuthStore((state) => state.isLoading);
  const showAlert         = useAlertStore((state) => state.showAlert);

  const isLoadingStore = isSecurityLoading || isAuthLoading;

  const [qrUrl, setQrUrl] = useState('');
  const [secretCode, setSecretCode] = useState('');
  const [otpToken, setOtpToken] = useState('');
  const [isInitializing, setIsInitializing] = useState(true);

  // Micro-interaction Animation Scale Physics
  const backScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  // Dynamic Keyboard Insets Listener
  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(showEvent, (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const initializeProtocol = async () => {
      if (useSecurityStore.getState().mfaEnabled) {
        setIsInitializing(false);
        showAlert({
          title: 'Security Notice',
          message: 'Multi-factor authentication is already active on your account.',
          type: 'WARNING',
          onCloseAction: () => router.back()
        });
        return;
      }
      try {
        const data = await setupMfa();
        if (isMounted) {
          setQrUrl(data.qr_code_url);
          setSecretCode(data.secret);
        }
      } catch (error: any) {
        if (isMounted) {
          showAlert({
            title: 'Connection Error',
            message: error.message || 'Failed to initialize the security setup. Please try again.',
            type: 'ERROR'
          });
        }
      } finally {
        if (isMounted) setIsInitializing(false);
      }
    };

    initializeProtocol();
    return () => { isMounted = false; };
  }, []);

  const handleCopySecret = async () => {
    if (!secretCode) return;
    try {
      await Clipboard.setStringAsync(secretCode);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showAlert({
        title: 'Key Copied',
        message: 'Your manual security key has been copied to your clipboard.',
        type: 'SUCCESS'
      });
    } catch (err) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const handleVerifyMfa = async () => {
    if (!otpToken.trim() || otpToken.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Invalid Input',
        message: 'Please enter your complete 6-digit verification token.',
        type: 'WARNING'
      });
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Keyboard.dismiss();

    try {
      await verifyMfa(otpToken);
      await checkAuth();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      showAlert({
        title: 'Security Enabled',
        message: 'Your account is now secured with multi-factor authentication. Redirecting...',
        type: 'SUCCESS'
      });

      setTimeout(() => {
        router.replace('/(tabs)' as Href);
      }, 800);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showAlert({
        title: 'Verification Failed',
        message: error.message || 'The verification code you entered is invalid or expired.',
        type: 'ERROR'
      });
    }
  };

  if (isInitializing) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: appBackground }]}>
        <ActivityIndicator size="small" color={primaryTint} />
        <Text style={[styles.loadingText, { color: textSecondaryColor }]}>Setting up security...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      {/* ── 1. HEADER SECTION ── */}
      <View style={[styles.header, { borderBottomColor: borderDefault || '#E2E8F0' }]}>
        <Animated.View style={{ transform: [{ scale: backScale }] }}>
          <Pressable
            onPressIn={() => createPressAnimation(backScale, 0.92).start()}
            onPressOut={() => createPressAnimation(backScale, 1).start()}
            onPress={() => router.back()}
            style={styles.backBtn}
            hitSlop={12}
          >
            <Ionicons name="arrow-back" size={22} color={textColor} />
          </Pressable>
        </Animated.View>

        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Two-Factor Auth</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>MFA Setup</Text>
        </View>
      </View>

      {/* ── 2. SCROLLABLE CONTROL BLOCK ── */}
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={true}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + keyboardHeight + 32 }
        ]}
      >
        {/* QR Matrix Placement */}
        <View style={styles.qrContainer}>
          <BentoCard
            bg={cardBg}
            borderColor={primaryTint + '1A'}
            radius={20}
            noShadow={false}
            style={styles.qrCard}
          >
            {qrUrl ? (
              <QRCode value={qrUrl} size={150} color={textColor} backgroundColor={cardBg} />
            ) : (
              <Text style={[styles.errorPayloadText, { color: accentColor }]}>Unable to load QR code</Text>
            )}
          </BentoCard>
          <Text style={[styles.instructionText, { color: textSecondaryColor }]}>
            Scan the QR code above using your preferred authenticator app (such as Google Authenticator, Aegis, or 1Password).
          </Text>
        </View>

        {/* Fallback Manual Entry Input */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: textColor }]}>Trouble scanning? Enter key manually</Text>
          
          <BentoCard 
            bg={cardBg} 
            borderColor={primaryTint + '1A'} 
            radius={16} 
            noShadow={true}
            style={styles.secretCardWrapper}
          >
            <Pressable 
              onPress={handleCopySecret}
              hitSlop={6}
              style={({ pressed }) => [
                styles.secretBox,
                pressed && { backgroundColor: borderDefault + '15' }
              ]}
            >
              <Text style={[styles.secretText, { color: textColor }]} numberOfLines={1}>
                {secretCode}
              </Text>
              <View style={[styles.copyIconBox, { backgroundColor: subtleBgPrimary }]}>
                <Ionicons name="copy-outline" size={15} color={primaryTint} />
              </View>
            </Pressable>
          </BentoCard>
        </View>

        {/* Verification Token Form input */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: textColor }]}>Verification Code</Text>
          <View style={[styles.cleanInputWrapper, { borderColor: borderDefault || '#E2E8F0', backgroundColor: cardBg }]}>
            <Ionicons name="shield-checkmark-outline" size={16} color={primaryTint} style={{ marginRight: 8 }} />
            <TextInput
              style={[styles.cleanInput, { color: textColor }]}
              placeholder="000 000"
              placeholderTextColor={textSecondaryColor}
              keyboardType="number-pad"
              maxLength={6}
              value={otpToken}
              onChangeText={(text: string) => setOtpToken(text.replace(/[^0-9]/g, ''))}
              editable={!isLoadingStore}
            />
          </View>
        </View>

        {/* Main Action Call Button */}
        <View style={styles.actionWrap}>
          <Pressable
            disabled={isLoadingStore}
            onPress={handleVerifyMfa}
            style={({ pressed }) => [
              styles.actionBtn,
              { backgroundColor: primaryTint },
              (pressed || isLoadingStore) && { opacity: 0.9 }
            ]}
          >
            {isLoadingStore ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <Text style={styles.actionBtnText}>Verify and Enable</Text>
                <Ionicons name="lock-closed-outline" size={16} color="#FFFFFF" />
              </>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - SaaS 2026 DESIGN SYSTEM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  center: { 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 12 
  },
  loadingText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    letterSpacing: -0.1 
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 6,
  },
  headerTitleWrap: {
    flex: 1,
  },
  sysTag: { 
    fontFamily: THEME.font.bold, 
    fontSize: 10.5, 
    letterSpacing: -0.1,
    marginBottom: 2,
    textTransform: 'uppercase' 
  },
  headerTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 20,
    letterSpacing: -0.4,
  },
  scrollContent: { 
    paddingHorizontal: 20, 
    paddingTop: 16,
  },
  qrContainer: { 
    alignItems: 'center', 
    marginBottom: 20 
  },
  qrCard: { 
    padding: 20, 
    justifyContent: 'center', 
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  errorPayloadText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    letterSpacing: -0.1 
  },
  instructionText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    textAlign: 'center', 
    marginTop: 12, 
    lineHeight: 17, 
    paddingHorizontal: 12, 
    opacity: 0.8 
  },
  sectionWrap: { 
    marginBottom: 18 
  },
  sectionLabel: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13.5, 
    marginBottom: 8, 
    letterSpacing: -0.1 
  },
  secretCardWrapper: {
    padding: 0,
    overflow: 'hidden',
  },
  secretBox: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 14, 
    paddingVertical: 12, 
    width: '100%',
  },
  secretText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    flex: 1, 
    marginRight: 12, 
  },
  copyIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cleanInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 48,
  },
  cleanInput: {
    flex: 1,
    fontFamily: THEME.font.bold,
    fontSize: 14,
    padding: 0,
    margin: 0,
  },
  actionWrap: { 
    marginTop: 10 
  },
  actionBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    height: 48, 
    borderRadius: 14,
    gap: 6,
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    color: '#FFFFFF', 
  },
});
