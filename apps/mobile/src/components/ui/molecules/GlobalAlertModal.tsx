// apps/mobile/src/components/ui/molecules/GlobalAlertModal.tsx
import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { useAlertStore } from '@/store/useAlertStore';

export function GlobalAlertModal() {
  const { visible, type, title, message, buttons, hideAlert } = useAlertStore();

  if (!visible) return null;

  const getAlertColor = () => {
    if (type === 'SUCCESS') return PALETTE.teal;
    if (type === 'ERROR') return PALETTE.coral;
    return PALETTE.ink; // Untuk tipe SYSTEM / Default Menu
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={hideAlert}
    >
      <View style={styles.alertOverlay}>
        <View style={[styles.alertContent, { borderColor: getAlertColor() + '40' }]}>
          
          {/* Header Status */}
          <View style={styles.alertHeaderRow}>
            <Text style={[styles.alertSysTag, { color: getAlertColor() }]}>
              {type === 'SUCCESS' && '✓ SYSTEM_OK'}
              {type === 'ERROR' && '⚠ SYSTEM_ERROR'}
              {type === 'SYSTEM' && '⚙️ SYSTEM_PROMPT'}
            </Text>
            <Text style={styles.alertTimeTag}>GLOBAL_LOG</Text>
          </View>

          {/* Title & Message */}
          <Text style={styles.alertTitle}>{title}</Text>
          <Text style={styles.alertMessage}>{message}</Text>

          {/* Render Tombol Secara Dinamis */}
          <View style={[styles.btnWrapper, buttons.length > 2 && styles.btnWrapperVertical]}>
            {buttons.length > 0 ? (
              buttons.map((btn, index) => {
                const isCancel = btn.style === 'cancel';
                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.alertActionBtn,
                      isCancel ? styles.btnCancel : { backgroundColor: PALETTE.ink },
                      buttons.length > 2 ? { width: '100%' } : { flex: 1 }
                    ]}
                    onPress={btn.onPress}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.alertActionText, isCancel && { color: PALETTE.gray }]}>
                      {btn.text}
                    </Text>
                    {!isCancel && <Ionicons name="chevron-forward" size={12} color="#FFFFFF" />}
                  </TouchableOpacity>
                );
              })
            ) : (
              // Default fallback button jika parameter buttons kosong
              <TouchableOpacity 
                style={[styles.alertActionBtn, { backgroundColor: PALETTE.ink, flex: 1 }]} 
                onPress={hideAlert}
                activeOpacity={0.8}
              >
                <Text style={styles.alertActionText}>ACKNOWLEDGE_PROMPT</Text>
                <Ionicons name="chevron-forward" size={12} color="#FFFFFF" />
              </TouchableOpacity>
            )}
          </View>
          
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  alertOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.4)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  alertContent: { width: '100%', maxWidth: 360, backgroundColor: PALETTE.paper, borderRadius: 16, padding: 20, borderWidth: 1.5, shadowColor: PALETTE.ink, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 4 },
  alertHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderBottomWidth: 1, borderBottomColor: PALETTE.ink + '08', paddingBottom: 8 },
  alertSysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, letterSpacing: 1 },
  alertTimeTag: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, letterSpacing: 0.5 },
  alertTitle: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: -0.3, marginBottom: 8 },
  alertMessage: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.gray, lineHeight: 18, marginBottom: 20, letterSpacing: 0.1 },
  
  btnWrapper: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
  btnWrapperVertical: { flexDirection: 'column' },
  alertActionBtn: { flexDirection: 'row', height: 44, borderRadius: 10, justifyContent: 'center', alignItems: 'center', gap: 6, paddingHorizontal: 12 },
  btnCancel: { backgroundColor: PALETTE.ink + '08', borderWidth: 1, borderColor: PALETTE.ink + '15' },
  alertActionText: { fontFamily: THEME.font.monoBold, fontSize: 11, color: '#FFFFFF', letterSpacing: 1 },
});
