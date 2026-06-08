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
import { useAdminAudit, AuditLog } from '@/features/admin/hooks/useAdminAudit';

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
  cardBg, borderColor, textColor, textSecondaryColor,
  alert,
}: StatCardProps) {
  return (
    <BentoCard
      bg={cardBg}
      shadowBg={borderColor}
      radius={THEME.border.radius}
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
  const { logs, isConnected } = useAdminAudit();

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
          <View style={styles.headerBadgesRow}>
            <View style={[styles.headerBadge, { backgroundColor: subtleBgAccent, borderColor: textSubtleAccent }]}>
              <Ionicons name="shield-checkmark-sharp" size={11} color={textSubtleAccent} />
              <Text style={[styles.headerBadgeText, { color: textSubtleAccent }]}>ADMIN CONSOLE</Text>
            </View>

            {/* Indikator Status Koneksi Live Streaming */}
            <View style={[
              styles.statusBadge, 
              { 
                backgroundColor: isConnected ? subtleBgSuccess : subtleBgAccent, 
                borderColor: isConnected ? textSuccessColor : textSubtleAccent 
              }
            ]}>
              <View style={[
                styles.pulseDot, 
                { backgroundColor: isConnected ? textSuccessColor : textSubtleAccent }
              ]} />
              <Text style={[
                styles.statusBadgeText, 
                { color: isConnected ? textSuccessColor : textSubtleAccent }
              ]}>
                {isConnected ? 'LIVE MONITOR' : 'OFFLINE'}
              </Text>
            </View>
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

        {/* ── REAL-TIME AUDIT STREAM TICKER (BRUTALIST VERSION) ── */}
        <Text style={[styles.sectionLabel, { color: textSecondaryColor }]}>LIVE SECURITY FEED</Text>
        
        {logs.length === 0 ? (
          <BentoCard
            bg={cardBg}
            shadowBg={borderColor}
            radius={THEME.border.radius}
            style={[styles.tickerCard, { borderWidth: THEME.border.width, borderColor, borderStyle: 'dashed' }]}
          >
            <Text style={[styles.emptyTickerText, { color: textSecondaryColor }]}>
              &gt;_ Menunggu aktivitas jaringan internal sistem...
            </Text>
          </BentoCard>
        ) : (
          <View style={styles.tickerContainer}>
            {logs.slice(0, 5).map((item: AuditLog) => {
              const isFailure = item.action.includes('FAIL');
              const isAuth = item.action.includes('LOGIN') || item.action.includes('LOGOUT');
              
              let actionBg = subtleBgSecondary;
              let actionTxt = textSubtleSecondary;
              
              if (isFailure) {
                actionBg = '#FF3366'; // Merah Pop Brutalist Elektrik
                actionTxt = '#000000';
              } else if (isAuth) {
                actionBg = '#CCFF00'; // Kuning Neon
                actionTxt = '#000000';
              }

              return (
                <BentoCard
                  key={item.id}
                  bg={cardBg}
                  shadowBg={borderColor}
                  radius={THEME.border.smallRadius}
                  style={[
                    styles.brutalistLogCard, 
                    { 
                      borderWidth: THEME.border.width, 
                      borderColor,
                      borderLeftWidth: THEME.border.width * 2,
                      borderLeftColor: isFailure ? '#FF3366' : '#CCFF00'
                    }
                  ]}
                >
                  <View style={styles.logHeaderRow}>
                    <View style={[styles.actionBadge, { backgroundColor: actionBg, borderColor }]}>
                      <Text style={styles.actionBadgeText}>{item.action}</Text>
                    </View>
                    
                    <Text style={[styles.logTime, { color: textSecondaryColor }]}>
                      {`${String(item.createdAt[3]).padStart(2, '0')}:${String(item.createdAt[4]).padStart(2, '0')}:${String(item.createdAt[5]).padStart(2, '0')}`}
                    </Text>
                  </View>

                  <View style={styles.logBody}>
                    <Text style={[styles.logEntity, { color: textColor }]}>
                      Target: <Text style={styles.monoText}>{item.entityId || item.ipAddress || 'SYSTEM'}</Text>
                    </Text>
                    {item.details && (
                      <Text style={[styles.logDetailText, { color: textSecondaryColor }]}>
                        &gt; {item.details}
                      </Text>
                    )}
                  </View>
                </BentoCard>
              );
            })}
          </View>
        )}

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
  headerBadgesRow: { flexDirection: 'row', gap: THEME.spacing.xs, alignItems: 'center' },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1.5,
  },
  headerBadgeText: { fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 0.8 },
  
  // Status Badge
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1.5,
  },
  statusBadgeText: { fontFamily: THEME.font.monoBold, fontSize: 9, letterSpacing: 0.5 },
  pulseDot: { width: 6, height: 6, borderRadius: 3 },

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

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: THEME.spacing.sm,
    paddingBottom: THEME.shadow.offset,
    paddingRight: THEME.shadow.offset,
  },
  statCardWrapper: { width: '47.5%' },
  statCard: { padding: THEME.spacing.md, gap: 4, position: 'relative' },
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

  // Ticker Live Security Feed Styles (Brutalist Mode)
  tickerCard: {
    padding: THEME.spacing.md,
    minHeight: 85,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: THEME.spacing.md,
  },
  emptyTickerText: { 
    fontFamily: THEME.font.mono, 
    fontSize: 12, 
    fontWeight: '600' 
  },
  tickerContainer: { 
    gap: THEME.spacing.sm,
    paddingBottom: THEME.shadow.offset,
    paddingRight: THEME.shadow.offset,
  },
  brutalistLogCard: {
    padding: THEME.spacing.sm,
    gap: THEME.spacing.xs,
  },
  logHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingBottom: 4,
    marginBottom: 2,
  },
  actionBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1.5,
    borderRadius: 2,
  },
  actionBadgeText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    textTransform: 'uppercase',
  },
  logTime: {
    fontFamily: THEME.font.mono,
    fontSize: 10,
  },
  logBody: {
    gap: 2,
  },
  logEntity: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  monoText: {
    fontFamily: THEME.font.mono,
    fontWeight: 'normal',
  },
  logDetailText: {
    fontFamily: THEME.font.mono,
    fontSize: 11,
  },
});
