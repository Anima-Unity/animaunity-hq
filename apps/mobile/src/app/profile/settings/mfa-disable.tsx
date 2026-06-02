import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Animated, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuthStore } from '@/store/useAuthStore';
import { api } from '@/services/api/client';

export default function MfaDisableScreen() {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({ title: '', message: '', type: 'error' as 'error' | 'warning' | 'success' | 'info' });

  const checkAuth = useAuthStore((state) => state.checkAuth);

  // Master Dynamic Light-Optimized Design Tokens (No Dark Boxes)
  const textColor = useThemeColor({}, 'text');               // Mengikuti warna teks utama (e.g., Abu gelap/Hitam lembut)
  const cardBg = useThemeColor({}, 'card');                 // Latar kartu bersih (e.g., Putih murni)
  const borderColor = useThemeColor({}, 'border');           // Garis pembatas (e.g., Abu-abu netral)
  const backgroundBg = useThemeColor({}, 'background');     // Latar kanvas utama (e.g., Off-white terang)
  
  // State warna fungsional lembut (Bukan warna neon/gelap pekat)
  const alertCoral = '#ff6b6b'; 
  const subtleAlertBg = '#fff5f5'; // Latar belakang peringatan merah muda yang sangat lembut dan terang

  // Mechanical Pop Micro-interaction Physics
  const disableBtnAnim = useRef(new Animated.Value(0)).current;

  const createPressAnimation = (toValue: number) => {
    return Animated.spring(disableBtnAnim, {
      toValue,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    });
  };

  const showModal = (title: string, message: string, type: 'error' | 'warning' | 'success' | 'info' = 'error') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  const handleDisableMfa = async () => {
    if (!code.trim() || code.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('Input Invalid', 'Please enter the 6-digit verification code from your authenticator app.', 'warning');
      return;
    }

    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const response = await api.post('/auth/mfa/disable', { code });
      
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      await checkAuth();

      showModal('MFA Deactivated', response.data?.message || 'Two-Factor Authentication has been successfully removed.', 'success');

      setTimeout(() => {
        setModalVisible(false);
        router.replace('/profile');
      }, 2000);

    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errMsg = error.response?.data?.message || error.message || "Failed to disable authentication lock. The code may be invalid or expired.";
      showModal('Deactivation Failed', errMsg, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: backgroundBg }]} edges={['top', 'left', 'right']}>
      <BrutalistModal
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={() => setModalVisible(false)}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flexContainer}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* ================= HEADER NAVIGATION ================= */}
          <View style={styles.headerNav}>
            <BentoCard 
              bg={cardBg} 
              shadowBg={borderColor} 
              radius={10} 
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.back();
              }} 
              style={[styles.backBtn, { borderColor: borderColor, borderWidth: THEME.border.width }]}
            >
              <Ionicons name="arrow-back" size={18} color={textColor} />
            </BentoCard>
            <View style={styles.navTextContainer}>
              <Text style={[styles.navTitle, { color: textColor }]}>Disable Verification</Text>
              <Text style={[styles.navSub, { color: textColor }]}>Security Settings</Text>
            </View>
          </View>

          {/* ================= LIGHT COMPLIANT WARNING CARD ================= */}
          <View style={styles.sectionWrap}>
            <BentoCard 
              bg={subtleAlertBg} 
              shadowBg={borderColor} 
              radius={THEME.border.radius} 
              style={{ padding: THEME.spacing.lg, alignItems: 'center', borderColor: alertCoral, borderWidth: 1.5 }}
            >
              <Ionicons name="warning" size={36} color={alertCoral} style={styles.warnIcon} />
              <Text style={[styles.warnTitle, { color: textColor }]}>Security Disclosure</Text>
              <Text style={[styles.warnText, { color: textColor }]}>
                Disabling Two-Factor Authentication (2FA) removes an essential layer of protection from your account. 
                Your profile, logs, and sensitive rescue credentials will become significantly more vulnerable to unauthorized third-party access.
              </Text>
            </BentoCard>
          </View>

          {/* ================= SECURITY TOKEN INPUT FORM ================= */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="AUTHENTICATOR CODE (OTP)"
              iconName="key"
              placeholder="Enter 6-digit security code"
              isPassword={false}
              keyboardType="number-pad"
              value={code}
              onChangeText={setCode}
              editable={!isLoading}
              maxLength={6}
            />
            <Text style={[styles.inputHint, { color: textColor }]}>
              Open your authenticator app (such as Google Authenticator) to view your active code.
            </Text>
          </View>

          {/* ================= PRIMARY EXECUTE ACTIONS (LIGHT DESIGN) ================= */}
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
                radius={THEME.border.smallRadius}
                style={{ width: '100%', borderColor: borderColor, borderWidth: THEME.border.width }}
              >
                <View style={styles.actionBtnContent}>
                  <Text style={styles.actionBtnText}>
                    {isLoading ? 'DEACTIVATING...' : 'CONFIRM & REMOVE 2FA'}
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
              Keep 2FA Enabled & Return
            </Text>
          </Pressable>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES (BRUTALISM LIGHT CONTEXT)
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container:        { flex: 1 },
  flexContainer:    { flex: 1 },
  scrollContent:    { flexGrow: 1, paddingLeft: THEME.spacing.xl, paddingRight: THEME.spacing.xl + THEME.shadow.offset, paddingTop: THEME.spacing.md, paddingBottom: 40 },
  
  // --- HEADER SECTIONS ---
  headerNav:        { flexDirection: 'row', alignItems: 'center', marginBottom: 32, gap: THEME.spacing.md },
  backBtn:          { width: 38, height: 38, justifyContent: 'center', alignItems: 'center' },
  navTextContainer: { flexDirection: 'column' },
  navTitle:         { fontFamily: THEME.font.bold, fontSize: 18, letterSpacing: -0.4 },
  navSub:           { fontFamily: THEME.font.regular, fontSize: 11, opacity: 0.5, marginTop: -2 },
  
  // --- DISCLOSURES ---
  sectionWrap:      { marginBottom: THEME.spacing.xl, width: '100%' },
  warnIcon:         { marginBottom: THEME.spacing.xs },
  warnTitle:        { fontFamily: THEME.font.bold, fontSize: 16, marginBottom: 8, letterSpacing: -0.2 },
  warnText:         { fontFamily: THEME.font.regular, fontSize: 13, textAlign: 'center', lineHeight: 19, opacity: 0.8 },
  
  // --- INPUT STRUCTURE ---
  formSection:      { marginBottom: THEME.spacing.xl, width: '100%' },
  inputHint:        { fontFamily: THEME.font.regular, fontSize: 11, opacity: 0.5, marginTop: 8, paddingHorizontal: 2, lineHeight: 15 },
  
  // --- CORE ACTIONS ---
  btnWrapper:       { width: '100%', marginTop: THEME.spacing.sm },
  pressableContainer: { width: '100%', overflow: 'visible' },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: THEME.spacing.md },
  actionBtnText:    { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: 0.4, marginRight: 8, color: PALETTE.white },
  
  // --- ABORT ACTIONS ---
  abortBtn:         { alignItems: 'center', paddingVertical: THEME.spacing.md, alignSelf: 'center', marginTop: THEME.spacing.md },
  abortBtnText:     { fontFamily: THEME.font.monoBold, fontSize: 11, textDecorationLine: 'underline', opacity: 0.6 },
  linkPressed:      { opacity: 0.65 }
});
