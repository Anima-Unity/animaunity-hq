// apps/mobile/src/app/profile/settings/edit.tsx atau lokasi file EditDossierScreen Anda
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

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  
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
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');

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

  // Micro-interaction Animation Scale Physics (Anti-Crash)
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
    }
  }, [currentUserProfile]);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') setShowDatePicker(false);
    if (selectedDate) {
      const y = selectedDate.getFullYear();
      const m = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const d = String(selectedDate.getDate()).padStart(2, '0');
      setEditForm({ ...editForm, date_of_birth: `${y}-${m}-${d}` });
    }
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
      
      if (msg.includes('conflict') || msg.includes('diubah') || msg.includes('version')) {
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

  const getAlertColor = () => {
    if (alertConfig.type === 'SUCCESS') return successColor;
    if (alertConfig.type === 'CONFLICT') return infoColor;
    return accentColor;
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
        {/* Soft Clean Intro Banner */}
        <View style={[styles.introBanner, { backgroundColor: subtleBgPrimary, borderColor: borderDefault }]}>
          <Ionicons name="information-circle-outline" size={18} color={primaryTint} style={{ marginTop: 1 }} />
          <Text style={[styles.introText, { color: textColor }]}>
            Keep your information up to date. Accurate details ensure seamless coordination across the ecosystem for all rescue, adoption, and medical verification processes.
          </Text>
        </View>

        {/* FULL NAME */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}>
            <Text style={[styles.fieldLabel, { color: textColor }]}>Full Name</Text>
          </View>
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
          <Text style={[styles.helperText, { color: textSecondaryColor }]}>Serves as your primary identifier within the community network.</Text>
        </View>

        {/* BIOGRAPHY */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}>
            <Text style={[styles.fieldLabel, { color: textColor }]}>Biography</Text>
          </View>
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
          <Text style={[styles.helperText, { color: textSecondaryColor }]}>Briefly detail your experience or passion regarding animal welfare.</Text>
        </View>

        {/* Section Context Separator */}
        <View style={styles.sectionDivider}>
          <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
          <Text style={[styles.dividerText, { color: textSecondaryColor }]}>Contact & Location</Text>
          <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
        </View>
        <Text style={[styles.sectionContext, { color: textSecondaryColor }]}>
          Data accuracy in this section is critical to expedite logistics and shelter verification during active assignments.
        </Text>

        {/* PHONE & GENDER GRID */}
        <View style={styles.formGrid}>
          <View style={[styles.fieldGroup, styles.formCol]}>
            <View style={styles.fieldLabelRow}><Text style={[styles.fieldLabel, { color: textColor }]}>Phone Number</Text></View>
            <View style={[styles.inputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
              <TextInput 
                style={[styles.modernInput, { color: textColor }]} 
                keyboardType="phone-pad" 
                value={editForm.phone} 
                onChangeText={(t) => setEditForm({ ...editForm, phone: t })} 
                placeholderTextColor={textSecondaryColor} 
                placeholder="+62..." 
              />
            </View>
          </View>
          
          <View style={[styles.fieldGroup, styles.formCol]}>
            <View style={styles.fieldLabelRow}><Text style={[styles.fieldLabel, { color: textColor }]}>Gender</Text></View>
            <View style={[styles.inputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
              <TextInput 
                style={[styles.modernInput, { color: textColor }]} 
                value={editForm.gender} 
                onChangeText={(t) => setEditForm({ ...editForm, gender: t })} 
                placeholderTextColor={textSecondaryColor} 
                placeholder="Male / Female" 
              />
            </View>
          </View>
        </View>

        {/* CITY & COUNTRY GRID */}
        <View style={styles.formGrid}>
          <View style={[styles.fieldGroup, styles.formCol]}>
            <View style={styles.fieldLabelRow}><Text style={[styles.fieldLabel, { color: textColor }]}>City</Text></View>
            <View style={[styles.inputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
              <TextInput 
                style={[styles.modernInput, { color: textColor }]} 
                value={editForm.city} 
                onChangeText={(t) => setEditForm({ ...editForm, city: t })} 
                placeholderTextColor={textSecondaryColor} 
                placeholder="e.g. Bekasi" 
              />
            </View>
          </View>
          
          <View style={[styles.fieldGroup, styles.formCol]}>
            <View style={styles.fieldLabelRow}><Text style={[styles.fieldLabel, { color: textColor }]}>Country</Text></View>
            <View style={[styles.inputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
              <TextInput 
                style={[styles.modernInput, { color: textColor }]} 
                value={editForm.country} 
                onChangeText={(t) => setEditForm({ ...editForm, country: t })} 
                placeholderTextColor={textSecondaryColor} 
                placeholder="e.g. ID" 
              />
            </View>
          </View>
        </View>

        {/* DATE OF BIRTH */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}><Text style={[styles.fieldLabel, { color: textColor }]}>Date of Birth</Text></View>
          <Pressable 
            style={({ pressed }) => [
              styles.inputWrapper, 
              styles.datePickerBtn, 
              { borderColor: borderDefault, backgroundColor: cardBg },
              pressed && { opacity: 0.8 }
            ]} 
            onPress={() => { Keyboard.dismiss(); setShowDatePicker(true); }}
          >
            <Ionicons name="calendar-outline" size={16} color={editForm.date_of_birth ? primaryTint : textSecondaryColor} />
            <Text style={[styles.modernInput, styles.datePickerText, { color: editForm.date_of_birth ? textColor : textSecondaryColor }]}>
              {editForm.date_of_birth || 'Select date'}
            </Text>
          </Pressable>
          <Text style={[styles.helperText, { color: textSecondaryColor }]}>Required for legal age verification in accordance with animal adoption protocols.</Text>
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
            style={({ pressed }) => [styles.iosDateConfirmBtn, { backgroundColor: subtleBgPrimary }, pressed && { opacity: 0.8 }]} 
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

      {/* ================= PREMIUM MODERN STYLE ALERT MODAL ================= */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={alertConfig.visible}
        onRequestClose={() => setAlertConfig(prev => ({ ...prev, visible: false }))}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            
            <View style={[styles.modalHeaderRow, { borderBottomColor: borderDefault }]}>
              <Text style={[styles.modalSysTag, { color: getAlertColor() }]}>
                {alertConfig.type === 'SUCCESS' ? 'Notification' : 'System Alert'}
              </Text>
              <Text style={[styles.modalTimeTag, { color: textSecondaryColor }]}>Live Logs</Text>
            </View>

            <Text style={[styles.modalTitle, { color: textColor }]}>{alertConfig.title}</Text>
            <Text style={[styles.modalMessage, { color: textSecondaryColor }]}>{alertConfig.message}</Text>

            <Pressable 
              style={({ pressed }) => [styles.modalActionBtn, { backgroundColor: primaryTint }, pressed && { opacity: 0.9 }]} 
              onPress={alertConfig.onConfirm}
            >
              <Text style={styles.modalActionText}>Got it</Text>
              <Ionicons name="chevron-forward-outline" size={14} color="#FFFFFF" />
            </Pressable>
            
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 24, // Konsistensi acuan grid horizontal utama 24px
    paddingTop: 8, 
    paddingBottom: 16, 
    borderBottomWidth: 1, 
  },
  backBtn: { 
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 6,
  },
  headerTitleWrap: { 
    flex: 1, 
  },
  sysTag: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    letterSpacing: -0.1, 
    marginBottom: 2, 
    textTransform: 'uppercase',
  },
  headerTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 22, 
    letterSpacing: -0.4, 
  },
  formScrollContent: { 
    paddingHorizontal: 24, // Selaras sempurna hulu ke hilir
    paddingTop: 20, 
  },
  
  introBanner: { 
    flexDirection: 'row', 
    gap: 10, 
    padding: 14, 
    borderRadius: THEME.border.radius - 8, 
    borderWidth: 1, 
    marginBottom: 24, 
  },
  introText: { 
    flex: 1, 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    lineHeight: 18, 
  },
  helperText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 11, 
    marginTop: 6, 
    marginLeft: 2, 
    lineHeight: 15, 
  },
  sectionDivider: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 14, 
    marginBottom: 6, 
  },
  dividerLine: { 
    flex: 1, 
    height: 1, 
    opacity: 0.3,
  },
  dividerText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    letterSpacing: -0.1,
    marginHorizontal: 12, 
  },
  sectionContext: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    textAlign: 'center', 
    marginBottom: 20, 
    paddingHorizontal: 16, 
    lineHeight: 18, 
  },

  formGrid: { 
    flexDirection: 'row', 
    gap: 12,
  },
  formCol: { 
    flex: 1,
  },
  fieldGroup: { 
    marginBottom: 18,
  },
  fieldLabelRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 8, 
  },
  fieldLabel: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    letterSpacing: -0.1,
  },
  inputWrapper: { 
    borderWidth: 1, 
    borderRadius: THEME.border.smallRadius, 
    paddingHorizontal: 14, 
    height: 46, 
    justifyContent: 'center', 
  },
  textAreaWrapper: { 
    height: 100, 
    justifyContent: 'flex-start', 
    paddingVertical: 12, 
  },
  modernInput: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    padding: 0, 
    margin: 0, 
  },
  modernTextArea: { 
    flex: 1, 
    textAlignVertical: 'top', 
  },
  datePickerBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10, 
  },
  datePickerText: { 
    flex: 1, 
  },
  iosDateConfirmBtn: { 
    alignItems: 'center', 
    paddingVertical: 12, 
    marginBottom: 15, 
    borderRadius: 10, 
  },
  iosDateConfirmText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
  },
  actionBtn: { 
    borderRadius: THEME.border.radius - 8, 
    height: 48, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 16, 
    marginBottom: 16, 
  },
  actionBtnInner: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8,
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    color: '#FFFFFF', 
  },

  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0, 0, 0, 0.4)', 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 24,
  },
  modalContent: { 
    width: '100%', 
    borderRadius: THEME.border.radius, 
    padding: 20, 
    borderWidth: 1, 
    shadowColor: '#000000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.04, 
    shadowRadius: 12, 
    elevation: 4,
  },
  modalHeaderRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 14, 
    borderBottomWidth: 1, 
    paddingBottom: 10,
  },
  modalSysTag: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    textTransform: 'uppercase',
  },
  modalTimeTag: { 
    fontFamily: THEME.font.regular, 
    fontSize: 11, 
  },
  modalTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 16, 
    letterSpacing: -0.2, 
    marginBottom: 6,
  },
  modalMessage: { 
    fontFamily: THEME.font.regular, 
    fontSize: 13, 
    lineHeight: 18, 
    marginBottom: 20, 
  },
  modalActionBtn: { 
    flexDirection: 'row', 
    height: 44, 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 6,
  },
  modalActionText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    color: '#FFFFFF', 
  },
});
