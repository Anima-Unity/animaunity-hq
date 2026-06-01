import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';
import { useForgotPasswordForm } from '../hooks/useForgotPasswordForm';

export default function ForgotPasswordForm() {
  const {
    email,
    setEmail,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    handleRequestReset,
  } = useForgotPasswordForm();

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

          {/* BACK TO LOGIN */}
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={PALETTE.ink} />
            <Text style={styles.backBtnText}>BACK TO NODE</Text>
          </TouchableOpacity>

          {/* BRANDING */}
          <View style={styles.brandSection}>
            <View style={{ marginBottom: 16, width: 96, height: 96 }}>
              <BentoCard bg={PALETTE.purple || '#9b5de5'} shadowBg={PALETTE.ink} radius={32} style={styles.logoBox}>
                <Ionicons name="radio-outline" size={48} color={PALETTE.ink} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, { transform: [{ rotate: '-2deg' }], backgroundColor: PALETTE.coral }]}>
              <Text style={styles.sysTagText}>RECOVERY // PROTOCOL</Text>
            </View>
          </View>

          {/* TITLES */}
          <View style={styles.titleSection}>
            <Text style={styles.headerTitle}>LOST ACCESS</Text>
            <Text style={styles.headerSub}>BROADCAST RESET REQUEST</Text>
          </View>

          {/* FORM */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="REGISTERED EMAIL ID"
              iconName="mail"
              placeholder="operator@anima.org"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!isLoading}
            />
          </View>

          {/* ACTION BUTTON */}
          <View style={{ marginBottom: 24, opacity: isLoading ? 0.6 : 1 }}>
            <BentoCard
              bg={PALETTE.purple || '#9b5de5'}
              shadowBg={PALETTE.ink}
              radius={20}
              onPress={handleRequestReset}
              style={styles.actionBtnContent}
            >
              <Text style={styles.actionBtnText}>
                {isLoading ? 'BROADCASTING...' : 'TRANSMIT RESET SIGNAL'}
              </Text>
              {!isLoading && <Ionicons name="radio" size={24} color={PALETTE.ink} />}
            </BentoCard>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 20, paddingBottom: 40, justifyContent: 'center' },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 24, alignSelf: 'flex-start' },
  backBtnText: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.ink },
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
