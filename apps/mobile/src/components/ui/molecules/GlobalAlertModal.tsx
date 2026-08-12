// apps/mobile/src/components/ui/molecules/GlobalAlertModal.tsx
import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useAlertStore } from '@/store/useAlertStore';
import { useThemeColor } from '@/hooks/useThemeColor';

/**
 * 1. KOMPONEN KONTEN INTERNAL
 * Menampung urutan jalannya hooks tema secara konsisten dan dinamis.
 */
function GlobalAlertModalContent() {
  const { type, title, message, buttons, hideAlert } = useAlertStore();

  // Token Warna Kanvas Utama & Teks
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  
  // Token Warna Utama & Semantik Status
  const successColor = useThemeColor({}, 'success'); 
  const warningColor = useThemeColor({}, 'warning'); 
  const errorColor = useThemeColor({}, 'error');     
  const primaryTint = useThemeColor({}, 'tint');      

  // ===== ADAPTIF THEME DESIGN SYSTEM SYSTEM INJECTION =====
  // Menarik token latar belakang mikro ter-kontrol dari Colors.ts (Light/Dark Aware)
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgWarning = useThemeColor({}, 'subtleBgWarning');
  const subtleBgAccent  = useThemeColor({}, 'subtleBgAccent'); // untuk Error State
  const subtleBgInfo    = useThemeColor({}, 'subtleBgInfo');

  const getAlertConfig = () => {
    switch (type) {
      case 'SUCCESS':
        return { 
          color: successColor, 
          icon: 'checkmark-circle' as const, 
          bgSubtle: subtleBgSuccess 
        };
      case 'ERROR':
        return { 
          color: errorColor, 
          icon: 'close-circle' as const, 
          bgSubtle: subtleBgAccent 
        };
      case 'WARNING':
        return { 
          color: warningColor, 
          icon: 'warning' as const, 
          bgSubtle: subtleBgWarning 
        };
      default: // INFO / SYSTEM
        return { 
          color: primaryTint, 
          icon: 'information-circle' as const, 
          bgSubtle: subtleBgInfo 
        };
    }
  };

  const config = getAlertConfig();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={true} 
      onRequestClose={hideAlert}
      // Memaksa Modal Android membungkus 100% layar termasuk status bar
      statusBarTranslucent={true} 
      hardwareAccelerated={true}
    >
      <View style={styles.alertOverlay}>
        <View 
          style={[
            styles.alertContent, 
            { 
              backgroundColor: cardBg,
              borderColor: primaryTint, 
              borderWidth: THEME.border.width,
              borderRadius: THEME.border.radius,
              shadowColor: primaryTint,
              shadowOffset: { width: 0, height: THEME.shadow.offset },
              shadowOpacity: THEME.shadow.opacity,
            }
          ]}
        >
          {/* Tombol Close Pojok Kanan Atas */}
          <TouchableOpacity style={styles.closeCornerBtn} onPress={hideAlert} activeOpacity={0.7}>
            <Ionicons name="close" size={18} color={textSecondary} />
          </TouchableOpacity>

          {/* Ruang Wadah Ilustrasi/Ikon dengan Latar Belakang Token Dinamis */}
          <View style={[styles.mascotContainer, { backgroundColor: config.bgSubtle }]}>
            <Ionicons name={config.icon} size={32} color={config.color} />
          </View>

          {/* Konten Teks Rata Tengah */}
          <Text style={[styles.alertTitle, { color: textColor }]}>{title}</Text>
          <Text style={[styles.alertMessage, { color: textSecondary }]}>{message}</Text>

          {/* Blok Tombol Aksi */}
          {/* FIX: Gunakan side-by-side HANYA jika tombol berjumlah persis 2 */}
          <View style={[styles.btnWrapper, buttons.length === 2 && styles.btnWrapperSideBySide]}>
            {buttons.length > 0 ? (
              buttons.map((btn, index) => {
                const isCancel = btn.style === 'cancel';
                const isDestructive = type === 'ERROR' || btn.text.toLowerCase().includes('delete') || btn.text.toLowerCase().includes('remove');
                const isSideBySide = buttons.length === 2;

                let btnBgColor = primaryTint; 
                if (isCancel) btnBgColor = 'transparent';
                else if (isDestructive) btnBgColor = errorColor; 

                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.alertActionBtn,
                      { 
                        borderRadius: THEME.border.pillRadius, 
                        backgroundColor: btnBgColor,
                        borderWidth: isCancel ? 1 : 0,
                        borderColor: borderDefault,
                        // FIX: Distribusi proporsional berdasarkan jumlah tombol
                        flex: isSideBySide ? 1 : undefined,
                        width: isSideBySide ? 'auto' : '100%',
                      }
                    ]}
                    onPress={btn.onPress}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.alertActionText, isCancel ? { color: textSecondary } : { color: '#FFFFFF' }]}>
                      {btn.text}
                    </Text>
                  </TouchableOpacity>
                );
              })
            ) : (
              // Fallback jika tidak ada button yang dipassing (misal default info)
              <TouchableOpacity 
                style={[styles.alertActionBtn, { backgroundColor: primaryTint, width: '100%', borderRadius: THEME.border.pillRadius }]} 
                onPress={hideAlert}
                activeOpacity={0.8}
              >
                <Text style={[styles.alertActionText, { color: '#FFFFFF' }]}>Got it</Text>
              </TouchableOpacity>
            )}
          </View>
          
        </View>
      </View>
    </Modal>
  );
}

/**
 * 2. KOMPONEN UTAMA (EXPORT)
 * Pintu gerbang utama pengkondisian mounting tanpa risiko merusak urutan hook.
 */
export function GlobalAlertModal() {
  const visible = useAlertStore((state) => state.visible);

  if (!visible) return null;

  return <GlobalAlertModalContent />;
}

const styles = StyleSheet.create({
  alertOverlay: { 
    // FIX: absoluteFillObject & zIndex tinggi untuk menguasai layar penuh
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(14, 47, 34, 0.4)', 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 24,
    zIndex: 99999,
    elevation: 99999,
  },
  alertContent: { 
    width: '100%', 
    maxWidth: 320, 
    padding: 24, 
    alignItems: 'center', 
    position: 'relative',
    elevation: 5,
  },
  closeCornerBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 4,
    zIndex: 10,
  },
  mascotContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  alertTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 18, 
    textAlign: 'center',
    letterSpacing: -0.2, 
    marginBottom: 8,
  },
  alertMessage: { 
    fontFamily: THEME.font.bold, 
    fontWeight: 'normal',
    fontSize: 12, 
    textAlign: 'center',
    lineHeight: 18, 
    marginBottom: 24, 
    paddingHorizontal: 8,
  },
  btnWrapper: { 
    flexDirection: 'column', 
    gap: 8, 
    width: '100%',
    justifyContent: 'center' 
  },
  btnWrapperSideBySide: {
    flexDirection: 'row', 
  },
  alertActionBtn: { 
    height: 40, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingHorizontal: 16,
  },
  alertActionText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12, 
    letterSpacing: 0.2 
  },
});
