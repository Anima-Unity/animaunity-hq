import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router'; // ✅ Href ditambahkan di sini bersama router
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={PALETTE.ink} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MY ACCOUNT</Text>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* PROFILE */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>PROFILE</Text>
        </View>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={20} style={styles.menuContainer}>
          <TouchableOpacity 
            style={styles.menuItem} 
            activeOpacity={0.7} 
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/profile/settings/edit' as Href); // ✅ Ditambahkan as Href
            }}
          >
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.teal }]}>
              <Ionicons name="document-text" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Edit Profile</Text>
              <Text style={styles.menuSub}>Update your name, bio, and contact info</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
        </BentoCard>

        {/* APPEARANCE */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>APPEARANCE</Text>
        </View>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={20} style={styles.menuContainer}>
          <View style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.ink }]}>
              <Ionicons name="moon" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Dark Mode</Text>
              <Text style={styles.menuSub}>Switch to a darker color theme</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={(val) => { setDarkMode(val); Haptics.selectionAsync(); }}
              trackColor={{ false: PALETTE.gray, true: PALETTE.purple }}
              thumbColor="#FFFFFF"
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
              <Text style={styles.menuTitle}>Text Size</Text>
              <Text style={styles.menuSub}>Currently: Standard (M)</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
        </BentoCard>

        {/* NOTIFICATIONS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>NOTIFICATIONS</Text>
        </View>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={20} style={styles.menuContainer}>
          <View style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.yellow }]}>
              <Ionicons name="notifications" size={16} color={PALETTE.ink} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Push Notifications</Text>
              <Text style={styles.menuSub}>Rescue alerts, adoptions & vet updates</Text>
            </View>
            <Switch
              value={notifEnabled}
              onValueChange={(val) => { setNotifEnabled(val); Haptics.selectionAsync(); }}
              trackColor={{ false: PALETTE.gray, true: PALETTE.green }}
              thumbColor="#FFFFFF"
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
              <Text style={styles.menuTitle}>Weekly Email Digest</Text>
              <Text style={styles.menuSub}>A summary of your activity & impact</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
        </BentoCard>

        {/* SECURITY */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>SECURITY</Text>
        </View>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={20} style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }}
          >
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.coral }]}>
              <Ionicons name="key-sharp" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Change Password</Text>
              <Text style={styles.menuSub}>Keep your account safe and up to date</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
        </BentoCard>

        {/* DELETE ACCOUNT */}
        <View style={[styles.sectionHeader, { marginTop: 32 }]}>
          <Text style={[styles.sectionTitle, { color: PALETTE.coral }]}>DANGER ZONE</Text>
        </View>
        <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.coral} radius={20} style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
              router.push('/profile/settings/danger-zone' as Href); // ✅ Ditambahkan as Href
            }}
          >
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.coral }]}>
              <Ionicons name="skull" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: PALETTE.coral }]}>Delete Account</Text>
              <Text style={styles.menuSub}>Permanently remove your profile and data</Text>
            </View>
          </TouchableOpacity>
        </BentoCard>

        <View style={{ height: insets.bottom + 40 }} />
      </ScrollView>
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
  scrollContent: { padding: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, marginTop: 16 },
  sectionTitle: { fontFamily: THEME.font.monoBold, color: PALETTE.ink, fontSize: 12, letterSpacing: 1 },
  menuContainer: { padding: 8, marginBottom: 8 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  menuIconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  menuTextWrap: { flex: 1, marginLeft: 16 },
  menuTitle: { fontFamily: THEME.font.bold, fontSize: 12, color: PALETTE.ink, letterSpacing: 0.5, marginBottom: 2 },
  menuSub: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray },
  menuDivider: { height: 1, backgroundColor: PALETTE.ink, opacity: 0.1, marginHorizontal: 12 },
});
