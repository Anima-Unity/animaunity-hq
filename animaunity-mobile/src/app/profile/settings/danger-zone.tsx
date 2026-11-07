// apps/mobile/src/app/profile/settings/danger-zone.tsx atau lokasi file DangerZoneModalScreen Anda
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Keyboard,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useNavigation, CommonActions } from "expo-router/react-navigation";
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useProfileStore } from '@/store/useProfileStore';
import { useAuthStore } from '@/store/useAuthStore';

export default function DangerZoneModalScreen() {
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const inputRef = useRef<TextInput>(null);

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');

  const deactivateAccount = useProfileStore((state) => state.deactivateAccount);
  const isLoading = useProfileStore((state) => state.isLoading);
  
  const authProvider = useAuthStore((state) => state.authProvider);
  const isOAuthUser = authProvider !== null && authProvider !== 'email';
  const navigation = useNavigation();

  useEffect(() => {
    if (!isOAuthUser) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOAuthUser]);
  
  const handleClose = () => {
    Keyboard.dismiss();
    router.back(); 
  };

  const handleDeactivate = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Keyboard.dismiss();

    if (!isOAuthUser && !passwordConfirm) {
      Alert.alert('Verification Required', 'Please enter your password to authorize account deactivation.');
      return;
    }

    try {
      await deactivateAccount(isOAuthUser ? undefined : passwordConfirm);
      navigation.dispatch(
        CommonActions.reset({ index: 0, routes: [{ name: 'onboarding' }] })
      );
      Alert.alert('Account Deactivated', 'Your profile and dossier records have been successfully hidden.');
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Deactivation Failed', error.message || 'An unexpected error occurred.');
    }
  };

  // Safe formatting fallback text provider natural casing
  const formattedProvider = authProvider 
    ? authProvider.charAt(0).toUpperCase() + authProvider.slice(1) 
    : 'OAuth';

  return (
    <View style={styles.centeredModalRoot}>
      <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        style={styles.kavWrapper}
      >
        <Pressable onPress={Keyboard.dismiss} style={[styles.dangerCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>

          {/* ================= MODAL HEADER ================= */}
          <View style={[styles.modalHeader, { borderBottomColor: borderDefault }]}>
            <View style={styles.modalTitleWrap}>
              <Ionicons name="alert-circle-outline" size={18} color={accentColor} />
              <Text style={[styles.modalTitle, { color: textColor }]}>Deactivate Account</Text>
            </View>
            <Pressable 
              onPress={handleClose} 
              style={({ pressed }) => [styles.closeBtn, { backgroundColor: borderDefault + '20' }, pressed && { opacity: 0.7 }]}
            >
              <Ionicons name="close" size={18} color={textColor} />
            </Pressable>
          </View>

          {/* ================= COMPASSIONATE BANNER ALERT ================= */}
          <View style={[styles.warningBanner, { backgroundColor: subtleBgAccent, borderColor: accentColor + '20' }]}>
            <Ionicons name="warning-outline" size={16} color={accentColor} style={{ marginTop: 1 }} />
            <Text style={[styles.warningText, { color: accentColor }]}>
              Deactivating your account will instantly remove your data and rescue logs from the active public network.
            </Text>
          </View>

          <Text style={[styles.contextText, { color: textSecondaryColor }]}>
            This process is completely reversible. However, for security compliance, restoring your access later will require verification from our administrative team.
          </Text>

          {/* Render input form khusus non-OAuth Email Users */}
          {!isOAuthUser && (
            <View style={styles.fieldGroup}>
              <View style={styles.fieldLabelRow}>
                <Text style={[styles.fieldLabel, { color: textColor }]}>Password Verification</Text>
              </View>
              <View style={[styles.inputWrapper, { borderColor: borderDefault, backgroundColor: appBackground }]}>
                <Ionicons name="lock-closed-outline" size={16} color={textSecondaryColor} style={{ marginRight: 8 }} />
                <TextInput
                  ref={inputRef}
                  style={[styles.modernInput, { color: textColor, flex: 1 }]}
                  secureTextEntry
                  value={passwordConfirm}
                  onChangeText={setPasswordConfirm}
                  placeholderTextColor={textSecondaryColor}
                  placeholder="Enter your current password"
                  returnKeyType="done"
                  onSubmitEditing={handleDeactivate}
                />
              </View>
              <Text style={[styles.helperText, { color: textSecondaryColor }]}>
                Please input your secure credential to authorize this action.
              </Text>
            </View>
          )}

          {/* Render informational banner khusus OAuth Users (Google/Apple) */}
          {isOAuthUser && (
            <View style={[styles.warningBanner, { marginBottom: 20, backgroundColor: borderDefault + '20', borderColor: borderDefault }]}>
              <Ionicons name="logo-google" size={15} color={primaryTint} style={{ marginTop: 2, marginRight: 2 }} />
              <Text style={[styles.warningText, { color: textSecondaryColor }]}>
                Your profile is securely linked via {formattedProvider}. No password verification is needed since your current OAuth active session serves as trusted clearance.
              </Text>
            </View>
          )}

          {/* ================= ACTION CONFIRMATION BUTTON ================= */}
          <Pressable
            style={({ pressed }) => [styles.actionBtn, { backgroundColor: accentColor }, pressed && { opacity: 0.9 }]}
            onPress={handleDeactivate}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <View style={styles.actionBtnInner}>
                <Ionicons name="log-out-outline" size={16} color="#FFFFFF" />
                <Text style={styles.actionBtnText}>Deactivate My Account</Text>
              </View>
            )}
          </Pressable>
          
        </Pressable>
      </KeyboardAvoidingView>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  centeredModalRoot: { 
    flex: 1, 
    backgroundColor: 'rgba(0, 0, 0, 0.4)' // Mengurangi kontras background redup kaku agar lembut melayang
  },
  kavWrapper: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 24 
  },
  dangerCard: { 
    borderWidth: 1, // Memangkas ketebalan garis hitam kaku komik brutalist
    borderRadius: THEME.border.radius, 
    paddingTop: 8, 
    paddingHorizontal: 18, 
    paddingBottom: 20, 
    width: '100%', 
    maxWidth: 380, 
    shadowColor: '#000000', 
    shadowOffset: { width: 0, height: 6 }, 
    shadowOpacity: 0.04, 
    shadowRadius: 16, 
    elevation: 6 
  },
  modalHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 12, 
    borderBottomWidth: 1, 
    marginBottom: 14 
  },
  modalTitleWrap: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6 
  },
  modalTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 16, 
    letterSpacing: -0.2 
  },
  closeBtn: { 
    width: 28, 
    height: 28, 
    borderRadius: 99, // Menjadi bundar elips rapi
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  warningBanner: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    gap: 8, 
    borderWidth: 1, 
    borderRadius: 10, 
    padding: 12, 
    marginBottom: 14 
  },
  warningText: { 
    fontFamily: THEME.font.regular, // Menyingkirkan font terminal monospaced kaku yang melelahkan
    fontSize: 12, 
    lineHeight: 17, 
    flex: 1, 
  },
  contextText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    lineHeight: 16, 
    marginBottom: 16, 
  },
  helperText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 11, 
    marginTop: 6, 
    marginLeft: 2, 
  },
  fieldGroup: { 
    marginBottom: 18 
  },
  fieldLabelRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 8 
  },
  fieldLabel: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    letterSpacing: -0.1 
  },
  inputWrapper: { 
    borderWidth: 1, 
    borderRadius: THEME.border.smallRadius, 
    paddingHorizontal: 12, 
    height: 46, 
    justifyContent: 'center' 
  },
  modernInput: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    padding: 0, 
    margin: 0, 
  },
  actionBtn: { 
    borderRadius: THEME.border.radius - 8, 
    height: 46, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 4 
  },
  actionBtnInner: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6 
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    color: '#FFFFFF', 
  },
});
