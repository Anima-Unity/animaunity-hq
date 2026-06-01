import React from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';
import { useResetPasswordForm } from '../hooks/useResetPasswordForm';

export default function ResetPasswordForm() {
  const {
    token,
    setToken,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    handleResetPassword,
  } = useResetPasswordForm();

  return (
    <>
      <BrutalistModal
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={handleCloseModal}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          {/* BRANDING */}
          <View style={styles.brandSection}>
            <View style={{ marginBottom: 16, width: 96, height: 96 }}>
              <BentoCard bg={PALETTE.coral} shadowBg={PALETTE.ink} radius={32} style={styles.logoBox}>
                <Ionicons name="shield-half-outline" size={48} color={PALETTE.ink} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, { transform: [{ rotate: '3deg' }], backgroundColor: PALETTE.yellow }]}>
              <Text style={styles.sysTagText}>OVERWRITE // CORE</Text>
            </View>
          </View>

          {/* TITLES */}
          <View style={styles.titleSection}>
            <Text style={styles.headerTitle}>RESET CODE</Text>
            <Text style={styles.headerSub}>RE-WRITE SECURE CREDENTIALS</Text>
          </View>

          {/* FORM */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="SECURE NODE TOKEN"
              iconName="keypad"
              placeholder="Enter recovery token"
              value={token}
              onChangeText={setToken}
              editable={!isLoading}
            />
            <BrutalistInput
              label="NEW ACCESS CODE"
              iconName="lock-open"
              placeholder="Create new secret code"
              isPassword={true}
              value={newPassword}
              onChangeText={setNewPassword}
              editable={!isLoading}
            />
            <BrutalistInput
              label="CONFIRM NEW CODE"
              iconName="shield-checkmark"
              placeholder="Repeat new secret code"
              isPassword={true}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              editable={!isLoading}
            />
          </View>

          {/* BUTTON EXECUTE */}
          <View style={{ marginBottom: 24, opacity: isLoading ? 0.6 : 1 }}>
            <BentoCard
              bg={PALETTE.coral}
              shadowBg={PALETTE.ink}
              radius={20}
              onPress={handleResetPassword}
              style={styles.actionBtnContent}
            >
              <Text style={styles.actionBtnText}>
                {isLoading ? 'OVERWRITING...' : 'CONFIRM OVERWRITE'}
              </Text>
              {!isLoading && <Ionicons name="checkmark-done-circle" size={24} color={PALETTE.ink} />}
            </BentoCard>
          </View>
          
          <TouchableOpacity style={{ alignItems: 'center' }} onPress={() => router.replace('/(auth)/login')}>
            <Text style={{ fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, textDecorationLine: 'underline' }}>
              ABORT PROTOCOL & LOGIN
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 40, justifyContent: 'center' },
  brandSection: { alignItems: 'center', marginBottom: 40, position: 'relative' },
  logoBox: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag: { position: 'absolute', bottom: 0, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 2.5, borderColor: PALETTE.ink },
  sysTagText: { color: PALETTE.ink, fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 1 },
  titleSection: { marginBottom: 32 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 40, color: PALETTE.ink, letterSpacing: -1, marginBottom: 8, lineHeight: 44 },
  headerSub: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, letterSpacing: 1.5 },
  formSection: { gap: 20, marginBottom: 32 },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18 },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 1, marginRight: 12 }
});
