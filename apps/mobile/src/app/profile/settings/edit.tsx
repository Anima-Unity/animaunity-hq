import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Platform,
  Keyboard,
  Alert,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import DateTimePicker from '@react-native-community/datetimepicker';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { useProfileStore } from '@/store/useProfileStore';

export default function EditDossierScreen() {
  const insets = useSafeAreaInsets();
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  
  const currentUserProfile = useProfileStore((state) => state.currentUserProfile);
  const updateProfile      = useProfileStore((state) => state.updateProfile);
  const isLoading          = useProfileStore((state) => state.isLoading);

  const [editForm, setEditForm] = useState({
    name: '', bio: '', phone: '', gender: '', date_of_birth: '', city: '', country: '',
  });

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
      Alert.alert('SYS_UPDATE', 'Dossier records synchronized successfully.', [
        { text: 'OK', onPress: () => router.back() } 
      ]);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const msg = error.message.toLowerCase();
      if (msg.includes('conflict') || msg.includes('diubah') || msg.includes('version')) {
        Alert.alert('HTTP 409 // DATA CONFLICT', 'Data conflict detected. Please reload your profile.');
      } else {
        Alert.alert('UPDATE FAILED', error.message);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={PALETTE.ink} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>IDENTITY</Text>
          <Text style={styles.headerTitle}>UPDATE_PROFILE</Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={true} 
        contentContainerStyle={[
          styles.formScrollContent, 
          { 
            flexGrow: 1, 
            paddingBottom: insets.bottom + keyboardHeight + 40 
          }
        ]}
      >
        {/* COPYWRITE: Main Form Description */}
        <View style={styles.introBanner}>
          <Ionicons name="information-circle" size={16} color={PALETTE.teal} style={{ marginTop: 2 }} />
          <Text style={styles.introText}>
            Ensure identity records are properly synchronized. Accurate data facilitates seamless coordination within the Anima Unity ecosystem for both adoption and rescue protocols.
          </Text>
        </View>

        {/* FULL NAME */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}>
            <Text style={styles.fieldLabel}>FULL_NAME</Text>
            <Text style={styles.fieldTag}>STRING</Text>
          </View>
          <View style={styles.inputWrapper}>
            <TextInput style={styles.modernInput} value={editForm.name} onChangeText={(t) => setEditForm({ ...editForm, name: t })} placeholderTextColor={PALETTE.gray} placeholder="Enter full name..." returnKeyType="next" />
          </View>
          <Text style={styles.helperText}>Serves as your primary identifier within the community network.</Text>
        </View>

        {/* BIOGRAPHY */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}>
            <Text style={styles.fieldLabel}>BIOGRAPHY</Text>
            <Text style={styles.fieldTag}>TEXT</Text>
          </View>
          <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
            <TextInput style={[styles.modernInput, styles.modernTextArea]} multiline numberOfLines={4} value={editForm.bio} onChangeText={(t) => setEditForm({ ...editForm, bio: t })} placeholderTextColor={PALETTE.gray} placeholder="Write a short bio..." textAlignVertical="top" />
          </View>
          <Text style={styles.helperText}>Briefly detail your experience or focus regarding animal welfare.</Text>
        </View>

        {/* COPYWRITE: Separator / Section Context */}
        <View style={styles.sectionDivider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>CONTACT & LOCATION DATA</Text>
          <View style={styles.dividerLine} />
        </View>
        <Text style={styles.sectionContext}>Data accuracy in this section is critical to expedite logistics and verification during the adoption process.</Text>

        {/* PHONE & GENDER */}
        <View style={styles.formGrid}>
          <View style={[styles.fieldGroup, styles.formCol]}>
            <View style={styles.fieldLabelRow}><Text style={styles.fieldLabel}>PHONE_LINK</Text><Text style={styles.fieldTag}>TEL</Text></View>
            <View style={styles.inputWrapper}><TextInput style={styles.modernInput} keyboardType="phone-pad" value={editForm.phone} onChangeText={(t) => setEditForm({ ...editForm, phone: t })} placeholderTextColor={PALETTE.gray} placeholder="+62..." /></View>
          </View>
          <View style={[styles.fieldGroup, styles.formCol]}>
            <View style={styles.fieldLabelRow}><Text style={styles.fieldLabel}>GENDER</Text><Text style={styles.fieldTag}>ENUM</Text></View>
            <View style={styles.inputWrapper}><TextInput style={styles.modernInput} value={editForm.gender} onChangeText={(t) => setEditForm({ ...editForm, gender: t })} placeholderTextColor={PALETTE.gray} placeholder="male / female" /></View>
          </View>
        </View>

        {/* CITY & COUNTRY */}
        <View style={styles.formGrid}>
          <View style={[styles.fieldGroup, styles.formCol]}>
            <View style={styles.fieldLabelRow}><Text style={styles.fieldLabel}>CITY_LOC</Text><Text style={styles.fieldTag}>GEO</Text></View>
            <View style={styles.inputWrapper}><TextInput style={styles.modernInput} value={editForm.city} onChangeText={(t) => setEditForm({ ...editForm, city: t })} placeholderTextColor={PALETTE.gray} placeholder="Jakarta..." /></View>
          </View>
          <View style={[styles.fieldGroup, styles.formCol]}>
            <View style={styles.fieldLabelRow}><Text style={styles.fieldLabel}>COUNTRY</Text><Text style={styles.fieldTag}>GEO</Text></View>
            <View style={styles.inputWrapper}><TextInput style={styles.modernInput} value={editForm.country} onChangeText={(t) => setEditForm({ ...editForm, country: t })} placeholderTextColor={PALETTE.gray} placeholder="ID..." /></View>
          </View>
        </View>

        {/* DATE OF BIRTH */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}><Text style={styles.fieldLabel}>DATE_OF_BIRTH</Text><Text style={styles.fieldTag}>DATE</Text></View>
          <TouchableOpacity style={[styles.inputWrapper, styles.datePickerBtn]} onPress={() => { Keyboard.dismiss(); setShowDatePicker(true); }} activeOpacity={0.7}>
            <Ionicons name="calendar-outline" size={14} color={editForm.date_of_birth ? PALETTE.teal : PALETTE.gray} />
            <Text style={[styles.modernInput, styles.datePickerText, { color: editForm.date_of_birth ? PALETTE.ink : PALETTE.gray }]}>{editForm.date_of_birth || 'SELECT_DATE...'}</Text>
          </TouchableOpacity>
          <Text style={styles.helperText}>Required for legal age verification in accordance with animal adoption prerequisites.</Text>
        </View>

        {showDatePicker && (<DateTimePicker value={editForm.date_of_birth ? new Date(editForm.date_of_birth) : new Date()} mode="date" display={Platform.OS === 'ios' ? 'spinner' : 'default'} maximumDate={new Date()} onChange={handleDateChange} />)}
        {Platform.OS === 'ios' && showDatePicker && (<TouchableOpacity style={styles.iosDateConfirmBtn} onPress={() => setShowDatePicker(false)}><Text style={styles.iosDateConfirmText}>CONFIRM_DATE</Text></TouchableOpacity>)}

        {/* SUBMIT BUTTON */}
        <TouchableOpacity style={styles.actionBtn} onPress={handleSaveProfile} disabled={isLoading} activeOpacity={0.85}>
          {isLoading ? (<ActivityIndicator color="#FFFFFF" size="small" />) : (<View style={styles.actionBtnInner}><Text style={styles.actionBtnText}>SYNC_RECORDS</Text><Ionicons name="arrow-forward" size={14} color="#FFFFFF" /></View>)}
        </TouchableOpacity>
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: PALETTE.ink + '08' },
  backBtn: { padding: 8, marginRight: 8, marginLeft: -8 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.coral, letterSpacing: 1, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink, letterSpacing: -0.5 },
  formScrollContent: { padding: 20 },
  
  /* NEW COPYWRITE STYLES */
  introBanner: { flexDirection: 'row', gap: 10, backgroundColor: PALETTE.teal + '15', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: PALETTE.teal + '30', marginBottom: 24 },
  introText: { flex: 1, fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, lineHeight: 16, letterSpacing: 0.2 },
  helperText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, marginTop: 6, marginLeft: 4, letterSpacing: 0.3, lineHeight: 14 },
  sectionDivider: { flexDirection: 'row', alignItems: 'center', marginTop: 12, marginBottom: 8 },
  dividerLine: { flex: 1, height: 1, backgroundColor: PALETTE.ink + '15' },
  dividerText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.ink + '60', letterSpacing: 1.5, marginHorizontal: 10 },
  sectionContext: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.gray, textAlign: 'center', marginBottom: 20, paddingHorizontal: 10, lineHeight: 16 },

  formGrid: { flexDirection: 'row', gap: 12 },
  formCol: { flex: 1 },
  fieldGroup: { marginBottom: 20 },
  fieldLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  fieldLabel: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 1 },
  fieldTag: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.teal, borderWidth: 1, borderColor: PALETTE.teal + '40', paddingHorizontal: 5, paddingVertical: 1, borderRadius: 3, letterSpacing: 0.5 },
  inputWrapper: { borderWidth: 1.5, borderColor: PALETTE.ink + '15', borderRadius: 12, backgroundColor: PALETTE.ink + '04', paddingHorizontal: 14, height: 48, justifyContent: 'center' },
  textAreaWrapper: { height: 100, justifyContent: 'flex-start', paddingVertical: 10 },
  modernInput: { fontFamily: THEME.font.bold, fontSize: 13, color: PALETTE.ink, padding: 0, margin: 0, paddingTop: Platform.OS === 'android' ? 0 : 0 },
  modernTextArea: { flex: 1, textAlignVertical: 'top' },
  datePickerBtn: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  datePickerText: { flex: 1 },
  iosDateConfirmBtn: { alignItems: 'center', paddingVertical: 12, marginBottom: 15, borderRadius: 10, backgroundColor: PALETTE.teal + '15' },
  iosDateConfirmText: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.teal, letterSpacing: 1 },
  actionBtn: { backgroundColor: PALETTE.ink, borderRadius: 14, height: 52, justifyContent: 'center', alignItems: 'center', marginTop: 16, marginBottom: 16 },
  actionBtnInner: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  actionBtnText: { fontFamily: THEME.font.monoBold, fontSize: 12, color: '#FFFFFF', letterSpacing: 1.5 },
});
