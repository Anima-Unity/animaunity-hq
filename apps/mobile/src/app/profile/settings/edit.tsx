// apps/mobile/src/app/profile/settings/edit.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  ActivityIndicator,
  Platform,
  Keyboard,
  Modal,
  Animated,
  FlatList,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import DateTimePicker from '@react-native-community/datetimepicker';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useProfileStore } from '@/store/useProfileStore';

interface AlertConfig {
  visible: boolean;
  type: 'SUCCESS' | 'CONFLICT' | 'ERROR';
  title: string;
  message: string;
  onConfirm?: () => void;
}

type PickerType = 'gender' | 'city' | 'country' | null;

// ENTERPRISE SELECTION DATA SOURCE
const GENDER_OPTIONS = ['Male', 'Female'];
const CITY_OPTIONS = ['Bekasi', 'Jakarta', 'Bandung', 'Surabaya', 'Tangerang', 'Depok', 'Bogor'];
const COUNTRY_OPTIONS = ['Indonesia', 'Malaysia', 'Singapore', 'Thailand', 'Philippines'];

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  
  // Dynamic Selector State Modules
  const [activePicker, setActivePicker] = useState<PickerType>(null);
  const [phoneInput, setPhoneInput] = useState('');

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const infoColor           = useThemeColor({}, 'info');         // Cool Blue

  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');

  const [alertConfig, setAlertConfig] = useState<AlertConfig>({
    visible: false,
    type: 'SUCCESS',
    title: '',
    message: '',
  });
  
  const currentUserProfile = useProfileStore((state) => state.currentUserProfile);
  const updateProfile      = useProfileStore((state) => state.updateProfile);
  const isLoading          = useProfileStore((state) => state.isLoading);

  const [editForm, setEditForm] = useState({
    name: '', bio: '', phone: '', gender: '', date_of_birth: '', city: '', country: '',
  });

  const backScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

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

  useEffect(() => {
    if (currentUserProfile) {
      setEditForm({
        name: currentUserProfile.name || '', bio: currentUserProfile.bio || '',
        phone: currentUserProfile.phone || '', gender: currentUserProfile.gender || '',
        date_of_birth: currentUserProfile.date_of_birth || '', city: currentUserProfile.city || '', country: currentUserProfile.country || '',
      });

      // Kupas awalan +62 untuk visual input client saat inisialisasi data
      if (currentUserProfile.phone?.startsWith('+62')) {
        setPhoneInput(currentUserProfile.phone.replace('+62', ''));
      } else {
        setPhoneInput(currentUserProfile.phone || '');
      }
    }
  }, [currentUserProfile]);

  // ===========================================================================
  // SANITIZATION GUARD BARRIER (Anti-Redundant +6262 & Leading Zero Strip)
  // ===========================================================================
  const handlePhoneChange = (text: string) => {
    let cleaned = text.replace(/[^0-9]/g, ''); // Ambil karakter numerik saja

    // Cegah duplikasi jika user mengetik 62 manual setelah +62 konstan
    if (cleaned.startsWith('62')) {
      cleaned = cleaned.slice(2);
    } 
    // Pangkas angka 0 di depan jika user terbiasa mengetik format lokal (0812...)
    else if (cleaned.startsWith('0')) {
      cleaned = cleaned.slice(1);
    }

    setPhoneInput(cleaned);
    setEditForm(prev => ({ ...prev, phone: cleaned ? `+62${cleaned}` : '' }));
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') setShowDatePicker(false);
    if (selectedDate) {
      const y = selectedDate.getFullYear();
      const m = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const d = String(selectedDate.getDate()).padStart(2, '0');
      setEditForm({ ...editForm, date_of_birth: `${y}-${m}-${d}` });
    }
  };

  const handleSelectOption = (value: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (activePicker === 'gender') setEditForm({ ...editForm, gender: value });
    if (activePicker === 'city') setEditForm({ ...editForm, city: value });
    if (activePicker === 'country') setEditForm({ ...editForm, country: value });
    setActivePicker(null);
  };

  const getPickerOptions = () => {
    if (activePicker === 'gender') return GENDER_OPTIONS;
    if (activePicker === 'city') return CITY_OPTIONS;
    if (activePicker === 'country') return COUNTRY_OPTIONS;
    return [];
  };

  const handleSaveProfile = async () => {
    Haptics.selectionAsync();
    Keyboard.dismiss();
    try {
      await updateProfile({
        ...editForm,
        dateOfBirth: editForm.date_of_birth,
        profile_version: currentUserProfile?.profile_version || 0,
      });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      setAlertConfig({
        visible: true,
        type: 'SUCCESS',
        title: 'Profile Updated',
        message: 'Your profile changes have been successfully synchronized across the network.',
        onConfirm: () => {
          setAlertConfig(prev => ({ ...prev, visible: false }));
          router.back();
        }
      });
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const msg = error.message ? error.message.toLowerCase() : '';
      
      if (msg.includes('conflict') || msg.includes('version')) {
        setAlertConfig({
          visible: true,
          type: 'CONFLICT',
          title: 'Sync Conflict',
          message: 'A newer profile state exists on the server. Please reload your profile data to prevent overwriting.',
          onConfirm: () => setAlertConfig(prev => ({ ...prev, visible: false }))
        });
      } else {
        setAlertConfig({
          visible: true,
          type: 'ERROR',
          title: 'Update Failed',
          message: error.message || 'An unexpected server protocol error occurred during sync.',
          onConfirm: () => setAlertConfig(prev => ({ ...prev, visible: false }))
        });
      }
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER SECTION ================= */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <Animated.View style={{ transform: [{ scale: backScale }] }}>
          <Pressable 
            onPressIn={() => createPressAnimation(backScale, 0.92).start()}
            onPressOut={() => createPressAnimation(backScale, 1).start()}
            onPress={() => router.back()} 
            style={styles.backBtn}
            hitSlop={12}
          >
            <Ionicons name="arrow-back" size={24} color={textColor} />
          </Pressable>
        </Animated.View>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Account Settings</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Edit Profile</Text>
        </View>
      </View>

      {/* ================= FORM CONTENT ================= */}
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={true} 
        contentContainerStyle={[
          styles.formScrollContent, 
          { paddingBottom: insets.bottom + keyboardHeight + 40 }
        ]}
      >
        <View style={[styles.introBanner, { backgroundColor: subtleBgPrimary, borderColor: borderDefault }]}>
          <Ionicons name="information-circle-outline" size={18} color={primaryTint} style={{ marginTop: 1 }} />
          <Text style={[styles.introText, { color: textColor }]}>
            Keep your information up to date. Accurate details ensure seamless coordination across the ecosystem for all rescue, adoption, and medical verification processes.
          </Text>
        </View>

        {/* FULL NAME */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: textColor }]}>Full Name</Text>
          <View style={[styles.inputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
            <TextInput 
              style={[styles.modernInput, { color: textColor }]} 
              value={editForm.name} 
              onChangeText={(t) => setEditForm({ ...editForm, name: t })} 
              placeholderTextColor={textSecondaryColor} 
              placeholder="Enter your full name" 
              returnKeyType="next" 
            />
          </View>
        </View>

        {/* BIOGRAPHY */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: textColor }]}>Biography</Text>
          <View style={[styles.inputWrapper, styles.textAreaWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
            <TextInput 
              style={[styles.modernInput, styles.modernTextArea, { color: textColor }]} 
              multiline 
              numberOfLines={4} 
              value={editForm.bio} 
              onChangeText={(t) => setEditForm({ ...editForm, bio: t })} 
              placeholderTextColor={textSecondaryColor} 
              placeholder="Write a short bio about yourself..." 
              textAlignVertical="top" 
            />
          </View>
        </View>

        {/* Section Context Separator */}
        <View style={styles.sectionDivider}>
          <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
          <Text style={[styles.dividerText, { color: textSecondaryColor }]}>Contact & Logistics</Text>
          <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
        </View>

        {/* PHONE (LOCKED CODES) & GENDER SELECTION SPLIT ROW */}
        <View style={styles.formGrid}>
          <View style={[styles.fieldGroup, styles.formCol]}>
            <Text style={[styles.fieldLabel, { color: textColor }]}>Phone Number</Text>
            <View style={[styles.inputWrapper, styles.phoneInputContainer, { borderColor: borderDefault, backgroundColor: cardBg }]}>
              <View style={[styles.phonePrefixBlock, { borderRightColor: borderDefault + '40' }]}>
                <Text style={[styles.phonePrefixText, { color: textColor }]}>+62</Text>
              </View>
              <TextInput 
                style={[styles.modernInput, styles.phoneInputCell, { color: textColor }]} 
                keyboardType="number-pad" 
                value={phoneInput} 
                onChangeText={handlePhoneChange} 
                placeholderTextColor={textSecondaryColor} 
                placeholder="8123456..." 
              />
            </View>
          </View>
          
          <View style={[styles.fieldGroup, styles.formCol]}>
            <Text style={[styles.fieldLabel, { color: textColor }]}>Gender</Text>
            <Pressable 
              style={({ pressed }) => [styles.inputWrapper, styles.selectorBtn, { borderColor: borderDefault, backgroundColor: cardBg }, pressed && { opacity: 0.8 }]} 
              onPress={() => { Keyboard.dismiss(); setActivePicker('gender'); }}
            >
              <Text style={[styles.modernInput, { color: editForm.gender ? textColor : textSecondaryColor }]} numberOfLines={1}>
                {editForm.gender || 'Select Gender'}
              </Text>
              <Ionicons name="chevron-down-outline" size={14} color={textSecondaryColor} />
            </Pressable>
          </View>
        </View>

        {/* CITY & COUNTRY AUTOMATED SELECTOR ROW */}
        <View style={styles.formGrid}>
          <View style={[styles.fieldGroup, styles.formCol]}>
            <Text style={[styles.fieldLabel, { color: textColor }]}>City Location</Text>
            <Pressable 
              style={({ pressed }) => [styles.inputWrapper, styles.selectorBtn, { borderColor: borderDefault, backgroundColor: cardBg }, pressed && { opacity: 0.8 }]} 
              onPress={() => { Keyboard.dismiss(); setActivePicker('city'); }}
            >
              <Text style={[styles.modernInput, { color: editForm.city ? textColor : textSecondaryColor }]} numberOfLines={1}>
                {editForm.city || 'Select City'}
              </Text>
              <Ionicons name="location-outline" size={14} color={textSecondaryColor} />
            </Pressable>
          </View>
          
          <View style={[styles.fieldGroup, styles.formCol]}>
            <Text style={[styles.fieldLabel, { color: textColor }]}>Country</Text>
            <Pressable 
              style={({ pressed }) => [styles.inputWrapper, styles.selectorBtn, { borderColor: borderDefault, backgroundColor: cardBg }, pressed && { opacity: 0.8 }]} 
              onPress={() => { Keyboard.dismiss(); setActivePicker('country'); }}
            >
              <Text style={[styles.modernInput, { color: editForm.country ? textColor : textSecondaryColor }]} numberOfLines={1}>
                {editForm.country || 'Select Country'}
              </Text>
              <Ionicons name="globe-outline" size={14} color={textSecondaryColor} />
            </Pressable>
          </View>
        </View>

        {/* DATE OF BIRTH */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: textColor }]}>Date of Birth</Text>
          <Pressable 
            style={({ pressed }) => [styles.inputWrapper, styles.selectorBtn, { borderColor: borderDefault, backgroundColor: cardBg }, pressed && { opacity: 0.8 }]} 
            onPress={() => { Keyboard.dismiss(); setShowDatePicker(true); }}
          >
            <Text style={[styles.modernInput, { color: editForm.date_of_birth ? textColor : textSecondaryColor }]}>
              {editForm.date_of_birth || 'Select Birth Date'}
            </Text>
            <Ionicons name="calendar-outline" size={14} color={textSecondaryColor} />
          </Pressable>
        </View>

        {showDatePicker && (
          <DateTimePicker 
            value={editForm.date_of_birth ? new Date(editForm.date_of_birth) : new Date()} 
            mode="date" 
            display={Platform.OS === 'ios' ? 'spinner' : 'default'} 
            maximumDate={new Date()} 
            onChange={handleDateChange} 
          />
        )}
        
        {Platform.OS === 'ios' && showDatePicker && (
          <Pressable 
            style={styles.iosDateConfirmBtn} 
            onPress={() => setShowDatePicker(false)}
          >
            <Text style={[styles.iosDateConfirmText, { color: primaryTint }]}>Confirm Date</Text>
          </Pressable>
        )}

        {/* SUBMIT SAVING ACTION BUTTON */}
        <Pressable 
          style={({ pressed }) => [styles.actionBtn, { backgroundColor: primaryTint }, pressed && { opacity: 0.9 }]} 
          onPress={handleSaveProfile} 
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <View style={styles.actionBtnInner}>
              <Text style={styles.actionBtnText}>Save Changes</Text>
              <Ionicons name="arrow-forward-outline" size={14} color="#FFFFFF" />
            </View>
          )}
        </Pressable>
        
      </ScrollView>

      {/* ================= MODAL MATRIX SELECTION DATA SHEET ================= */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={activePicker !== null}
        onRequestClose={() => setActivePicker(null)}
      >
        <View style={styles.sheetOverlay}>
          <Pressable style={styles.sheetDismissArea} onPress={() => setActivePicker(null)} />
          <View style={[styles.sheetContent, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <View style={styles.sheetHeaderRow}>
              <Text style={[styles.sheetTitle, { color: textColor }]}>
                Select {activePicker ? activePicker.charAt(0).toUpperCase() + activePicker.slice(1) : ''}
              </Text>
              <Pressable onPress={() => setActivePicker(null)} hitSlop={8}>
                <Ionicons name="close-circle-outline" size={20} color={textSecondaryColor} />
              </Pressable>
            </View>
            
            <FlatList
              data={getPickerOptions()}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <Pressable
                  style={({ pressed }) => [styles.sheetItemBtn, { borderBottomColor: borderDefault + '20' }, pressed && { backgroundColor: borderDefault + '15' }]}
                  onPress={() => handleSelectOption(item)}
                >
                  <Text style={[styles.sheetItemText, { color: textColor }]}>{item}</Text>
                  <Ionicons name="chevron-forward-outline" size={14} color={borderDefault} />
                </Pressable>
              )}
              contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
            />
          </View>
        </View>
      </Modal>

      {/* ================= PREMIUM MODERN STYLE ALERT MODAL ================= */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={alertConfig.visible}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <View style={[styles.modalHeaderRow, { borderBottomColor: borderDefault }]}>
              <Text style={[styles.modalSysTag, { color: successColor }]}>
                System Notification
              </Text>
            </View>
            <Text style={[styles.modalTitle, { color: textColor }]}>{alertConfig.title}</Text>
            <Text style={[styles.modalMessage, { color: textSecondaryColor }]}>{alertConfig.message}</Text>
            <Pressable style={[styles.modalActionBtn, { backgroundColor: primaryTint }]} onPress={alertConfig.onConfirm}>
              <Text style={styles.modalActionText}>Got it</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16, borderBottomWidth: 1 },
  backBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'flex-start', marginRight: 6 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: -0.1, marginBottom: 2, textTransform: 'uppercase' },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, letterSpacing: -0.4 },
  formScrollContent: { paddingHorizontal: 24, paddingTop: 20 },
  introBanner: { flexDirection: 'row', gap: 10, padding: 14, borderRadius: THEME.border.radius - 8, borderWidth: 1, marginBottom: 24 },
  introText: { flex: 1, fontFamily: THEME.font.regular, fontSize: 12, lineHeight: 18 },
  sectionDivider: { flexDirection: 'row', alignItems: 'center', marginTop: 14, marginBottom: 16 },
  dividerLine: { flex: 1, height: 1, opacity: 0.3 },
  dividerText: { fontFamily: THEME.font.bold, fontSize: 13, letterSpacing: -0.1, marginHorizontal: 12 },
  formGrid: { flexDirection: 'row', gap: 12 },
  formCol: { flex: 1 },
  fieldGroup: { marginBottom: 18 },
  fieldLabel: { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: -0.1, marginBottom: 8 },
  inputWrapper: { borderWidth: 1, borderRadius: THEME.border.smallRadius, paddingHorizontal: 14, height: 46, justifyContent: 'center' },
  textAreaWrapper: { height: 100, justifyContent: 'flex-start', paddingVertical: 12 },
  modernInput: { fontFamily: THEME.font.bold, fontSize: 13, padding: 0, margin: 0 },
  modernTextArea: { flex: 1, textAlignVertical: 'top' },
  
  // Custom Phone Lock Prefix Styles
  phoneInputContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 0 },
  phonePrefixBlock: { width: 46, height: '100%', justifyContent: 'center', alignItems: 'center', borderRightWidth: 1 },
  phonePrefixText: { fontFamily: THEME.font.bold, fontSize: 13 },
  phoneInputCell: { flex: 1, height: '100%', paddingHorizontal: 12 },

  // Selector Trigger Button Styles
  selectorBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  iosDateConfirmBtn: { alignItems: 'center', paddingVertical: 12, marginBottom: 15, borderRadius: 10, backgroundColor: 'rgba(0,0,0,0.05)' },
  iosDateConfirmText: { fontFamily: THEME.font.bold, fontSize: 13 },
  actionBtn: { borderRadius: THEME.border.radius - 8, height: 48, justifyContent: 'center', alignItems: 'center', marginTop: 16, marginBottom: 16 },
  actionBtnInner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 14, color: '#FFFFFF' },

  // Selection Bottom Sheet Overlay Matrix
  sheetOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'flex-end' },
  sheetDismissArea: { flex: 1 },
  sheetContent: { width: '100%', borderTopLeftRadius: THEME.border.radius, borderTopRightRadius: THEME.border.radius, padding: 24, borderTopWidth: 1 },
  sheetHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sheetTitle: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2 },
  sheetItemBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 1 },
  sheetItemText: { fontFamily: THEME.font.bold, fontSize: 14 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.4)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  modalContent: { width: '100%', borderRadius: THEME.border.radius, padding: 20, borderWidth: 1 },
  modalHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, borderBottomWidth: 1, paddingBottom: 10 },
  modalSysTag: { fontFamily: THEME.font.bold, fontSize: 11, textTransform: 'uppercase' },
  modalTitle: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2, marginBottom: 6 },
  modalMessage: { fontFamily: THEME.font.regular, fontSize: 13, lineHeight: 18, marginBottom: 20 },
  modalActionBtn: { height: 44, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  modalActionText: { fontFamily: THEME.font.bold, fontSize: 13, color: '#FFFFFF' },
});
