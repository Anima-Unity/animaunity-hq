import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Platform, ScrollView, Animated, Pressable, Keyboard } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useNavigation } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuthStore } from '@/store/useAuthStore';
import { useAlertStore } from '@/store/useAlertStore';
import { api } from '@/services/api/client';

export default function MfaDisableScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const showAlert = useAlertStore((state) => state.showAlert);

  const textColor = useThemeColor({}, 'text');               
  const cardBg = useThemeColor({}, 'card');                 
  const borderColor = useThemeColor({}, 'border');           
  const backgroundBg = useThemeColor({}, 'background');     
  
  const alertCoral = '#ff6b6b'; 
  const subtleAlertBg = '#fff5f5'; 

  const disableBtnAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    navigation.setOptions({
      title: 'DISABLE_MFA',
      headerTitleStyle: { fontFamily: THEME.font.monoBold, fontSize: 14 },
      headerShadowVisible: false,
      headerStyle: { backgroundColor: backgroundBg },
    });
  }, [navigation, backgroundBg]);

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

  const createPressAnimation = (toValue: number) => {
    return Animated.spring(disableBtnAnim, {
      toValue,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    });
  };

  const handleDisableMfa = async () => {
    if (!code.trim() || code.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'INPUT INVALID',
        message: 'Please enter your active 6-digit verification token so Anima can verify your identity.',
        type: 'warning'
      });
      return;
    }

    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Keyboard.dismiss();

    try {
      const response = await api.post('/auth/mfa/disable', { code });
      
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      await checkAuth();

      showAlert({
        title: 'PROTOCOL DEACTIVATED',
        message: response.data?.message || 'Anima has successfully removed the verification lock from your account.',
        type: 'success'
      });

      setTimeout(() => {
        router.replace('/profile');
      }, 1000);

    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errMsg = error.response?.data?.message || error.message || "Anima failed to process this request. Your security token might be expired or invalid.";
      showAlert({
        title: 'TERMINATION FAILED',
        message: errMsg,
        type: 'error'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: backgroundBg }]} edges={['left', 'right']}>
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
            paddingBottom: insets.bottom + keyboardHeight + 40 
          }
        ]}
      >
        
        {/* System Tag */}
        <View style={styles.headerSection}>
          <Text style={styles.sysTag}>ANIMA_SECURITY</Text>
        </View>

        {/* ================= SECURITY DISCLOSURE CARD ================= */}
        <View style={styles.sectionWrap}>
          <BentoCard 
            bg={subtleAlertBg} 
            shadowBg={borderColor} 
            radius={THEME.border.radius} 
            style={{ padding: 16, alignItems: 'center', borderColor: alertCoral, borderWidth: 1.5 }}
          >
            <Ionicons name="warning" size={32} color={alertCoral} style={styles.warnIcon} />
            <Text style={[styles.warnTitle, { color: textColor }]}>Security Disclosure</Text>
            {/* ✅ UPDATED: Menyebutkan 'Anima' untuk menjaga kepribadian aktif sesuai Bab 3 & 4 */}
            <Text style={[styles.warnText, { color: textColor }]}>
              Removing Two-Factor Authentication means taking away Anima's vital shield protecting your node. 
              Your profile data, rescue logs, and credentials will become significantly more vulnerable to outside threats.
            </Text>
          </BentoCard>
        </View>

        {/* ================= SECURITY TOKEN INPUT FORM ================= */}
        <View style={styles.formSection}>
          <BrutalistInput
            label="VERIFICATION TOKEN (OTP)"
            iconName="key"
            placeholder="000 000"
            isPassword={false}
            keyboardType="number-pad"
            value={code}
            onChangeText={(text: string) => setCode(text.replace(/[^0-9]/g, ''))}
            editable={!isLoading}
            maxLength={6}
          />
          {/* ✅ UPDATED: Mempertegas kehadiran persona pendamping digital Anima */}
          <Text style={[styles.inputHint, { color: textColor }]}>
            Open your generator app (like Google Authenticator or Aegis) so Anima can check your active security token.
          </Text>
        </View>

        {/* ================= PRIMARY EXECUTE ACTIONS ================= */}
        <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ translateX: disableBtnAnim }, { translateY: disableBtnAnim }] }]}>
          <Pressable
            onPressIn={() => createPressAnimation(THEME.shadow.offset / 2).start()}
            onPressOut={() => createPressAnimation(0).start()}
            onPress={handleDisableMfa}
            disabled={isLoading}
            style={styles.pressableContainer}
          >
            <BentoCard
              bg={alertCoral}
              shadowBg={borderColor}
              radius={16}
              style={{ width: '100%', borderColor: borderColor, borderWidth: 2 }}
            >
              <View style={styles.actionBtnContent}>
                <Text style={styles.actionBtnText}>
                  {isLoading ? 'TERMINATING_AUTH...' : 'Confirm & Remove 2FA'}
                </Text>
                {!isLoading && <Ionicons name="shield-off" size={16} color={PALETTE.white} />}
              </View>
            </BentoCard>
          </Pressable>
        </Animated.View>

        {/* ================= AUXILIARY ABORT LINK ================= */}
        <Pressable 
          style={({ pressed }) => [styles.abortBtn, pressed && styles.linkPressed]} 
          onPress={() => router.back()}
        >
          <Text style={[styles.abortBtnText, { color: textColor }]}>
            KEEP 2FA ENABLED
          </Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1 },
  scrollContent:    { paddingHorizontal: 20, paddingTop: 16 },
  
  headerSection:    { marginBottom: 16 },
  sysTag:           { fontFamily: THEME.font.monoBold, fontSize: 9, color: '#ff6b6b', letterSpacing: 1 },
  
  sectionWrap:      { marginBottom: 20, width: '100%' },
  warnIcon:         { marginBottom: 6 },
  warnTitle:        { fontFamily: THEME.font.bold, fontSize: 15, marginBottom: 6, letterSpacing: -0.2 },
  warnText:         { fontFamily: THEME.font.regular, fontSize: 12, textAlign: 'center', lineHeight: 17, opacity: 0.8 },
  
  formSection:      { marginBottom: 20, width: '100%' },
  inputHint:        { fontFamily: THEME.font.regular, fontSize: 10, opacity: 0.5, marginTop: 6, paddingHorizontal: 2, lineHeight: 14 },
  
  btnWrapper:       { width: '100%', marginTop: 4 },
  pressableContainer: { width: '100%', overflow: 'visible' },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14 },
  actionBtnText:    { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: 0.5, marginRight: 8, color: PALETTE.white },
  
  abortBtn:         { alignItems: 'center', paddingVertical: 12, alignSelf: 'center', marginTop: 12 },
  abortBtnText:     { fontFamily: THEME.font.monoBold, fontSize: 10, textDecorationLine: 'underline', opacity: 0.6 },
  linkPressed:      { opacity: 0.65 }
});
