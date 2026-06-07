// src/app/admin/index.tsx
import React, { useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { BentoCard } from '@/components/ui';

// ─── Mock Stats ───────────────────────────────────────────────────────────────
const MOCK_STATS = {
  totalUsers:         128,
  totalShelters:      14,
  totalVets:          37,
  totalReports:       256,
  pendingVets:        5,
  unverifiedShelters: 3,
};

// ─── Types ────────────────────────────────────────────────────────────────────
interface StatCardProps {
  label: string;
  value: number;
  icon: keyof typeof Ionicons.glyphMap;
  accentBg: string;
  accentTxt: string;
  cardBg: string;
  borderColor: string;
  textColor: string;
  textSecondaryColor: string;
  paperBg: string;
  alert?: number;
}

interface MenuItemProps {
  label: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
  accentBg: string;
  accentTxt: string;
  cardBg: string;
  borderColor: string;
  textColor: string;
  textSecondaryColor: string;
  badge?: number;
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  label, value, icon,
  accentBg, accentTxt,
  cardBg, borderColor, textColor, textSecondaryColor, paperBg,
  alert,
}: StatCardProps) {
  return (
    <BentoCard
      bg={cardBg}
      shadowBg={borderColor}
      radius={THEME.border.radius}
      // ✅ DIPERBAIKI: style tidak lagi set width di sini.
      // Lebar dikontrol oleh wrapper View di statsGrid (lihat bawah).
      style={[styles.statCard, { borderWidth: THEME.border.width, borderColor }]}
    >
      <View style={[styles.statIconBox, { backgroundColor: accentBg, borderColor: accentTxt }]}>
        <Ionicons name={icon} size={20} color={accentTxt} />
      </View>
      <Text style={[styles.statValue, { color: textColor }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: textSecondaryColor }]}>{label}</Text>

      {!!alert && alert > 0 && (
        <View style={[styles.alertDot, { backgroundColor: accentTxt }]}>
          <Text style={[styles.alertDotText, { color: cardBg }]}>{alert}</Text>
        </View>
      )}
    </BentoCard>
  );
}

// ─── Menu Item ────────────────────────────────────────────────────────────────
function MenuItem({
  label, description, icon, route,
  accentBg, accentTxt,
  cardBg, borderColor, textColor, textSecondaryColor,
  badge,
}: MenuItemProps) {
  const router = useRouter();

  const handlePress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(route as any);
  }, [router, route]);

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [pressed && styles.cardPressedEffect]}
    >
      <BentoCard
        bg={cardBg}
        shadowBg={borderColor}
        radius={THEME.border.radius}
        style={[styles.menuCard, { borderWidth: THEME.border.width, borderColor }]}
      >
        <View style={[styles.menuIconBox, { backgroundColor: accentBg, borderColor: accentTxt }]}>
          <Ionicons name={icon} size={22} color={accentTxt} />
        </View>

        <View style={styles.menuTextGroup}>
          <Text style={[styles.menuLabel, { color: textColor }]}>{label}</Text>
          <Text style={[styles.menuDescription, { color: textSecondaryColor }]} numberOfLines={1}>
            {description}
          </Text>
        </View>

        <View style={styles.menuRight}>
          {!!badge && badge > 0 && (
            <View style={[styles.menuBadge, { backgroundColor: accentBg, borderColor: accentTxt }]}>
              <Text style={[styles.menuBadgeText, { color: accentTxt }]}>{badge} pending</Text>
            </View>
          )}
          <Ionicons name="chevron-forward-sharp" size={16} color={textSecondaryColor} />
        </View>
      </BentoCard>
    </Pressable>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function AdminIndexScreen() {
  const textColor           = useThemeColor({}, 'text');
  const cardBg              = useThemeColor({}, 'card');
  const borderColor         = useThemeColor({}, 'border');
  const paperBg             = useThemeColor({}, 'background');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');

  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSecondary   = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');

  const textSuccessColor    = useThemeColor({}, 'subtleTextSuccess');
  const textSubtleAccent    = useThemeColor({}, 'subtleTextAccent');
  const textSubtleSecondary = useThemeColor({}, 'subtleTextSecondary');
  const textSubtlePrimary   = useThemeColor({}, 'subtleTextPrimary');

  const sharedCardColors = {
    cardBg, borderColor, textColor, textSecondaryColor,
    paperBg,
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: paperBg }]} edges={['top', 'left', 'right']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* ── HEADER ── */}
        <View style={styles.headerSection}>
          <View style={[styles.headerBadge, { backgroundColor: subtleBgAccent, borderColor: textSubtleAccent }]}>
            <Ionicons name="shield-checkmark-sharp" size={11} color={textSubtleAccent} />
            <Text style={[styles.headerBadgeText, { color: textSubtleAccent }]}>ADMIN CONSOLE</Text>
          </View>
          <Text style={[styles.headerTitle, { color: textColor }]}>
            System{'\n'}Dashboard
          </Text>
          <Text style={[styles.headerSubtitle, { color: textSecondaryColor }]}>
            Kelola seluruh node sistem Anima Unity
          </Text>
        </View>

        {/* ── STATS GRID ── */}
        <Text style={[styles.sectionLabel, { color: textSecondaryColor }]}>SYSTEM METRICS</Text>

        {/*
          ✅ DIPERBAIKI: statsGrid sekarang pakai paddingBottom & paddingRight
          agar hard shadow (yang di-offset ke kanan+bawah) tidak terpotong.
          
          ✅ StatCard dibungkus <View style={styles.statCardWrapper}> supaya
          lebar '47.5%' dikontrol di luar BentoCard — BentoCard tidak perlu
          tahu soal lebar, cukup fill parent.
        */}
        <View style={styles.statsGrid}>
          <View style={styles.statCardWrapper}>
            <StatCard
              label="Total Users" value={MOCK_STATS.totalUsers}
              icon="people-sharp"
              accentBg={subtleBgSecondary} accentTxt={textSubtleSecondary}
              {...sharedCardColors}
            />
          </View>
          <View style={styles.statCardWrapper}>
            <StatCard
              label="Shelters" value={MOCK_STATS.totalShelters}
              icon="home-sharp"
              accentBg={subtleBgSuccess} accentTxt={textSuccessColor}
              alert={MOCK_STATS.unverifiedShelters}
              {...sharedCardColors}
            />
          </View>
          <View style={styles.statCardWrapper}>
            <StatCard
              label="Vets" value={MOCK_STATS.totalVets}
              icon="medkit-sharp"
              accentBg={subtleBgPrimary} accentTxt={textSubtlePrimary}
              alert={MOCK_STATS.pendingVets}
              {...sharedCardColors}
            />
          </View>
          <View style={styles.statCardWrapper}>
            <StatCard
              label="Reports" value={MOCK_STATS.totalReports}
              icon="warning-sharp"
              accentBg={subtleBgAccent} accentTxt={textSubtleAccent}
              {...sharedCardColors}
            />
          </View>
        </View>

        {/* ── MENU ── */}
        <Text style={[styles.sectionLabel, { color: textSecondaryColor }]}>MANAGEMENT NODES</Text>
        <View style={styles.menuList}>
          <MenuItem
            label="Manajemen Pengguna"
            description="Kelola akun, role, dan status user aktif"
            icon="people-sharp"
            route="/admin/manage-users"
            accentBg={subtleBgSecondary} accentTxt={textSubtleSecondary}
            {...sharedCardColors}
          />
          <MenuItem
            label="Manajemen Shelter"
            description="Verifikasi dan kelola data shelter terdaftar"
            icon="home-sharp"
            route="/admin/manage-shelters"
            accentBg={subtleBgSuccess} accentTxt={textSuccessColor}
            badge={MOCK_STATS.unverifiedShelters}
            {...sharedCardColors}
          />
          <MenuItem
            label="Manajemen Dokter Hewan"
            description="Review pengajuan lisensi dan status dokter"
            icon="medkit-sharp"
            route="/admin/manage-vets"
            accentBg={subtleBgPrimary} accentTxt={textSubtlePrimary}
            badge={MOCK_STATS.pendingVets}
            {...sharedCardColors}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingHorizontal: THEME.spacing.md,
    paddingTop: THEME.spacing.lg,
    paddingBottom: 100,
    gap: THEME.spacing.sm,
  },

  // Header
  headerSection: { gap: THEME.spacing.sm, marginBottom: THEME.spacing.md },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1.5,
  },
  headerBadgeText: { fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 0.8 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 36, letterSpacing: -1.5, lineHeight: 38 },
  headerSubtitle: { fontFamily: THEME.font.mono, fontSize: 12 },

  // Section label
  sectionLabel: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    letterSpacing: 1.2,
    marginTop: THEME.spacing.md,
    marginBottom: THEME.spacing.xs,
  },

  // ✅ Stats grid — 2 kolom dengan ruang shadow
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: THEME.spacing.sm,
    // Ruang untuk hard shadow yang offset ke kanan+bawah agar tidak terpotong
    paddingBottom: THEME.shadow.offset,
    paddingRight: THEME.shadow.offset,
  },

  // ✅ Wrapper yang mengontrol lebar kolom — BentoCard cukup fill parent
  statCardWrapper: {
    width: '47.5%',
  },

  // statCard hanya mengontrol padding & internal style, BUKAN lebar
  statCard: {
    padding: THEME.spacing.md,
    gap: 4,
    position: 'relative',
  },

  statIconBox: {
    width: 36,
    height: 36,
    borderRadius: THEME.border.smallRadius,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: THEME.spacing.xs,
  },
  statValue: { fontFamily: THEME.font.bold, fontSize: 28, letterSpacing: -1 },
  statLabel: { fontFamily: THEME.font.mono, fontSize: 11 },
  alertDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  alertDotText: { fontFamily: THEME.font.monoBold, fontSize: 10 },

  // Menu list
  menuList: {
    gap: THEME.spacing.sm,
    // Ruang shadow untuk menu cards juga
    paddingBottom: THEME.shadow.offset,
    paddingRight: THEME.shadow.offset,
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.md,
    gap: THEME.spacing.md,
  },
  cardPressedEffect: { opacity: 0.85, transform: [{ scale: 0.985 }] },
  menuIconBox: {
    width: 44,
    height: 44,
    borderRadius: THEME.border.smallRadius,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextGroup: { flex: 1, gap: 2 },
  menuLabel: { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.3 },
  menuDescription: { fontFamily: THEME.font.mono, fontSize: 11 },
  menuRight: { alignItems: 'flex-end', gap: 4 },
  menuBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1,
  },
  menuBadgeText: { fontFamily: THEME.font.monoBold, fontSize: 9, letterSpacing: 0.3 },
});
