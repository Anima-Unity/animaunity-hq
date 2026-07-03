// apps/mobile/src/app/profile/security/mfa-disable.tsx atau lokasi file MfaDisableScreen Anda
import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Platform, 
  ScrollView, 
  Animated, 
  Pressable, 
  Keyboard, 
  TextInput, 
  ActivityIndicator 
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useNavigation } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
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

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent'); // Soft Red Pastel

  // Premium Micro-interaction Animation Scale Physics (Anti-Crash)
  const btnScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    navigation.setOptions({
      title: 'Disable 2FA',
      headerTitleStyle: { fontFamily: THEME.font.bold, fontSize: 16, color: textColor },
      headerShadowVisible: false,
      headerStyle: { backgroundColor: appBackground },
      headerTintColor: textColor,
    });
  }, [navigation, appBackground, textColor]);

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
    return Animated.spring(btnScale, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  const handleDisableMfa = async () => {
    if (!code.trim() || code.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Invalid Token',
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
        title: '2FA Disabled',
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
        title: 'Deactivation Failed',
        message: errMsg,
        type: 'error'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['left', 'right']}>
      
      <ScrollView 
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={true}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + keyboardHeight + 40 }
        ]}
      >
        
        {/* Sub-Header Section */}
        <View style={styles.headerSection}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Two-Factor Authentication</Text>
        </View>

        {/* ================= SECURITY DISCLOSURE CARD ================= */}
        <View style={styles.sectionWrap}>
          <BentoCard 
            bg={subtleBgAccent} 
            borderColor={accentColor + '20'} 
            radius={THEME.border.radius} 
            noShadow={false}
            style={styles.disclosureCard}
          >
            <Ionicons name="warning-outline" size={28} color={accentColor} style={styles.warnIcon} />
            <Text style={[styles.warnTitle, { color: textColor }]}>Security Disclosure</Text>
            <Text style={[styles.warnText, { color: textSecondaryColor }]}>
              Removing Two-Factor Authentication means taking away Anima's vital shield protecting your node. 
              Your profile data, rescue logs, and credentials will become significantly more vulnerable to outside threats.
            </Text>
          </BentoCard>
        </View>

        {/* ================= SECURITY TOKEN INPUT FORM ================= */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: textColor }]}>Verification Code</Text>
          <View style={[styles.cleanInputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
            <Ionicons name="key-outline" size={16} color={primaryTint} style={{ marginRight: 8 }} />
            <TextInput
              style={[styles.cleanInput, { color: textColor }]}
              placeholder="000 000"
              placeholderTextColor={textSecondaryColor}
              keyboardType="number-pad"
              maxLength={6}
              value={code}
              onChangeText={(text: string) => setCode(text.replace(/[^0-9]/g, ''))}
              editable={!isLoading}
            />
          </View>
          <Text style={[styles.inputHint, { color: textSecondaryColor }]}>
            Open your generator app (like Google Authenticator or Aegis) so Anima can check your active security token.
          </Text>
        </View>

        {/* ================= PRIMARY EXECUTE ACTIONS WITH SPRING SCALE ================= */}
        <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ scale: btnScale }] }]}>
          <Pressable
            onPressIn={() => createPressAnimation(0.95).start()}
            onPressOut={() => createPressAnimation(1).start()}
            onPress={handleDisableMfa}
            disabled={isLoading}
            style={styles.pressableContainer}
          >
            <View style={[styles.actionBtn, { backgroundColor: accentColor }]}>
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <View style={styles.actionBtnContent}>
                  <Text style={styles.actionBtnText}>Confirm and Remove 2FA</Text>
                  <Ionicons name="shield-off-outline" size={16} color="#FFFFFF" />
                </View>
              )}
            </View>
          </Pressable>
        </Animated.View>

        {/* ================= AUXILIARY ABORT LINK ================= */}
        <Pressable 
          style={({ pressed }) => [styles.abortBtn, pressed && styles.linkPressed]} 
          onPress={() => router.back()}
        >
          <Text style={[styles.abortBtnText, { color: textColor }]}>
            Keep 2FA Enabled
          </Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  scrollContent: { 
    paddingHorizontal: 24, 
    paddingTop: 16 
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
  sectionWrap: { 
    marginBottom: 18, 
    width: '100%' 
  },
  disclosureCard: {
    padding: 16, 
    alignItems: 'center', 
    borderWidth: 1,
  },
  warnIcon: { 
    marginBottom: 6 
  },
  warnTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 15, 
    marginBottom: 6, 
    letterSpacing: -0.2 
  },
  warnText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    textAlign: 'center', 
    lineHeight: 17, 
  },
  sectionLabel: { 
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
  inputHint: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    opacity: 0.7, 
    marginTop: 6, 
    paddingHorizontal: 2, 
    lineHeight: 16 
  },
  btnWrapper: { 
    width: '100%', 
    marginTop: 10 
  },
  pressableContainer: { 
    width: '100%' 
  },
  actionBtn: {
    height: 48,
    borderRadius: THEME.border.radius - 8,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  actionBtnContent: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    marginRight: 6, 
    color: '#FFFFFF' 
  },
  abortBtn: { 
    alignItems: 'center', 
    paddingVertical: 12, 
    alignSelf: 'center', 
    marginTop: 14 
  },
  abortBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    textDecorationLine: 'underline', 
  },
  linkPressed: { 
    opacity: 0.6 
  }
});
