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

  // Judul halaman langsung disatukan ke bar atas bawaan aplikasi
  useEffect(() => {
    navigation.setOptions({
      title: 'DISABLE_MFA',
      headerTitleStyle: { fontFamily: THEME.font.monoBold, fontSize: 14 },
      headerShadowVisible: false,
      headerStyle: { backgroundColor: backgroundBg },
    });
  }, [navigation, backgroundBg]);

  // Mengatur jarak otomatis saat papan ketik muncul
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
        message: 'Please enter the 6-digit verification token from your authenticator app.',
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
        message: response.data?.message || 'Multi-Factor Authentication has been successfully removed.',
        type: 'success'
      });

      setTimeout(() => {
        router.replace('/profile');
      }, 1000);

    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errMsg = error.response?.data?.message || error.message || "Failed to terminate authentication lock. Token may be invalid or expired.";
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
            // Jarak bawah dinamis agar konten tidak tertutup papan ketik
            paddingBottom: insets.bottom + keyboardHeight + 40 
          }
        ]}
      >
        
        {/* Label Identitas Halaman */}
        <View style={styles.headerSection}>
          <Text style={styles.sysTag}>SECURITY_NODE // TERMINATION_PROTOCOL</Text>
        </View>

        {/* Kotak Peringatan Keamanan */}
        <View style={styles.sectionWrap}>
          <BentoCard 
            bg={subtleAlertBg} 
            shadowBg={borderColor} 
            radius={THEME.border.radius} 
            style={{ padding: 16, alignItems: 'center', borderColor: alertCoral, borderWidth: 1.5 }}
          >
            <Ionicons name="warning" size={32} color={alertCoral} style={styles.warnIcon} />
            <Text style={[styles.warnTitle, { color: textColor }]}>Security Disclosure</Text>
            <Text style={[styles.warnText, { color: textColor }]}>
              Disabling Multi-Factor Authentication (MFA) removes a vital cryptographic layer from your node. 
              Your profile, logs, and authorized data operations will become highly vulnerable to unauthorized breach.
            </Text>
          </BentoCard>
        </View>

        {/* Kolom Isi Kode */}
        <View style={styles.formSection}>
          <BrutalistInput
            label="AUTHENTICATOR TOKEN (OTP)"
            iconName="key"
            placeholder="000 000"
            isPassword={false}
            keyboardType="number-pad"
            value={code}
            onChangeText={(text: string) => setCode(text.replace(/[^0-9]/g, ''))}
            editable={!isLoading}
            maxLength={6}
          />
          <Text style={[styles.inputHint, { color: textColor }]}>
            Initialize your generator app (Google Authenticator / Aegis) to fetch the active security signature.
          </Text>
        </View>

        {/* Tombol Konfirmasi Utama */}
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
                  {isLoading ? 'TERMINATING_AUTH...' : 'CONFIRM_&_REMOVE_2FA'}
                </Text>
                {!isLoading && <Ionicons name="shield-off" size={16} color={PALETTE.white} />}
              </View>
            </BentoCard>
          </Pressable>
        </Animated.View>

        {/* Tombol Batalkan */}
        <Pressable 
          style={({ pressed }) => [styles.abortBtn, pressed && styles.linkPressed]} 
          onPress={() => router.back()}
        >
          <Text style={[styles.abortBtnText, { color: textColor }]}>
            ABORT_PROTOCOL_&_RETURN
          </Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

// Pengaturan jarak komponen agar seimbang dan pas di layar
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
