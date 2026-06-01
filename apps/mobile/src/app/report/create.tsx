import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

export default function CreateReportScreen() {
  const router = useRouter();
  
  // State Payload sesuai skema DB reports
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    reporter_name: '',
    reporter_contact: '',
    location_address: '',
    description: '',
  });

  return (
    <SafeAreaView style={styles.container}>
      
      {/* ================= HEADER: LIGHT HUD ================= */}
      <View style={styles.header}>
        <View style={styles.backBtnWrap}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={12} onPress={() => router.back()} style={styles.iconCard}>
            <Ionicons name="arrow-back" size={20} color={PALETTE.ink} />
          </BentoCard>
        </View>
        
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MOD_01 // DISPATCH_UNIT</Text>
          <Text style={styles.headerTitle}>INCIDENT_ENTRY</Text>
        </View>

        <View style={styles.backBtnWrap}>
           <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={12} style={styles.iconCard}>
            <Ionicons name="help-circle-outline" size={20} color={PALETTE.ink} />
          </BentoCard>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= SECTION: VISUAL EVIDENCE ================= */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionLabel}>VISUAL_EVIDENCE // SCANNER</Text>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={24} style={styles.uploadCard}>
            {photoUri ? (
              <View style={styles.photoPreviewWrap}>
                <Image source={{ uri: photoUri }} style={styles.photoPreview} />
                <TouchableOpacity style={styles.deletePhotoBtn} onPress={() => setPhotoUri(null)}>
                  <Ionicons name="close-circle" size={24} color={PALETTE.coral} />
                </TouchableOpacity>
                <View style={styles.imgStatusOverlay}>
                  <Text style={styles.imgStatusText}>IMG_SRC: EXTERNAL_CAM_01</Text>
                </View>
              </View>
            ) : (
              <TouchableOpacity 
                style={styles.uploadPlaceholder} 
                onPress={() => setPhotoUri('https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=500&q=80')}
              >
                <View style={styles.uploadIconBox}>
                  <Ionicons name="camera" size={32} color={PALETTE.ink} />
                </View>
                <Text style={styles.uploadMainText}>INITIALIZE_IMAGING_PROTOCOL</Text>
                <Text style={styles.uploadSubText}>TAP TO CAPTURE VISUAL DATA</Text>
              </TouchableOpacity>
            )}
          </BentoCard>
        </View>

        {/* ================= SECTION: GEO COORDINATES ================= */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionLabel}>GEO_COORDINATES // SATELLITE_LOCK</Text>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={20} style={styles.locationCard}>
            <View style={styles.locHeader}>
              <View style={styles.locIconBox}>
                <Ionicons name="navigate" size={18} color={PALETTE.teal} />
              </View>
              <View style={styles.locInfo}>
                <Text style={styles.locLabelText}>FIXED_COORDINATES</Text>
                <Text style={styles.locValueText}>LAT: -6.2415 // LNG: 106.9924</Text>
              </View>
              <View style={styles.signalBadge}>
                <View style={styles.signalDot} />
                <Text style={styles.signalText}>LOCKED</Text>
              </View>
            </View>
            
            <View style={styles.cardDivider} />
            
            <TouchableOpacity style={styles.locActionBtn}>
              <Ionicons name="refresh" size={14} color={PALETTE.ink} />
              <Text style={styles.locActionText}>REFRESH_SATELLITE_SIGNAL</Text>
            </TouchableOpacity>
          </BentoCard>
        </View>

        {/* ================= SECTION: INCIDENT DATA ================= */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionLabel}>INCIDENT_DETAILS // DATA_INPUT</Text>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={24} style={styles.formCard}>
            
            {/* Input: Reporter Name */}
            <View style={styles.inputGroup}>
              <View style={styles.inputLabelRow}>
                <Text style={styles.inputLabel}>REPORTER_IDENTITY</Text>
                <Text style={styles.requiredMark}>[ REQ ]</Text>
              </View>
              <TextInput 
                style={styles.textInput} 
                placeholder="INPUT_NAME_HERE..." 
                placeholderTextColor={PALETTE.gray}
                onChangeText={(t) => setFormData({...formData, reporter_name: t})}
              />
            </View>

            <View style={styles.cardDivider} />

            {/* Input: Contact */}
            <View style={styles.inputGroup}>
              <View style={styles.inputLabelRow}>
                <Text style={styles.inputLabel}>CONTACT_INTERFACE</Text>
                <Text style={styles.requiredMark}>[ REQ ]</Text>
              </View>
              <TextInput 
                style={styles.textInput} 
                placeholder="PHONE_OR_COMM_LINK..." 
                placeholderTextColor={PALETTE.gray}
                keyboardType="phone-pad"
                onChangeText={(t) => setFormData({...formData, reporter_contact: t})}
              />
            </View>

            <View style={styles.cardDivider} />

            {/* Input: Address */}
            <View style={styles.inputGroup}>
              <View style={styles.inputLabelRow}>
                <Text style={styles.inputLabel}>DEPLOYMENT_ADDRESS</Text>
                <Text style={styles.requiredMark}>[ REQ ]</Text>
              </View>
              <TextInput 
                style={[styles.textInput, styles.textAreaMin]} 
                multiline 
                placeholder="STREET_DATA_&_LANDMARKS..." 
                placeholderTextColor={PALETTE.gray}
                onChangeText={(t) => setFormData({...formData, location_address: t})}
              />
            </View>

            <View style={styles.cardDivider} />

            {/* Input: Description */}
            <View style={styles.inputGroup}>
              <View style={styles.inputLabelRow}>
                <Text style={styles.inputLabel}>SITUATION_LOG</Text>
                <Text style={styles.requiredMark}>[ REQ ]</Text>
              </View>
              <TextInput 
                style={[styles.textInput, styles.textAreaLarge]} 
                multiline 
                placeholder="DESCRIBE_INCIDENT_STATUS..." 
                placeholderTextColor={PALETTE.gray}
                onChangeText={(t) => setFormData({...formData, description: t})}
              />
            </View>

          </BentoCard>
        </View>

        {/* ================= SUBMIT ACTION ================= */}
        <View style={styles.submitWrap}>
          <BentoCard bg={PALETTE.coral} shadowBg={PALETTE.ink} radius={20} onPress={() => console.log('Submit', formData)} style={styles.submitBtn}>
            <Text style={styles.submitText}>EXECUTE_REPORT_PROTOCOL</Text>
            <Ionicons name="chevron-forward" size={18} color="#FFFFFF" />
          </BentoCard>
          <Text style={styles.footerNote}>SENDER_IP: 192.168.1.XX // AUTH_KEY: ANIMA_SEC_DEPL</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES: LIGHT HUD ARCHITECTURE
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 60 },

  // --- HEADER ---
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 },
  backBtnWrap: { width: 44, height: 44 },
  iconCard: { width: '100%', height: '100%', padding: 0, justifyContent: 'center', alignItems: 'center' },
  headerTitleWrap: { flex: 1, alignItems: 'center' },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.coral, letterSpacing: 1.5, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, textTransform: 'uppercase' },

  // --- SECTION RULES ---
  sectionWrap: { marginBottom: 24 },
  sectionLabel: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginBottom: 12, letterSpacing: 1 },

  // --- UPLOAD PANEL ---
  uploadCard: { padding: 12, minHeight: 180 },
  uploadPlaceholder: { flex: 1, borderStyle: 'dashed', borderWidth: 2, borderColor: PALETTE.ink, borderRadius: 16, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.02)' },
  uploadIconBox: { width: 56, height: 56, borderRadius: 12, backgroundColor: PALETTE.paper, borderWidth: 1, borderColor: PALETTE.ink, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  uploadMainText: { fontFamily: THEME.font.bold, fontSize: 11, color: PALETTE.ink, letterSpacing: 0.5 },
  uploadSubText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, marginTop: 4, letterSpacing: 1 },
  photoPreviewWrap: { flex: 1, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: PALETTE.ink },
  photoPreview: { width: '100%', height: '100%' },
  deletePhotoBtn: { position: 'absolute', top: 12, right: 12, zIndex: 10 },
  imgStatusOverlay: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: 'rgba(0,0,0,0.6)', paddingVertical: 4, alignItems: 'center' },
  imgStatusText: { fontFamily: THEME.font.monoBold, fontSize: 7, color: '#FFF', letterSpacing: 1 },

  // --- LOCATION PANEL ---
  locationCard: { padding: 16 },
  locHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  locIconBox: { width: 36, height: 36, borderRadius: 10, borderWidth: 1, borderColor: PALETTE.ink, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  locInfo: { flex: 1 },
  locLabelText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, marginBottom: 2 },
  locValueText: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.ink, letterSpacing: 0.5 },
  signalBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: PALETTE.paper, borderWidth: 1, borderColor: PALETTE.ink, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  signalDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: PALETTE.green, marginRight: 4 },
  signalText: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.ink },
  locActionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 8 },
  locActionText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.ink, marginLeft: 8, letterSpacing: 1 },

  // --- FORM PANEL ---
  formCard: { padding: 20 },
  inputGroup: { width: '100%' },
  inputLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  inputLabel: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 0.5 },
  requiredMark: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.coral },
  textInput: { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink, padding: 0 },
  textAreaMin: { height: 50, textAlignVertical: 'top' },
  textAreaLarge: { height: 100, textAlignVertical: 'top' },
  cardDivider: { height: 1, backgroundColor: PALETTE.ink, opacity: 0.1, marginVertical: 16 },

  // --- SUBMIT ---
  submitWrap: { marginTop: 8, alignItems: 'center' },
  submitBtn: { flexDirection: 'row', padding: 20, width: '100%', justifyContent: 'center', alignItems: 'center' },
  submitText: { fontFamily: THEME.font.bold, fontSize: 13, color: '#FFFFFF', letterSpacing: 1, marginRight: 12 },
  footerNote: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.gray, marginTop: 12, letterSpacing: 1 }
});
