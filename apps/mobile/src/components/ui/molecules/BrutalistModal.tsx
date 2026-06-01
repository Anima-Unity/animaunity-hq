import React from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '../atoms/BentoCard';
import { Ionicons } from '@expo/vector-icons';

type ModalType = 'error' | 'success' | 'warning' | 'info';

interface BrutalistModalProps {
  visible: boolean;
  title: string;
  message: string;
  type?: ModalType;
  onClose: () => void;
}

export default function BrutalistModal({
  visible,
  title,
  message,
  type = 'error',
  onClose,
}: BrutalistModalProps) {
  let accentColor = PALETTE.coral;
  let iconName: keyof typeof Ionicons.glyphMap = 'warning';

  if (type === 'success') { accentColor = PALETTE.green; iconName = 'checkmark-circle'; }
  else if (type === 'warning') { accentColor = PALETTE.yellow; iconName = 'alert-circle'; }
  else if (type === 'info') { accentColor = PALETTE.teal; iconName = 'information-circle'; }

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        
        {/* WRAPPER BENING: Tempat nampung stiker & card */}
        <View style={styles.modalWrapper}>
          
          {/* FIX UTAMA: Stiker dikeluarkan dari BentoCard */}
          <View style={[styles.sysTag, { backgroundColor: accentColor }]}>
            <Text style={styles.sysTagText}>SYSTEM // {type.toUpperCase()}</Text>
          </View>

          <BentoCard bg={PALETTE.card} shadowBg={accentColor} radius={24} style={styles.modalContent}>
            
            <View style={styles.body}>
              <View style={[styles.iconBox, { backgroundColor: accentColor }]}>
                <Ionicons name={iconName} size={32} color={PALETTE.ink} />
              </View>
              
              <View style={styles.textWrap}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.message}>{message}</Text>
              </View>
            </View>

            {/* Action Button */}
            <View style={{ marginTop: 24 }}>
              <BentoCard bg={accentColor} shadowBg={PALETTE.ink} radius={16} onPress={onClose} style={styles.btn}>
                <Text style={styles.btnText}>ACKNOWLEDGE</Text>
              </BentoCard>
            </View>

          </BentoCard>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { 
    flex: 1, 
    backgroundColor: 'rgba(26, 26, 46, 0.85)', 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 24 
  },
  
  modalWrapper: {
    width: '100%',
    maxWidth: 360,
    position: 'relative',
    // Dikasih ruang ekstra buat tempat stiker di atas, dan bayangan di kanan-bawah
    paddingTop: 16,
    paddingRight: 10,
    paddingBottom: 10,
  },

  sysTag: { 
    position: 'absolute', 
    top: 0, // Relatif terhadap modalWrapper, bukan BentoCard lagi
    left: 20, 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 8, 
    borderWidth: 2, 
    borderColor: PALETTE.ink, 
    transform: [{ rotate: '-3deg' }],
    zIndex: 999, // Harus di atas
    elevation: 10,
  },
  sysTagText: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 10, 
    color: PALETTE.ink, 
    letterSpacing: 1 
  },
  
  modalContent: { 
    padding: 24, 
    paddingTop: 28 // Ruang ekstra di dalam biar teks gak kerasa ketabrak stiker
  },
  
  body: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 56, height: 56, borderRadius: 16, borderWidth: 2, borderColor: PALETTE.ink, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  
  textWrap: { flex: 1 },
  title: { fontFamily: THEME.font.bold, fontSize: 18, color: PALETTE.ink, letterSpacing: -0.5, marginBottom: 4 },
  message: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.gray, lineHeight: 16 },
  
  btn: { paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink, letterSpacing: 1 },
});
