import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Animated, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

// IMPORT THEME ENGINE & AXIOS API
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { api } from '@/services/api/client';

export default function VerifyEmailTokenScreen() {
  const { token } = useLocalSearchParams();
  
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Verifying your dynamic access token...');

  // Extract dynamic design tokens for complete light/dark responsive UI
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  
  const successColor = useThemeColor({}, 'success');     // Green
  const accentColor = useThemeColor({}, 'accent');       // Coral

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
    if (!token) {
      setStatus('error');
      setMessage('Invalid or expired verification token link.');
      return;
    }

    const verifyToken = async () => {
      try {
        const response = await api.post('/auth/email/verify', { token });

        if (response.status === 200 || response.data) {
          setStatus('success');
          setMessage('Security clearance confirmed. Welcome to Anima Unity.');
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
      } catch (error: any) {
        setStatus('error');
        setMessage(error.response?.data?.message || error.message || 'The token has expired or is no longer valid.');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    };

    verifyToken();
  }, [token]);

  // Map functional layout states
  const targetBrandColor = status === 'success' ? successColor : status === 'error' ? accentColor : textColor;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.centerWrapper}>
        
        {/* ================= MAIN VERIFICATION DIALOG CARD ================= */}
        <BentoCard 
          bg={cardBg} 
          shadowBg={borderColor} 
          radius={THEME.border.radius} 
          style={{ width: '100%', borderColor: borderColor, borderWidth: THEME.border.width, padding: THEME.spacing.xl }}
        >
          {/* Header Internal Title Section */}
          <View style={styles.header}>
            <Ionicons 
              name={status === 'loading' ? 'sync' : status === 'success' ? 'checkmark-circle' : 'alert-circle'} 
              size={26} 
              color={targetBrandColor} 
            />
            <Text style={[styles.headerText, { color: textColor }]}>Token Verification</Text>
          </View>
          
          {/* Central Progress Frame */}
          <View style={styles.content}>
            {status === 'loading' && <ActivityIndicator size="small" color={textColor} />}
            <Text style={[styles.statusText, { color: textColor }]}>{message}</Text>
          </View>

          {/* ================= COMPLIANT ACTIONS ACTION ROUTE ================= */}
          {status !== 'loading' && (
            <Animated.View style={[styles.btnWrapper, { transform: [{ translateX: actionBtnAnim }, { translateY: actionBtnAnim }] }]}>
              <Pressable
                onPressIn={() => createPressAnimation(THEME.shadow.offset / 2).start()}
                onPressOut={() => createPressAnimation(0).start()}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.replace('/login');
                }}
                style={styles.pressableContainer}
              >
                <BentoCard 
                  bg={targetBrandColor} 
                  shadowBg={borderColor} 
                  radius={THEME.border.smallRadius} 
                  style={{ width: '100%', borderColor: borderColor, borderWidth: THEME.border.width }}
                >
                  <View style={styles.actionBtn}>
                    <Text style={[styles.buttonText, { color: status === 'success' ? cardBg : PALETTE.white }]}>
                      {status === 'success' ? 'Proceed to Sign In' : 'Return to Safety'}
                    </Text>
                  </View>
                </BentoCard>
              </Pressable>
            </Animated.View>
          )}
        </BentoCard>

      </View>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  centerWrapper: { flex: 1, justifyContent: 'center', paddingHorizontal: THEME.spacing.xl },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    // Menggunakan pemisah halus beropasitas tipis menggantikan border hitam tebal
    borderColor: 'rgba(156, 163, 175, 0.08)', 
    paddingBottom: THEME.spacing.md, 
    marginBottom: THEME.spacing.xl, 
    gap: 10 
  },
  headerText: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2 },
  content: { minHeight: 100, justifyContent: 'center', alignItems: 'center', gap: THEME.spacing.md, paddingHorizontal: THEME.spacing.sm },
  statusText: { fontFamily: THEME.font.mono, fontSize: 12, textAlign: 'center', lineHeight: 20, opacity: 0.6 },
  
  // --- MASTER ACTION CONTROLS ---
  btnWrapper: { width: '100%', marginTop: THEME.spacing.md },
  pressableContainer: { width: '100%', overflow: 'visible' },
  actionBtn: { paddingVertical: THEME.spacing.md, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: 0.2 }
});
