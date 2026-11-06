import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  ActivityIndicator,
  Keyboard,
  Animated,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useChangePasswordForm } from '@/features/profile/hooks/useChangePasswordForm';

export default function ChangePasswordScreen() {
  const insets = useSafeAreaInsets();
  
  // State untuk toggle visibilitas password
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');

  const {
    oldPassword,
    setOldPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    isLoading,
    handleSubmit
  } = useChangePasswordForm();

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

  const onSubmit = () => {
    Haptics.selectionAsync();
    Keyboard.dismiss();
    handleSubmit();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      {/* Sembunyikan default header dari Expo Router karena kita pakai custom header */}
      <Stack.Screen options={{ headerShown: false }} />

      {/* ================= HEADER SECTION ================= */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <Animated.View style={{ transform: [{ scale: backScale }] }}>
          <Pressable 
            onPressIn={() => createPressAnimation(backScale, 0.92).start()}
            onPressOut={() => createPressAnimation(backScale, 1).start()}
            onPress={() => router.back()} 
            style={styles.backBtn}
            hitSlop={12}
          >
            <Ionicons name="arrow-back" size={24} color={textColor} />
          </Pressable>
        </Animated.View>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Security Settings</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Change Password</Text>
        </View>
      </View>

      {/* ================= FORM CONTENT ================= */}
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={true} 
        contentContainerStyle={[
          styles.formScrollContent, 
          { paddingBottom: insets.bottom + 40 }
        ]}
      >
        <View style={[styles.introBanner, { backgroundColor: subtleBgPrimary, borderColor: borderDefault }]}>
          <Ionicons name="shield-checkmark-outline" size={18} color={primaryTint} style={{ marginTop: 1 }} />
          <Text style={[styles.introText, { color: textColor }]}>
            Protect your account by using a strong password. We recommend combining uppercase letters, numbers, and symbols (minimum 8 characters).
          </Text>
        </View>

        {/* OLD PASSWORD */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: textColor }]}>Current Password</Text>
          <View style={[styles.inputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
            <TextInput 
              style={[styles.modernInput, { color: textColor }]} 
              value={oldPassword} 
              onChangeText={setOldPassword} 
              placeholderTextColor={textSecondaryColor} 
              placeholder="Enter your current password" 
              secureTextEntry={!showOld}
              editable={!isLoading}
              returnKeyType="next" 
            />
            <Pressable onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setShowOld(!showOld); }} hitSlop={10} style={styles.eyeBtn}>
              <Ionicons name={showOld ? "eye-off-outline" : "eye-outline"} size={18} color={textSecondaryColor} />
            </Pressable>
          </View>
        </View>

        {/* Section Context Separator */}
        <View style={styles.sectionDivider}>
          <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
          <Text style={[styles.dividerText, { color: textSecondaryColor }]}>New Credentials</Text>
          <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
        </View>

        {/* NEW PASSWORD */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: textColor }]}>New Password</Text>
          <View style={[styles.inputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
            <TextInput 
              style={[styles.modernInput, { color: textColor }]} 
              value={newPassword} 
              onChangeText={setNewPassword} 
              placeholderTextColor={textSecondaryColor} 
              placeholder="Enter your new password" 
              secureTextEntry={!showNew}
              editable={!isLoading}
              returnKeyType="next" 
            />
            <Pressable onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setShowNew(!showNew); }} hitSlop={10} style={styles.eyeBtn}>
              <Ionicons name={showNew ? "eye-off-outline" : "eye-outline"} size={18} color={textSecondaryColor} />
            </Pressable>
          </View>
        </View>

        {/* CONFIRM NEW PASSWORD */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: textColor }]}>Confirm New Password</Text>
          <View style={[styles.inputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
            <TextInput 
              style={[styles.modernInput, { color: textColor }]} 
              value={confirmPassword} 
              onChangeText={setConfirmPassword} 
              placeholderTextColor={textSecondaryColor} 
              placeholder="Repeat your new password" 
              secureTextEntry={!showConfirm}
              editable={!isLoading}
              returnKeyType="done" 
            />
            <Pressable onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setShowConfirm(!showConfirm); }} hitSlop={10} style={styles.eyeBtn}>
              <Ionicons name={showConfirm ? "eye-off-outline" : "eye-outline"} size={18} color={textSecondaryColor} />
            </Pressable>
          </View>
        </View>

        {/* SUBMIT ACTION BUTTON */}
        <Pressable 
          style={({ pressed }) => [styles.actionBtn, { backgroundColor: primaryTint }, pressed && { opacity: 0.9 }]} 
          onPress={onSubmit} 
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <View style={styles.actionBtnInner}>
              <Text style={styles.actionBtnText}>Update Password</Text>
              <Ionicons name="checkmark-circle-outline" size={16} color="#FFFFFF" />
            </View>
          )}
        </Pressable>
        
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16, borderBottomWidth: 1 },
  backBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'flex-start', marginRight: 6 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: -0.1, marginBottom: 2, textTransform: 'uppercase' },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, letterSpacing: -0.4 },
  
  formScrollContent: { paddingHorizontal: 24, paddingTop: 20 },
  introBanner: { flexDirection: 'row', gap: 10, padding: 14, borderRadius: THEME.border.radius - 8, borderWidth: 1, marginBottom: 24 },
  introText: { flex: 1, fontFamily: THEME.font.regular, fontSize: 12, lineHeight: 18 },
  
  sectionDivider: { flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: 16 },
  dividerLine: { flex: 1, height: 1, opacity: 0.3 },
  dividerText: { fontFamily: THEME.font.bold, fontSize: 13, letterSpacing: -0.1, marginHorizontal: 12 },
  
  fieldGroup: { marginBottom: 18 },
  fieldLabel: { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: -0.1, marginBottom: 8 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: THEME.border.smallRadius, paddingLeft: 14, paddingRight: 6, height: 46 },
  modernInput: { flex: 1, fontFamily: THEME.font.bold, fontSize: 13, padding: 0, margin: 0 },
  eyeBtn: { padding: 8 },
  
  actionBtn: { borderRadius: THEME.border.radius - 8, height: 48, justifyContent: 'center', alignItems: 'center', marginTop: 16, marginBottom: 16 },
  actionBtnInner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 14, color: '#FFFFFF' },
});
