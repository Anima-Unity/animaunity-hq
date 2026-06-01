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

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

export default function CreateReportScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  // State untuk menampung tinggi keyboard aktif
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    reporter_name: 'hjj',
    reporter_contact: '',
    location_address: '',
    description: '',
  });

  // LISTEN KEYBOARD EVENTS (Sama seperti di EditDossierScreen)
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
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color={PALETTE.ink} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MOD_01 // DISPATCH_UNIT</Text>
          <Text style={styles.headerTitle}>INCIDENT_ENTRY</Text>
        </View>
      </View>

      {/* ================= SCROLLABLE CONTENT ================= */}
      <ScrollView 
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false} 
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'} // iOS handle secara native, Android via keyboardHeight
        contentContainerStyle={[
          styles.scrollContent,
          {
            flexGrow: 1,
            // Ditambahkan keyboardHeight + ekstra space agar tombol bisa di-scroll melewati batas keyboard
            paddingBottom: insets.bottom + keyboardHeight + 50
          }
        ]}
      >
        
        {/* ================= VISUAL EVIDENCE ================= */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionLabel}>VISUAL_EVIDENCE // SCANNER</Text>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={32} style={styles.uploadCard}>
            {photoUri ? (
              <View style={styles.photoPreviewWrap}>
                <Image source={{ uri: photoUri }} style={styles.photoPreview} />
                <TouchableOpacity style={styles.deletePhotoBtn} onPress={() => setPhotoUri(null)} activeOpacity={0.7}>
                  <Ionicons name="close-circle" size={24} color={PALETTE.coral} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity 
                style={styles.uploadPlaceholder} 
                onPress={() => setPhotoUri('https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=500&q=80')}
                activeOpacity={0.7}
              >
                <Ionicons name="camera" size={28} color={PALETTE.ink} style={styles.cameraIcon} />
                <Text style={styles.uploadMainText}>INITIALIZE_IMAGING_PROTOCOL</Text>
              </TouchableOpacity>
            )}
          </BentoCard>
        </View>

        {/* SECTION DIVIDER & CONTEXT */}
        <View style={styles.sectionDivider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>CRITICAL REPORT DATA</Text>
          <View style={styles.dividerLine} />
        </View>
        <Text style={styles.sectionContext}>
          Data accuracy in this section is critical to expedite logistics and verification during the rescue and dispatch process.
        </Text>

        {/* ================= INCIDENT DETAILS SINGLE CARD ================= */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionLabel}>INCIDENT_DETAILS // DATA_INPUT</Text>
          
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={32} style={styles.formCard}>
            
            {/* Input: Reporter Name */}
            <View style={styles.inputBlock}>
              <View style={styles.labelOverlayRow}>
                <Text style={styles.inputLabel}>REPORTER_IDENTITY</Text>
                <Text style={styles.fieldTag}>REQ</Text>
              </View>
              <TextInput 
                style={styles.brutalistInput} 
                placeholder="Input reporter name..." 
                placeholderTextColor={PALETTE.gray}
                value={formData.reporter_name}
                onChangeText={(t) => setFormData({...formData, reporter_name: t})}
                returnKeyType="next"
              />
            </View>

            <View style={styles.internalDivider} />

            {/* Input: Contact Interface */}
            <View style={styles.inputBlock}>
              <View style={styles.labelOverlayRow}>
                <Text style={styles.inputLabel}>CONTACT_INTERFACE</Text>
                <Text style={styles.fieldTag}>TEL</Text>
              </View>
              <TextInput 
                style={styles.brutalistInput} 
                placeholder="+62..." 
                placeholderTextColor={PALETTE.gray}
                keyboardType="phone-pad"
                value={formData.reporter_contact}
                onChangeText={(t) => setFormData({...formData, reporter_contact: t})}
                returnKeyType="next"
              />
            </View>

            <View style={styles.internalDivider} />

            {/* Input: Deployment Address */}
            <View style={styles.inputBlock}>
              <View style={styles.labelOverlayRow}>
                <Text style={styles.inputLabel}>DEPLOYMENT_ADDRESS</Text>
                <Text style={styles.fieldTag}>GEO</Text>
              </View>
              <TextInput 
                style={[styles.brutalistInput, styles.textAreaMin]} 
                placeholder="Street details & landmarks..." 
                placeholderTextColor={PALETTE.gray}
                multiline
                value={formData.location_address}
                onChangeText={(t) => setFormData({...formData, location_address: t})}
              />
            </View>

            <View style={styles.internalDivider} />

            {/* Input: Situation Log */}
            <View style={styles.inputBlock}>
              <View style={styles.labelOverlayRow}>
                <Text style={styles.inputLabel}>SITUATION_LOG</Text>
                <Text style={styles.fieldTag}>TEXT</Text>
              </View>
              <TextInput 
                style={[styles.brutalistInput, styles.textAreaLarge]} 
                placeholder="Describe incident status..." 
                placeholderTextColor={PALETTE.gray}
                multiline
                value={formData.description}
                onChangeText={(t) => setFormData({...formData, description: t})}
              />
            </View>
          </BentoCard>
          
          <Text style={styles.helperText}>
            Serves as the primary operational parameters for emergency deployment teams.
          </Text>
        </View>

        {/* ================= ACTION BUTTON ================= */}
        <TouchableOpacity style={styles.actionBtn} onPress={() => console.log('Submit', formData)} activeOpacity={0.85}>
          <Text style={styles.actionBtnText}>EXECUTE_REPORT_PROTOCOL</Text>
          <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
        </TouchableOpacity>
        
        <Text style={styles.footerNote}>SENDER_IP: 192.168.1.XX // AUTH_KEY: ANIMA_SEC_DEPL</Text>
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12 },
  backBtn: { padding: 8, marginRight: 8, marginLeft: -8 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.coral, letterSpacing: 1, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, color: PALETTE.ink, textTransform: 'uppercase' },

  // PADDING UTAMA
  scrollContent: { paddingHorizontal: 20, paddingTop: 20 }, 
  
  sectionWrap: { marginBottom: 24 },
  sectionLabel: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginBottom: 12, letterSpacing: 1 },
  
  // COPYWRITE STYLES
  helperText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, marginTop: 8, marginLeft: 4, letterSpacing: 0.3, lineHeight: 14 },
  sectionDivider: { flexDirection: 'row', alignItems: 'center', marginTop: 12, marginBottom: 8 },
  dividerLine: { flex: 1, height: 1, backgroundColor: PALETTE.ink + '15' },
  dividerText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.ink + '60', letterSpacing: 1.5, marginHorizontal: 10 },
  sectionContext: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.gray, textAlign: 'center', marginBottom: 20, paddingHorizontal: 10, lineHeight: 16 },

  // VISUAL EVIDENCE
  uploadCard: { padding: 12, height: 210 },
  uploadPlaceholder: { flex: 1, borderStyle: 'dashed', borderWidth: 2, borderColor: '#D3D3D3', borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  cameraIcon: { marginBottom: 16 },
  uploadMainText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, letterSpacing: 0.5 },
  photoPreviewWrap: { flex: 1, borderRadius: 24, overflow: 'hidden' },
  photoPreview: { width: '100%', height: '100%' },
  deletePhotoBtn: { position: 'absolute', top: 12, right: 12 },

  // MONOLITHIC INPUT CONTAINER
  formCard: { paddingVertical: 4, paddingHorizontal: 0, paddingBottom: 0 }, 
  inputBlock: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 16, position: 'relative' },
  labelOverlayRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 12, left: 16, right: 16, zIndex: 5 },
  inputLabel: { fontFamily: THEME.font.monoBold, fontSize: 9, color: '#A0A0A0', letterSpacing: 0.8 },
  fieldTag: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.teal, letterSpacing: 0.5 },
  brutalistInput: { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink, padding: 0, marginTop: 8 },
  textAreaMin: { height: 60, textAlignVertical: 'top' },
  textAreaLarge: { height: 110, textAlignVertical: 'top' },
  internalDivider: { height: 1, backgroundColor: PALETTE.ink + '15' },
  
  // SUBMIT
  actionBtn: { flexDirection: 'row', backgroundColor: PALETTE.ink, borderRadius: 14, height: 52, justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 8 },
  actionBtnText: { fontFamily: THEME.font.monoBold, fontSize: 12, color: '#FFFFFF', letterSpacing: 1.5 },
  footerNote: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.gray, marginTop: 16, textAlign: 'center', letterSpacing: 1 }
});
