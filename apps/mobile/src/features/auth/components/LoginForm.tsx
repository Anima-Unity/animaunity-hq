import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';
import { useLoginForm } from '../hooks/useLoginForm';

export default function LoginForm() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    mfaCode,
    setMfaCode,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    isGoogleLoading,
    isMfaRequired,
    handleLogin,
    handleGoogleLogin,
    handleResetMfa,
  } = useLoginForm();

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
              <BentoCard
                bg={isMfaRequired ? PALETTE.coral : PALETTE.yellow}
                shadowBg={PALETTE.ink}
                radius={32}
                style={styles.logoBox}
              >
                <Ionicons name={isMfaRequired ? 'lock-closed' : 'key'} size={48} color={PALETTE.ink} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, {
              transform: [{ rotate: '-4deg' }],
              backgroundColor: isMfaRequired ? PALETTE.yellow : PALETTE.coral,
            }]}>
              <Text style={styles.sysTagText}>
                {isMfaRequired ? 'MFA CHALLENGE // SECURE' : 'SECURE // GATEWAY'}
              </Text>
            </View>
          </View>

          {/* TITLES */}
          <View style={styles.titleSection}>
            <Text style={styles.headerTitle}>{isMfaRequired ? '2FA NODE' : 'ACCESS NODE'}</Text>
            <Text style={styles.headerSub}>
              {isMfaRequired ? 'ENTER MULTI-FACTOR AUTH CODE' : 'AUTHENTICATE RESCUER ID'}
            </Text>
          </View>

          {/* FORM */}
          <View style={styles.formSection}>
            {!isMfaRequired ? (
              <>
                <BrutalistInput
                  label="EMAIL ID"
                  iconName="mail"
                  placeholder="operator@anima.org"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  editable={!isLoading}
                />
                <BrutalistInput
                  label="ACCESS CODE"
                  iconName="lock-closed"
                  placeholder="Enter secret code"
                  isPassword={true}
                  value={password}
                  onChangeText={setPassword}
                  editable={!isLoading}
                />
                <TouchableOpacity
                  onPress={() => router.push('/forgot-password')}
                  disabled={isLoading}
                  style={{ alignSelf: 'flex-end', marginTop: -8, marginBottom: 8 }}
                >
                  <Text style={{ fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, textDecorationLine: 'underline' }}>
                    RECOVER ACCESS CODE // LUPA?
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <BrutalistInput
                  label="MFA SECURITY CODE"
                  iconName="phone-portrait-outline"
                  placeholder="6-digit Authenticator Code"
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  value={mfaCode}
                  onChangeText={setMfaCode}
                  editable={!isLoading}
                />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: -8, marginBottom: 8 }}>
                  <TouchableOpacity
                    onPress={handleResetMfa}
                    disabled={isLoading}
                  >
                    <Text style={{ fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.coral, textDecorationLine: 'underline' }}>
                      ← BACK
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => router.push('/mfa-recovery')} disabled={isLoading}>
                    <Text style={{ fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, textDecorationLine: 'underline' }}>
                      LOST ACCESS? EMERGENCY BYPASS
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>

          {/* BUTTONS */}
          <View style={{ marginBottom: 24, opacity: isLoading ? 0.6 : 1 }}>
            <BentoCard
              bg={isMfaRequired ? PALETTE.coral : PALETTE.yellow}
              shadowBg={PALETTE.ink}
              radius={20}
              onPress={handleLogin}
              style={styles.actionBtnContent}
            >
              <Text style={styles.actionBtnText}>
                {isLoading ? 'VERIFYING...' : isMfaRequired ? 'VERIFY INTEGRITY' : 'AUTHORIZE ACCESS'}
              </Text>
              {!isLoading && (
                <Ionicons name={isMfaRequired ? 'shield-checkmark' : 'log-in'} size={24} color={PALETTE.ink} />
              )}
            </BentoCard>
          </View>

          {!isMfaRequired && (
            <>
              <View style={styles.dividerBox}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={{ marginBottom: 40, opacity: isLoading ? 0.6 : 1 }}>
                <BentoCard
                  bg={PALETTE.card}
                  shadowBg={PALETTE.teal}
                  radius={20}
                  onPress={handleGoogleLogin}
                  style={styles.actionBtnContent}
                >
                  {isGoogleLoading ? (
                    <Text style={styles.actionBtnText}>CONNECTING...</Text>
                  ) : (
                    <>
                      <Ionicons name="logo-google" size={20} color={PALETTE.ink} style={{ marginRight: 10 }} />
                      <Text style={styles.oauthBtnText}>SIGN IN WITH GOOGLE</Text>
                    </>
                  )}
                </BentoCard>
              </View>
            </>
          )}

          {/* FOOTER */}
          <View style={styles.footerSection}>
            <Text style={styles.footerText}>NEW TO THE NETWORK?</Text>
            <TouchableOpacity style={styles.toggleBtn} onPress={() => router.push({ pathname: '/register' })} disabled={isLoading}>
              <Text style={styles.toggleBtnText}>REGISTER HERE</Text>
              <View style={[styles.squiggle, { backgroundColor: PALETTE.coral }]} />
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent:    { flexGrow: 1, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 40, justifyContent: 'center' },
  brandSection:     { alignItems: 'center', marginBottom: 40, position: 'relative' },
  logoBox:          { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag:           { position: 'absolute', bottom: 0, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 2.5, borderColor: PALETTE.ink },
  sysTagText:       { color: PALETTE.ink, fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 1 },
  titleSection:     { marginBottom: 32 },
  headerTitle:      { fontFamily: THEME.font.bold, fontSize: 40, color: PALETTE.ink, letterSpacing: -1, marginBottom: 8, lineHeight: 44 },
  headerSub:        { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, letterSpacing: 1.5 },
  formSection:      { gap: 20, marginBottom: 32 },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18 },
  actionBtnText:    { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 1, marginRight: 12 },
  oauthBtnText:     { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink, letterSpacing: 0.5 },
  dividerBox:       { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  dividerLine:      { flex: 1, height: 3, backgroundColor: PALETTE.ink, borderRadius: 2 },
  dividerText:      { marginHorizontal: 12, fontSize: 12, color: PALETTE.ink, fontFamily: THEME.font.monoBold },
  footerSection:    { alignItems: 'center', marginTop: 'auto' },
  footerText:       { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, marginBottom: 8 },
  toggleBtn:        { position: 'relative', paddingVertical: 4 },
  toggleBtnText:    { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 0.5 },
  squiggle:         { position: 'absolute', bottom: 0, left: 0, width: '100%', height: 4, borderRadius: 2, transform: [{ rotate: '-2deg' }] },
});
