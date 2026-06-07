import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Platform, 
  Keyboard, 
  ActivityIndicator 
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, Href, useNavigation } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
import QRCode from 'react-native-qrcode-svg';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, GlobalAlertModal } from '@/components/ui';

import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';
import { useAlertStore } from '@/store/useAlertStore';

export default function MfaSetupScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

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

  // Sync Title to Native Navigation Header
  useEffect(() => {
    navigation.setOptions({
      title: 'MFA Setup',
      headerTitleStyle: { fontFamily: THEME.font.monoBold, fontSize: 14 },
      headerShadowVisible: false,
      headerStyle: { backgroundColor: PALETTE.paper },
    });
  }, [navigation]);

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
        // ✅ BRAND VOICE: Transparent alert, addressing "Kamu" under strict tone
        showAlert({
          title: 'SECURITY ALERT',
          message: 'Multi-Factor Authentication is already active on your account.',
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
          // ✅ BRAND VOICE: Clear protocol error without system leakage
          showAlert({
            title: 'PROTOCOL ERROR',
            message: error.message || 'Anima failed to initiate the MFA handshake.',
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

  const handleCopySecret = async () => {
    if (!secretCode) return;
    await Clipboard.setStringAsync(secretCode);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    showAlert({
      title: 'MATRIX COPIED',
      message: 'Your manual security key has been copied to your clipboard.',
      type: 'success'
    });
  };

  const handleVerifyMfa = async () => {
    if (!otpToken.trim() || otpToken.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'INPUT ERROR',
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
      
      // ✅ BRAND VOICE: Success communication establishing active security link
      showAlert({
        title: 'PROTOCOL ACTIVATED',
        message: 'Anima has secured your account with Multi-Factor Authentication. Redirecting...',
        type: 'success'
      });

      setTimeout(() => {
        router.replace('/(tabs)' as Href);
      }, 800);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showAlert({
        title: 'VERIFICATION FAILED',
        message: error.message || 'The token you entered is invalid or expired.',
        type: 'error'
      });
    }
  };

  if (isInitializing) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={PALETTE.ink} />
        <Text style={styles.loadingText}>GENERATING_MFA_MATRIX...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <GlobalAlertModal />

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={true}
        contentContainerStyle={[
          styles.scrollContent,
          { 
            flexGrow: 1, 
            paddingBottom: insets.bottom + keyboardHeight + 32 
          }
        ]}
      >
        {/* Sub-Header Log */}
        <View style={styles.headerSection}>
          <Text style={styles.sysTag}>Anima Security</Text>
        </View>

        {/* QR Matrix Placement */}
        {/* ✅ BRAND VOICE: Direct instructions using clear partner app references */}
        <View style={styles.qrContainer}>
          <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.ink} radius={20} style={styles.qrCard}>
            {qrUrl ? (
              <QRCode value={qrUrl} size={140} color={PALETTE.ink} backgroundColor={PALETTE.paper} />
            ) : (
              <Text style={styles.errorPayloadText}>ERROR: FAILED_TO_RENDER_PAYLOAD</Text>
            )}
          </BentoCard>
          <Text style={styles.instructionText}>
            Scan the QR code above using your preferred authenticator app (such as Google Authenticator, Aegis, or 1Password).
          </Text>
        </View>

        {/* Fallback Manual Entry Input */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionLabel}>CANNOT SCAN? ENTER KEY MANUALLY:</Text>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={12} onPress={handleCopySecret} style={styles.secretBox}>
            <Text style={styles.secretText} numberOfLines={1}>{secretCode}</Text>
            <Ionicons name="copy" size={16} color={PALETTE.ink} />
          </BentoCard>
        </View>

        {/* Verification Token Form input */}
        <View style={styles.sectionWrap}>
          <BrutalistInput
            label="ENTER THE 6-DIGIT VERIFICATION TOKEN"
            iconName="shield-half"
            placeholder="000 000"
            keyboardType="number-pad"
            maxLength={6}
            value={otpToken}
            onChangeText={(text: string) => setOtpToken(text.replace(/[^0-9]/g, ''))}
            editable={!isLoadingStore}
          />
        </View>

        {/* Main Action Call */}
        <View style={[styles.actionWrap, { opacity: isLoadingStore ? 0.6 : 1 }]}>
          <BentoCard
            bg={PALETTE.green}
            shadowBg={PALETTE.ink}
            radius={16}
            onPress={handleVerifyMfa}
            style={styles.actionBtn}
          >
            <Text style={styles.actionBtnText}>
              {isLoadingStore ? 'Verifying Token...' : 'Activate'}
            </Text>
            <Ionicons name="lock-closed" size={18} color={PALETTE.ink} />
          </BentoCard>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  center: { justifyContent: 'center', alignItems: 'center', gap: 16 },
  loadingText: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, letterSpacing: 1 },
  
  scrollContent: { paddingHorizontal: 20, paddingTop: 16 },
  
  headerSection: { marginBottom: 16 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.purple, letterSpacing: 1 },
  
  qrContainer: { alignItems: 'center', marginBottom: 20 },
  qrCard: { padding: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: PALETTE.ink },
  
  errorPayloadText: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.coral },
  instructionText: { fontFamily: THEME.font.monoRegular, fontSize: 10, color: PALETTE.gray, textAlign: 'center', marginTop: 10, lineHeight: 14, paddingHorizontal: 16, opacity: 0.8 },
  
  sectionWrap: { marginBottom: 18 },
  sectionLabel: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.ink, marginBottom: 6, letterSpacing: 0.5 },
  secretBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1.5, borderColor: PALETTE.ink },
  secretText: { fontFamily: THEME.font.monoBold, fontSize: 13, color: PALETTE.ink, flex: 1, marginRight: 12, letterSpacing: 0.5 },
  
  actionWrap: { marginTop: 6 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, gap: 10, borderWidth: 2, borderColor: PALETTE.ink },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink, letterSpacing: 0.5 },
});
