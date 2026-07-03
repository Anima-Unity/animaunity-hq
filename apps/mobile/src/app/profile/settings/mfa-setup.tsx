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
  TextInput
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, Href, useNavigation } from 'expo-router';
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
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const successColor        = useThemeColor({}, 'success');      // Calm Green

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

  // Sync Title and Theme to Native Navigation Header safely
  useEffect(() => {
    navigation.setOptions({
      title: 'Two-Factor Auth',
      headerTitleStyle: { fontFamily: THEME.font.bold, fontSize: 16, color: textColor },
      headerShadowVisible: false,
      headerStyle: { backgroundColor: appBackground },
      headerTintColor: textColor,
    });
  }, [navigation, appBackground, textColor]);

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
          type: 'warning',
          onClose: () => router.back()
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
            type: 'error'
          });
        }
      } finally {
        if (isMounted) setIsInitializing(false);
      }
    };

    initializeProtocol();
    return () => { isMounted = false; };
  }, []);

  // Kunci Perbaikan: Handler clipboard dipastikan menerima input string yang valid
  const handleCopySecret = async () => {
    if (!secretCode) return;
    try {
      await Clipboard.setStringAsync(secretCode);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showAlert({
        title: 'Key Copied',
        message: 'Your manual security key has been copied to your clipboard.',
        type: 'success'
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
        type: 'warning'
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
        type: 'success'
      });

      setTimeout(() => {
        router.replace('/(tabs)' as Href);
      }, 800);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showAlert({
        title: 'Verification Failed',
        message: error.message || 'The verification code you entered is invalid or expired.',
        type: 'error'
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
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['left', 'right']}>
      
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
        {/* Sub-Header Section */}
        <View style={styles.headerSection}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Two-Factor Authentication</Text>
        </View>

        {/* QR Matrix Placement */}
        <View style={styles.qrContainer}>
          <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false} style={styles.qrCard}>
            {qrUrl ? (
              <QRCode value={qrUrl} size={140} color={textColor} backgroundColor={cardBg} />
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
          
          {/* ✅ PERBAIKAN TOTAL: BentoCard murni dekoratif, Pressable membungkus penuh area klik internal */}
          <BentoCard 
            bg={cardBg} 
            borderColor={borderDefault} 
            radius={THEME.border.smallRadius} 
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
              <Ionicons name="copy-outline" size={16} color={primaryTint} />
            </Pressable>
          </BentoCard>
        </View>

        {/* Verification Token Form input */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: textColor }]}>Verification Code</Text>
          <View style={[styles.cleanInputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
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
// STYLES - PREMIUM SOFT CLEAN MINIMALISM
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
  scrollContent: { 
    paddingHorizontal: 24, 
    paddingTop: 16,
  },
  headerSection: { 
    marginBottom: 12 
  },
  sysTag: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12, 
    letterSpacing: -0.2,
    textTransform: 'uppercase' 
  },
  qrContainer: { 
    alignItems: 'center', 
    marginBottom: 20 
  },
  qrCard: { 
    padding: 20, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 1, 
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
    fontSize: 14, 
    marginBottom: 8, 
    letterSpacing: -0.1 
  },
  
  // Arsitektur Perbaikan Deteksi Klik Manual Key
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
  actionWrap: { 
    marginTop: 10 
  },
  actionBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    height: 48, 
    borderRadius: THEME.border.radius - 8,
    gap: 6,
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    color: '#FFFFFF', 
  },
});
