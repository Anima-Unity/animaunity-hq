// apps/mobile/src/app/report/create.tsx atau lokasi file CreateReportScreen Anda
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  TextInput, 
  Platform, 
  Keyboard 
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// IMPORT NEW COMPLIANT THEME ENGINE
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

export default function CreateReportScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  // State manajemen tinggi keyboard untuk kompatibilitas Android
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    reporter_name: '',
    reporter_contact: '',
    location_address: '',
    description: '',
  });

  // MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware)
  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  
  const primaryTint = useThemeColor({}, 'tint');       // Forest Green (#1A4D33)
  const errorColor = useThemeColor({}, 'error');       // Soft Red (#E35D5D)
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');

  // LISTEN KEYBOARD EVENTS
  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(showEvent, (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    
    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER ================= */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.6}>
          <Ionicons name="arrow-back" size={24} color={textColor} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Emergency Report</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Report an Incident</Text>
        </View>
      </View>

      {/* ================= SCROLLABLE CONTENT ================= */}
      <ScrollView 
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false} 
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'}
        contentContainerStyle={[
          styles.scrollContent,
          {
            flexGrow: 1,
            paddingBottom: insets.bottom + keyboardHeight + 40
          }
        ]}
      >
        
        {/* ================= VISUAL EVIDENCE (PHOTO UPLOAD) ================= */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: textColor }]}>Photo Evidence</Text>
          <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false}>
            <View style={styles.uploadCardInner}>
              {photoUri ? (
                <View style={styles.photoPreviewWrap}>
                  <Image source={{ uri: photoUri }} style={styles.photoPreview} />
                  <TouchableOpacity style={styles.deletePhotoBtn} onPress={() => setPhotoUri(null)} activeOpacity={0.7}>
                    <Ionicons name="close-circle" size={26} color={errorColor} />
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity 
                  style={[styles.uploadPlaceholder, { backgroundColor: subtleBgPrimary }]} 
                  onPress={() => setPhotoUri('https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=500&q=80')}
                  activeOpacity={0.7}
                >
                  <Ionicons name="camera" size={28} color={primaryTint} style={styles.cameraIcon} />
                  <Text style={[styles.uploadMainText, { color: primaryTint }]}>Take or Upload Photo</Text>
                </TouchableOpacity>
              )}
            </View>
          </BentoCard>
        </View>

        {/* SECTION DIVIDER & CONTEXT */}
        <View style={styles.sectionDivider}>
          <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
          <Text style={[styles.dividerText, { color: textSecondary }]}>Incident Details</Text>
          <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
        </View>
        <Text style={[styles.sectionContext, { color: textSecondary }]}>
          Please provide accurate information to help our emergency dispatch teams locate and assess the situation quickly.
        </Text>

        {/* ================= INCIDENT DETAILS CARD FORMS ================= */}
        <View style={styles.sectionWrap}>
          <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false}>
            <View style={styles.formCardInner}>
              
              {/* Input: Reporter Name */}
              <View style={styles.inputBlock}>
                <View style={styles.labelOverlayRow}>
                  <Text style={[styles.inputLabel, { color: textSecondary }]}>Your Name</Text>
                  <Text style={[styles.fieldTag, { color: primaryTint }]}>Required</Text>
                </View>
                <TextInput 
                  style={[styles.cleanInput, { color: textColor }]} 
                  placeholder="Enter your full name" 
                  placeholderTextColor={textSecondary + '80'}
                  value={formData.reporter_name}
                  onChangeText={(t) => setFormData({...formData, reporter_name: t})}
                  returnKeyType="next"
                />
              </View>

              <View style={[styles.internalDivider, { backgroundColor: borderDefault }]} />

              {/* Input: Contact Interface */}
              <View style={styles.inputBlock}>
                <View style={styles.labelOverlayRow}>
                  <Text style={[styles.inputLabel, { color: textSecondary }]}>Contact Number</Text>
                  <Text style={[styles.fieldTag, { color: primaryTint }]}>Phone</Text>
                </View>
                <TextInput 
                  style={[styles.cleanInput, { color: textColor }]} 
                  placeholder="e.g. +62812345678" 
                  placeholderTextColor={textSecondary + '80'}
                  keyboardType="phone-pad"
                  value={formData.reporter_contact}
                  onChangeText={(t) => setFormData({...formData, reporter_contact: t})}
                  returnKeyType="next"
                />
              </View>

              <View style={[styles.internalDivider, { backgroundColor: borderDefault }]} />

              {/* Input: Deployment Address */}
              <View style={styles.inputBlock}>
                <View style={styles.labelOverlayRow}>
                  <Text style={[styles.inputLabel, { color: textSecondary }]}>Location Details</Text>
                  <Text style={[styles.fieldTag, { color: primaryTint }]}>Address</Text>
                </View>
                <TextInput 
                  style={[styles.cleanInput, styles.textAreaMin, { color: textColor }]} 
                  placeholder="Street name, landmark, or specific location instructions..." 
                  placeholderTextColor={textSecondary + '80'}
                  multiline
                  value={formData.location_address}
                  onChangeText={(t) => setFormData({...formData, location_address: t})}
                />
              </View>

              <View style={[styles.internalDivider, { backgroundColor: borderDefault }]} />

              {/* Input: Situation Log */}
              <View style={styles.inputBlock}>
                <View style={styles.labelOverlayRow}>
                  <Text style={[styles.inputLabel, { color: textSecondary }]}>Description of Situation</Text>
                  <Text style={[styles.fieldTag, { color: primaryTint }]}>Notes</Text>
                </View>
                <TextInput 
                  style={[styles.cleanInput, styles.textAreaLarge, { color: textColor }]} 
                  placeholder="Describe the animal's condition and active emergency details..." 
                  placeholderTextColor={textSecondary + '80'}
                  multiline
                  value={formData.description}
                  onChangeText={(t) => setFormData({...formData, description: t})}
                />
              </View>
              
            </View>
          </BentoCard>
        </View>

        {/* ================= ACTIONS BUTTON ================= */}
        <TouchableOpacity 
          style={[styles.actionBtn, { backgroundColor: primaryTint, borderRadius: THEME.border.pillRadius }]} 
          onPress={() => console.log('Submit', formData)} 
          activeOpacity={0.8}
        >
          <Text style={styles.actionBtnText}>Submit Report</Text>
          <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
        </TouchableOpacity>
        
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - ALIGNED FOR SOFT CLEAN PREMIUM MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 24, 
    paddingTop: 8, 
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  backBtn: { paddingVertical: 4, paddingRight: 16, marginLeft: -4 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: 0.1, marginBottom: 2, textTransform: 'uppercase' },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, letterSpacing: -0.4 },

  scrollContent: { paddingHorizontal: 24, paddingTop: 20 }, 
  sectionWrap: { marginBottom: 20 },
  sectionLabel: { fontFamily: THEME.font.bold, fontSize: 15, marginBottom: 10, letterSpacing: -0.2 },
  
  sectionDivider: { flexDirection: 'row', alignItems: 'center', marginTop: 4, marginBottom: 8 },
  dividerLine: { flex: 1, height: 1, opacity: 0.4 },
  dividerText: { fontFamily: THEME.font.bold, fontSize: 13, marginHorizontal: 12 },
  sectionContext: { fontFamily: THEME.font.regular, fontSize: 13, textAlign: 'center', marginBottom: 20, lineHeight: 18, paddingHorizontal: 4 },

  // VISUAL EVIDENCE
  uploadCardInner: { padding: 12, height: 180 },
  uploadPlaceholder: { flex: 1, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  cameraIcon: { marginBottom: 8 },
  uploadMainText: { fontFamily: THEME.font.bold, fontSize: 13 },
  photoPreviewWrap: { flex: 1, borderRadius: 16, overflow: 'hidden', position: 'relative' },
  photoPreview: { width: '100%', height: '100%' },
  deletePhotoBtn: { position: 'absolute', top: 12, right: 12, zIndex: 10 },

  // CARD CONTAINERS
  formCardInner: { width: '100%' }, 
  inputBlock: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 14, position: 'relative' },
  labelOverlayRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 10, left: 16, right: 16, zIndex: 5 },
  inputLabel: { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: 0.1 },
  fieldTag: { fontFamily: THEME.font.bold, fontSize: 10, opacity: 0.8 },
  cleanInput: { fontFamily: THEME.font.regular, fontSize: 14, padding: 0, marginTop: 4 },
  textAreaMin: { height: 50, textAlignVertical: 'top' },
  textAreaLarge: { height: 90, textAlignVertical: 'top' },
  internalDivider: { height: 1, opacity: 0.3, width: '100%' },
  
  // SUBMIT TRIGGER BUTTON
  actionBtn: { 
    flexDirection: 'row', 
    height: 48, 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 6, 
    marginTop: 4,
    shadowColor: '#1A4D33',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 14, color: '#FFFFFF' }
});
