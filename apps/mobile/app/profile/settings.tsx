import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Switch,
  Modal,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import DateTimePicker from '@react-native-community/datetimepicker';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';

// IMPORT STORE
import { useProfileStore } from '@/store/useProfileStore';

export default function SettingsScreen() {
  // ─── STATE KONTROL UI PREFS ───────────────────────────────────
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // ─── STATE ZUSTAND PROFILE ────────────────────────────────────
  const currentUserProfile = useProfileStore((state) => state.currentUserProfile);
  const updateProfile      = useProfileStore((state) => state.updateProfile);
  const deactivateAccount  = useProfileStore((state) => state.deactivateAccount);
  const isLoading          = useProfileStore((state) => state.isLoading);

  // ─── STATE MODAL EDIT DOSSIER ─────────────────────────────────
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    bio: '',
    phone: '',
    gender: '',
    date_of_birth: '',
    city: '',
    country: '',
  });

  // ─── STATE DATE PICKER ────────────────────────────────────────
  const [showDatePicker, setShowDatePicker] = useState(false);

  // ─── STATE MODAL DEAKTIVASI ───────────────────────────────────
  const [isDangerModalVisible, setDangerModalVisible] = useState(false);
  const [passwordConfirm, setPasswordConfirm] = useState('');

  // ─── HANDLERS ─────────────────────────────────────────────────
  const openEditModal = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (currentUserProfile) {
      setEditForm({
        name: currentUserProfile.name || '',
        bio: currentUserProfile.bio || '',
        phone: currentUserProfile.phone || '',
        gender: currentUserProfile.gender || '',
        date_of_birth: currentUserProfile.date_of_birth || '',
        city: currentUserProfile.city || '',
        country: currentUserProfile.country || '',
      });
    }
    setEditModalVisible(true);
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    
    if (selectedDate) {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate.getDate()).padStart(2, '0');
      const formattedDate = `${year}-${month}-${day}`;
      
      setEditForm({ ...editForm, date_of_birth: formattedDate });
    }
  };

  const handleSaveProfile = async () => {
    Haptics.selectionAsync();
    try {
      await updateProfile({
        ...editForm,
        dateOfBirth: editForm.date_of_birth,
        profile_version: currentUserProfile?.profile_version || 0, 
      });
      
      setEditModalVisible(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('SYS_UPDATE', 'Dossier records synchronized successfully.');
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errorMsg = error.message.toLowerCase();
      
      if (errorMsg.includes('conflict') || errorMsg.includes('diubah') || errorMsg.includes('version')) {
        Alert.alert(
          'HTTP 409 // DATA CONFLICT', 
          'Data telah diubah oleh perangkat lain. Silakan muat ulang profil Anda.'
        );
      } else {
        Alert.alert('UPDATE FAILED', error.message);
      }
    }
  };

  const handleDeactivate = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    if (!passwordConfirm) {
      Alert.alert('ERROR', 'Authorization password is required to terminate account.');
      return;
    }

    try {
      await deactivateAccount(passwordConfirm);
      setDangerModalVisible(false);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('TERMINATION_FAILED', error.message);
    }
  };

  const handleBack = () => {
    Haptics.selectionAsync();
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={PALETTE.ink} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>SYS_CONFIG // USER_PREFS</Text>
          <Text style={styles.headerTitle}>SETTINGS</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* === SECTION: IDENTITY RECORDS === */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>IDENTITY_RECORDS</Text>
        </View>

        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={20} style={styles.menuContainer}>
          <TouchableOpacity 
            style={styles.menuItem} 
            activeOpacity={0.7} 
            onPress={openEditModal}
          >
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.teal }]}>
              <Ionicons name="document-text" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>EDIT_DOSSIER</Text>
              <Text style={styles.menuSub}>Modify personal identification data</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
        </BentoCard>

        {/* === SECTION: INTERFACE CONFIGURATION === */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>INTERFACE_MODS</Text>
        </View>
        
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={20} style={styles.menuContainer}>
          <View style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.ink }]}>
              <Ionicons name="moon" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>DARK_PROTOCOL</Text>
              <Text style={styles.menuSub}>Toggle system dark theme</Text>
            </View>
            <Switch 
              value={darkMode} 
              onValueChange={(val) => { setDarkMode(val); Haptics.selectionAsync(); }} 
              trackColor={{ false: PALETTE.gray, true: PALETTE.purple }}
              thumbColor={'#FFFFFF'}
            />
          </View>
          <View style={styles.menuDivider} />
          <TouchableOpacity 
            style={styles.menuItem} 
            activeOpacity={0.7} 
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          >
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.teal }]}>
              <Ionicons name="text" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>DISPLAY_TYPOGRAPHY</Text>
              <Text style={styles.menuSub}>Font Scale: Standard (M)</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
        </BentoCard>

        {/* === SECTION: NOTIFICATIONS & PRIVACY === */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ALERT_SYSTEM</Text>
        </View>
        
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={20} style={styles.menuContainer}>
          <View style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.yellow }]}>
              <Ionicons name="notifications" size={16} color={PALETTE.ink} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>PUSH_NOTIFICATIONS</Text>
              <Text style={styles.menuSub}>Missions, alerts, and vet updates</Text>
            </View>
            <Switch 
              value={notifEnabled} 
              onValueChange={(val) => { setNotifEnabled(val); Haptics.selectionAsync(); }} 
              trackColor={{ false: PALETTE.gray, true: PALETTE.green }}
              thumbColor={'#FFFFFF'}
            />
          </View>
          <View style={styles.menuDivider} />
          <TouchableOpacity 
            style={styles.menuItem} 
            activeOpacity={0.7} 
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          >
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.paper, borderWidth: 1, borderColor: PALETTE.ink }]}>
              <Ionicons name="mail" size={16} color={PALETTE.ink} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>EMAIL_DIGEST</Text>
              <Text style={styles.menuSub}>Receive weekly performance logs</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
        </BentoCard>

        {/* === SECTION: ACCOUNT SECURITY === */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>SECURITY_MATRIX</Text>
        </View>

        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={20} style={styles.menuContainer}>
          <TouchableOpacity 
            style={styles.menuItem} 
            activeOpacity={0.7} 
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          >
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.coral }]}>
              <Ionicons name="key-sharp" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>ACCESS_PASSWORD</Text>
              <Text style={styles.menuSub}>Update authorization credentials</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
        </BentoCard>

        {/* === SECTION: DANGER ZONE === */}
        <View style={[styles.sectionHeader, { marginTop: 32 }]}>
          <Text style={[styles.sectionTitle, { color: PALETTE.coral }]}>DANGER_ZONE</Text>
        </View>

        <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.coral} radius={20} style={styles.menuContainer}>
          <TouchableOpacity 
            style={styles.menuItem} 
            activeOpacity={0.7} 
            onPress={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
              setDangerModalVisible(true);
            }}
          >
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.coral }]}>
              <Ionicons name="skull" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: PALETTE.coral }]}>TERMINATE_ACCOUNT</Text>
              <Text style={styles.menuSub}>Execute soft-delete protocol</Text>
            </View>
          </TouchableOpacity>
        </BentoCard>

      </ScrollView>

      {/* ================= MODAL: EDIT DOSSIER (BRUTALIST FORM) ================= */}
      <Modal visible={isEditModalVisible} animationType="slide" transparent={true}>
        <KeyboardAvoidingView 
          style={styles.modalOverlay} 
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>// UPDATE_DOSSIER</Text>
              <TouchableOpacity onPress={() => setEditModalVisible(false)} style={styles.closeBtn}>
                <Ionicons name="close" size={24} color={PALETTE.ink} />
              </TouchableOpacity>
            </View>
            
            <ScrollView showsVerticalScrollIndicator={false} style={styles.formScroll}>
              <Text style={styles.inputLabel}>FULL_NAME</Text>
              <TextInput style={styles.brutalistInput} value={editForm.name} onChangeText={(t) => setEditForm({...editForm, name: t})} />

              <Text style={styles.inputLabel}>BIOGRAPHY</Text>
              <TextInput style={[styles.brutalistInput, { height: 80, textAlignVertical: 'top' }]} multiline value={editForm.bio} onChangeText={(t) => setEditForm({...editForm, bio: t})} />

              <View style={styles.formGrid}>
                <View style={styles.formCol}>
                  <Text style={styles.inputLabel}>PHONE_LINK</Text>
                  <TextInput style={styles.brutalistInput} keyboardType="phone-pad" value={editForm.phone} onChangeText={(t) => setEditForm({...editForm, phone: t})} />
                </View>
                <View style={styles.formCol}>
                  <Text style={styles.inputLabel}>GENDER</Text>
                  <TextInput style={styles.brutalistInput} placeholder="male/female" value={editForm.gender} onChangeText={(t) => setEditForm({...editForm, gender: t})} />
                </View>
              </View>

              <View style={styles.formGrid}>
                <View style={styles.formCol}>
                  <Text style={styles.inputLabel}>CITY_LOC</Text>
                  <TextInput style={styles.brutalistInput} value={editForm.city} onChangeText={(t) => setEditForm({...editForm, city: t})} />
                </View>
                <View style={styles.formCol}>
                  <Text style={styles.inputLabel}>COUNTRY</Text>
                  <TextInput style={styles.brutalistInput} value={editForm.country} onChangeText={(t) => setEditForm({...editForm, country: t})} />
                </View>
              </View>

              <Text style={styles.inputLabel}>D.O.B (DATE OF BIRTH)</Text>
              <TouchableOpacity 
                style={[styles.brutalistInput, { justifyContent: 'center', height: 48 }]} 
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={{ 
                  fontFamily: THEME.font.mono, 
                  fontSize: 14,
                  color: editForm.date_of_birth ? PALETTE.ink : PALETTE.gray 
                }}>
                  {editForm.date_of_birth || 'SELECT_DATE...'}
                </Text>
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  value={editForm.date_of_birth ? new Date(editForm.date_of_birth) : new Date()}
                  mode="date"
                  display="default"
                  maximumDate={new Date()}
                  onChange={handleDateChange}
                />
              )}
              
              {Platform.OS === 'ios' && showDatePicker && (
                <TouchableOpacity 
                  style={styles.iosDateConfirmBtn}
                  onPress={() => setShowDatePicker(false)}
                >
                  <Text style={styles.iosDateConfirmText}>CONFIRM_DATE</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity 
                style={styles.actionBtn} 
                onPress={handleSaveProfile} 
                disabled={isLoading}
              >
                {isLoading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.actionBtnText}>SYNC_RECORDS</Text>}
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* ================= MODAL: DANGER ZONE (SOFT DELETE) ================= */}
      <Modal visible={isDangerModalVisible} animationType="fade" transparent={true}>
        <KeyboardAvoidingView style={styles.modalOverlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={[styles.modalContent, { borderColor: PALETTE.coral, borderWidth: 4 }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: PALETTE.coral }]}>!!! SYSTEM_WARNING !!!</Text>
              <TouchableOpacity onPress={() => setDangerModalVisible(false)} style={styles.closeBtn}>
                <Ionicons name="close" size={24} color={PALETTE.coral} />
              </TouchableOpacity>
            </View>

            <Text style={styles.warningText}>
              Menginisiasi protokol "Soft Delete" akan membekukan identitas Anda di sistem. Masukkan kata sandi akses untuk melanjutkan terminasi.
            </Text>

            <Text style={styles.inputLabel}>AUTHORIZATION_PASSWORD</Text>
            <TextInput 
              style={[styles.brutalistInput, { borderColor: PALETTE.coral }]} 
              secureTextEntry 
              value={passwordConfirm} 
              onChangeText={setPasswordConfirm} 
            />

            <TouchableOpacity 
              style={[styles.actionBtn, { backgroundColor: PALETTE.coral }]} 
              onPress={handleDeactivate} 
              disabled={isLoading}
            >
              {isLoading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.actionBtnText}>EXECUTE_TERMINATION</Text>}
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 },
  backBtn: { padding: 8, marginRight: 8, marginLeft: -8 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.coral, letterSpacing: 1, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink, letterSpacing: -0.5 },
  scrollContent: { padding: 16, paddingBottom: 60 },
  
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, marginTop: 16 },
  sectionTitle: { fontFamily: THEME.font.monoBold, color: PALETTE.ink, fontSize: 12, letterSpacing: 1 },
  
  menuContainer: { padding: 8, marginBottom: 8 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  menuIconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  menuTextWrap: { flex: 1, marginLeft: 16 },
  menuTitle: { fontFamily: THEME.font.bold, fontSize: 12, color: PALETTE.ink, letterSpacing: 0.5, marginBottom: 2 },
  menuSub: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray },
  menuDivider: { height: 1, backgroundColor: PALETTE.ink, opacity: 0.1, marginHorizontal: 12 },

  // --- STYLES FOR MODALS & BRUTALIST FORMS ---
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', padding: 16 },
  modalContent: { backgroundColor: PALETTE.paper, borderWidth: 3, borderColor: PALETTE.ink, padding: 20, maxHeight: '85%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontFamily: THEME.font.monoBold, fontSize: 16, color: PALETTE.ink, letterSpacing: 1 },
  closeBtn: { padding: 4 },
  formScroll: { paddingBottom: 20 },
  formGrid: { flexDirection: 'row', gap: 12 },
  formCol: { flex: 1 },
  
  inputLabel: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginBottom: 8, marginTop: 12 },
  brutalistInput: { 
    backgroundColor: '#FFFFFF', 
    borderWidth: 2, 
    borderColor: PALETTE.ink, 
    fontFamily: THEME.font.mono, 
    fontSize: 14, 
    padding: 12, 
    color: PALETTE.ink 
  },
  
  actionBtn: { 
    backgroundColor: PALETTE.ink, 
    padding: 16, 
    alignItems: 'center', 
    marginTop: 24, 
    borderWidth: 2, 
    borderColor: PALETTE.ink 
  },
  actionBtnText: { fontFamily: THEME.font.bold, color: '#FFFFFF', letterSpacing: 2 },
  
  warningText: { fontFamily: THEME.font.regular, fontSize: 13, color: PALETTE.ink, marginBottom: 16, lineHeight: 20 },
  
  iosDateConfirmBtn: { backgroundColor: PALETTE.teal, padding: 12, alignItems: 'center', marginTop: 4, borderWidth: 2, borderColor: PALETTE.ink },
  iosDateConfirmText: { fontFamily: THEME.font.bold, color: '#FFFFFF' }
});
