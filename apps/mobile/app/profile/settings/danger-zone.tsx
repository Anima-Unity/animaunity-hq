import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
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
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { useProfileStore } from '@/store/useProfileStore';

export default function DangerZoneModalScreen() {
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const inputRef = useRef<TextInput>(null);
  
  const deactivateAccount = useProfileStore((state) => state.deactivateAccount);
  const isLoading = useProfileStore((state) => state.isLoading);

  // UX: Auto-focus keyboard dengan sedikit delay agar animasi modal smooth
  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    Keyboard.dismiss();
    router.back(); 
  };

  const handleDeactivate = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Keyboard.dismiss();
    
    if (!passwordConfirm) {
      Alert.alert('ERROR', 'Authorization password is required to terminate account.');
      return;
    }
    try {
      await deactivateAccount(passwordConfirm);
      Alert.alert('SUCCESS', 'Account terminated.');
      router.back();
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('TERMINATION_FAILED', error.message);
    }
  };

  return (
    // Backdrop gelap
    <View style={styles.centeredModalRoot}>
      <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />

      {/* KAV khusus untuk Center Modal */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'} 
        style={styles.kavWrapper}
      >
        <Pressable onPress={Keyboard.dismiss} style={styles.dangerCard}>
          
          <View style={styles.modalHeader}>
            <View style={styles.modalTitleWrap}>
              <View style={[styles.modalTitleAccent, { backgroundColor: PALETTE.coral }]} />
              <Text style={[styles.modalTitle, { color: PALETTE.coral }]}>SYSTEM_WARNING</Text>
            </View>
            <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color={PALETTE.coral} />
            </TouchableOpacity>
          </View>

          <View style={styles.warningBanner}>
            <Ionicons name="warning" size={14} color={PALETTE.coral} />
            <Text style={styles.warningText}>
              Soft Delete protocol akan membekukan akun Anda secara permanen. Tindakan ini tidak dapat dibatalkan dengan mudah.
            </Text>
          </View>

          <View style={[styles.fieldGroup, { marginBottom: 20 }]}>
            <View style={styles.fieldLabelRow}>
              <Text style={[styles.fieldLabel, { color: PALETTE.coral }]}>AUTHORIZATION_PASSWORD</Text>
              <Text style={[styles.fieldTag, { color: PALETTE.coral, borderColor: PALETTE.coral + '40' }]}>REQ</Text>
            </View>
            <View style={[styles.inputWrapper, styles.dangerInputWrapper]}>
              <Ionicons name="lock-closed-outline" size={14} color={PALETTE.coral} style={{ marginRight: 8 }} />
              <TextInput
                ref={inputRef} // Referensi untuk auto-focus
                style={[styles.modernInput, { flex: 1 }]}
                secureTextEntry
                value={passwordConfirm}
                onChangeText={setPasswordConfirm}
                placeholderTextColor={PALETTE.gray}
                placeholder="Enter password..."
                returnKeyType="done"
                onSubmitEditing={handleDeactivate}
              />
            </View>
          </View>

          <TouchableOpacity
            style={[styles.actionBtn, styles.dangerActionBtn]}
            onPress={handleDeactivate}
            disabled={isLoading}
            activeOpacity={0.85}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <View style={styles.actionBtnInner}>
                <Ionicons name="skull-outline" size={14} color="#FFFFFF" />
                <Text style={[styles.actionBtnText, { marginLeft: 8 }]}>EXECUTE_TERMINATION</Text>
              </View>
            )}
          </TouchableOpacity>
        </Pressable>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  centeredModalRoot: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)', // UX: Gelap tapi tetap tembus pandang
  },
  kavWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dangerCard: {
    backgroundColor: PALETTE.paper,
    borderColor: PALETTE.coral,
    borderWidth: 2,
    borderRadius: 24,
    paddingTop: 12,
    paddingHorizontal: 20,
    paddingBottom: 24,
    width: '100%',
    maxWidth: 400,
    // UX: Shadow lembut biar elemen pop-out
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: PALETTE.ink + '08', marginBottom: 16 },
  modalTitleWrap: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  modalTitleAccent: { width: 3, height: 16, backgroundColor: PALETTE.coral, borderRadius: 2 },
  modalTitle: { fontFamily: THEME.font.monoBold, fontSize: 13, color: PALETTE.ink, letterSpacing: 1.5 },
  closeBtn: { width: 32, height: 32, borderRadius: 8, backgroundColor: PALETTE.ink + '08', justifyContent: 'center', alignItems: 'center' },
  warningBanner: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, backgroundColor: PALETTE.coral + '10', borderWidth: 1, borderColor: PALETTE.coral + '30', borderRadius: 10, padding: 12, marginBottom: 20 },
  warningText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, lineHeight: 16, flex: 1, letterSpacing: 0.2 },
  fieldGroup: { marginBottom: 16 },
  fieldLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  fieldLabel: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 1 },
  fieldTag: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.teal, borderWidth: 1, borderColor: PALETTE.teal + '40', paddingHorizontal: 5, paddingVertical: 1, borderRadius: 3, letterSpacing: 0.5 },
  inputWrapper: { borderWidth: 1.5, borderColor: PALETTE.ink + '15', borderRadius: 12, backgroundColor: PALETTE.ink + '04', paddingHorizontal: 14, height: 48, justifyContent: 'center' },
  dangerInputWrapper: { flexDirection: 'row', alignItems: 'center', borderColor: PALETTE.coral + '50', backgroundColor: PALETTE.coral + '06' },
  modernInput: { fontFamily: THEME.font.bold, fontSize: 13, color: PALETTE.ink, padding: 0, margin: 0, paddingTop: Platform.OS === 'android' ? 0 : 0 },
  actionBtn: { backgroundColor: PALETTE.ink, borderRadius: 14, height: 52, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  dangerActionBtn: { backgroundColor: PALETTE.coral },
  actionBtnInner: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  actionBtnText: { fontFamily: THEME.font.monoBold, fontSize: 12, color: '#FFFFFF', letterSpacing: 1.5 },
});
