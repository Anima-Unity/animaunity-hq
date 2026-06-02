import React from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';

const { width: SW } = Dimensions.get('window');

interface QuickAccessItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  themeKey: 'accent' | 'info' | 'primary' | 'success' | 'text' | 'secondary';
  route: string;
}

const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
  {
    id: 'report',
    title: 'Report Incident',
    subtitle: 'File a case',
    description: 'Report animal abuse, abandonment, or active emergencies in your local area.',
    icon: 'megaphone',
    themeKey: 'accent', 
    route: '/report/create',
  },
  {
    id: 'vet',
    title: 'Vet Care',
    subtitle: 'Find a doctor',
    description: 'Locate trusted veterinarians and clinics to keep pets healthy and safe.',
    icon: 'medical',
    themeKey: 'info', 
    route: '/vet',
  },
  {
    id: 'shelter',
    title: 'Shelters',
    subtitle: 'Safe drop-offs',
    description: 'Find nearby shelters and rescue drop-off locations for animals in need.',
    icon: 'home',
    themeKey: 'primary', 
    route: '/shelters',
  },
  {
    id: 'donate',
    title: 'Donate',
    subtitle: 'Support paw fund',
    description: 'Contribute directly to rescue missions, medical care, and food supplies.',
    icon: 'heart',
    themeKey: 'success', 
    route: '/pawhelp',
  },
  {
    id: 'community',
    title: 'Community',
    subtitle: 'Join the forum',
    description: 'Connect with animal lovers, share stories, and get field rescue insights.',
    icon: 'chatbubbles',
    themeKey: 'text', // Maps cleanly to solid global text color
    route: '/community',
  },
  {
    id: 'guides',
    title: 'Guides',
    subtitle: 'Tips & articles',
    description: 'Read helpful expert guides on pet care, behavior training, and welfare.',
    icon: 'document-text',
    themeKey: 'secondary', 
    route: '/articles',
  },
];

export function QuickAccessGrid() {
  const router = useRouter();

  // Master adaptive design tokens
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const paperBg = useThemeColor({}, 'background'); // Warm background light-state fallback
  
  // Dynamic tinting maps
  const colorMap = {
    accent: useThemeColor({}, 'accent'),
    info: useThemeColor({}, 'info'),
    primary: useThemeColor({}, 'primary'),
    success: useThemeColor({}, 'success'),
    text: useThemeColor({}, 'text'),
    secondary: useThemeColor({}, 'secondary'),
  };

  const subtleBgMap = {
    accent: useThemeColor({}, 'subtleBgAccent'),
    info: useThemeColor({}, 'subtleBgInfo'),
    primary: useThemeColor({}, 'subtleBgPrimary'),
    success: useThemeColor({}, 'subtleBgSuccess'),
    text: useThemeColor({}, 'text'), // Enforces solid dark container as requested in Screenshot_2026-06-02-14-28-56-144_com.anonymous.AnimaUnity.jpg
    secondary: useThemeColor({}, 'subtleBgSecondary'),
  };

  return (
    <View style={styles.container}>
      {/* ================= SECTION HEADER ================= */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>QUICK ACCESS</Text>
      </View>
      <Text style={[styles.sectionDesc, { color: textColor }]}>
        Essential tools and community resources to help animals in need, anytime.
      </Text>

      {/* ================= TWO-COLUMN GRID SYSTEM ================= */}
      <View style={styles.modGrid}>
        {QUICK_ACCESS_ITEMS.map((item) => {
          const itemBrandColor = colorMap[item.themeKey];
          const itemSubtleBg = subtleBgMap[item.themeKey];

          // FIX: Trik kontras terbalik untuk item 'community' agar warna ikonnya kontras di atas box hitam pekat
          const finalIconColor = item.id === 'community' ? paperBg : itemBrandColor;

          return (
            <View key={item.id} style={styles.cardWrapper}>
              <BentoCard
                bg={cardBg}
                shadowBg={borderColor}
                radius={THEME.border.radius}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push(item.route as any);
                }}
                style={{ width: '100%', borderColor: borderColor, borderWidth: THEME.border.width, minHeight: 215 }}
              >
                {/* WATERMARK BACKGROUND ICON */}
                <View style={styles.bgIconWrapper}>
                  <Ionicons name={item.icon} size={105} color={itemBrandColor} style={styles.bgIcon} />
                </View>
                
                {/* INNER CONTENT OVERLAY */}
                <View style={styles.modContent}>
                  <View style={[styles.modIcon, { backgroundColor: itemSubtleBg }]}>
                    <Ionicons name={item.icon} size={18} color={finalIconColor} />
                  </View>
                  
                  <View style={styles.modTextGroup}>
                    <Text style={[styles.modTitle, { color: textColor }]} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={[styles.modSubtitle, { color: itemBrandColor }]} numberOfLines={1}>
                      {item.subtitle}
                    </Text>
                    <Text style={[styles.modDescription, { color: textColor }]} numberOfLines={4}>
                      {item.description}
                    </Text>
                  </View>
                </View>
              </BentoCard>
            </View>
          );
        })}
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    marginTop: THEME.spacing.sm,
    width: '100%'
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
    paddingLeft: 2,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: 0.5,
    opacity: 0.6,
  },
  sectionDesc: {
    fontFamily: THEME.font.mono,
    fontSize: 11,
    lineHeight: 16,
    marginBottom: THEME.spacing.md,
    paddingLeft: 2,
    opacity: 0.5,
  },
  modGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
  },
  cardWrapper: {
    width: '48.5%', 
    marginBottom: THEME.spacing.md,
  },
  bgIconWrapper: {
    position: 'absolute',
    right: -12,
    bottom: -16,
    width: 110,
    height: 110,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: -1,
    overflow: 'hidden',
  },
  bgIcon: {
    opacity: 0.05, 
    transform: [{ rotate: '-12deg' }],
  },
  modContent: {
    flex: 1,
    padding: THEME.spacing.md,
    justifyContent: 'flex-start',
  },
  modIcon: {
    width: 38, 
    height: 38, 
    borderRadius: 10,
    justifyContent: 'center', 
    alignItems: 'center',
  },
  modTextGroup: { 
    marginTop: THEME.spacing.sm + 2, 
    flex: 1 
  },
  modTitle: {
    fontFamily: THEME.font.bold, 
    fontSize: 15,
    letterSpacing: -0.2,
    marginBottom: 2,
  },
  modSubtitle: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 9, 
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  modDescription: {
    fontFamily: THEME.font.mono, 
    fontSize: 10,
    lineHeight: 14,
    opacity: 0.5,
  },
});
