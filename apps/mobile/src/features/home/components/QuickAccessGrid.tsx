// features/home/components/QuickAccessGrid.tsx
import React, { useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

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
    themeKey: 'text', 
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

// Sub-komponen Grid Item untuk mengisolasi logika Animasi Spring per Kartu
const GridItem = React.memo(({ 
  item, 
  index,
  colorMap, 
  accessibleTextMap, 
  subtleBgMap, 
  textColor, 
  borderColor, 
  cardBg, 
  paperBg, 
  descTextColor,
  onPress 
}: {
  item: QuickAccessItem;
  index: number;
  colorMap: Record<string, string>;
  accessibleTextMap: Record<string, string>;
  subtleBgMap: Record<string, string>;
  textColor: string;
  borderColor: string;
  cardBg: string;
  paperBg: string;
  descTextColor: string;
  onPress: () => void;
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
      useNativeDriver: true,
    }).start();
  };

  const itemBrandColor = colorMap[item.themeKey];
  const itemAccessibleText = accessibleTextMap[item.themeKey];
  const itemSubtleBg = subtleBgMap[item.themeKey];
  
  const finalIconColor = item.id === 'community' ? paperBg : itemBrandColor;
  
  // [EXTENDED] Asymmetric Structural Stacking: Kartu ganjil diberi sedikit rotasi minor (-1.5deg) 
  // untuk memperkuat gaya cetak independen Folk-Art Neo-Brutalist yang organik
  const isOdd = index % 2 !== 0;
  const rotationAngle = isOdd ? '-1.5deg' : '0deg';

  return (
    <Animated.View style={[styles.cardWrapper, { transform: [{ scale: scaleAnim }, { rotate: rotationAngle }] }]}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        style={styles.pressableTarget}
      >
        <BentoCard
          bg={cardBg}
          shadowBg={borderColor}
          radius={THEME.border.radius}
          style={{ width: '100%', borderColor: borderColor, borderWidth: THEME.border.width, minHeight: 225 }}
        >
          {/* WATERMARK BACKGROUND ICON - [REINVENTED] Dibuat lebih tebal & kontras melintasi frame */}
          <View style={styles.bgIconWrapper}>
            <Ionicons name={item.icon} size={115} color={itemBrandColor} style={styles.bgIcon} />
          </View>
          
          {/* INNER CONTENT OVERLAY */}
          <View style={styles.modContent}>
            {/* Icon Block Header dengan Border Solid 2px Khas Neo-Brutalist */}
            <View style={[styles.modIcon, { backgroundColor: itemSubtleBg, borderColor: borderColor }]}>
              <Ionicons name={item.icon} size={18} color={finalIconColor} />
            </View>
            
            <View style={styles.modTextGroup}>
              <Text style={[styles.modTitle, { color: textColor }]} numberOfLines={1}>
                {item.title}
              </Text>
              
              {/* Badge Container untuk Subtitle agar Terpisah secara Hirarki Visual Premium */}
              <View style={[styles.subtitleBadge, { backgroundColor: itemSubtleBg }]}>
                <Text style={[styles.modSubtitle, { color: itemAccessibleText }]} numberOfLines={1}>
                  {item.subtitle}
                </Text>
              </View>

              <Text style={[styles.modDescription, { color: descTextColor }]} numberOfLines={4}>
                {item.description}
              </Text>
            </View>
          </View>
        </BentoCard>
      </Pressable>
    </Animated.View>
  );
});

export function QuickAccessGrid() {
  const router = useRouter();

  // ===== MASTER ADAPTIVE DESIGN TOKENS =====
  const textColor    = useThemeColor({}, 'text');
  const cardBg       = useThemeColor({}, 'card');
  const borderColor  = useThemeColor({}, 'border');
  const paperBg      = useThemeColor({}, 'background'); 
  
  const colorMap = {
    accent: useThemeColor({}, 'accent'),
    info: useThemeColor({}, 'info'),
    primary: useThemeColor({}, 'primary'),
    success: useThemeColor({}, 'success'),
    text: useThemeColor({}, 'text'),
    secondary: useThemeColor({}, 'secondary'),
  };

  const accessibleTextMap = {
    accent: useThemeColor({}, 'subtleTextAccent'),       
    info: useThemeColor({}, 'subtleTextInfo'),           
    primary: useThemeColor({}, 'subtleTextPrimary'),     
    success: useThemeColor({}, 'subtleTextSuccess'),     
    text: useThemeColor({}, 'text'),                     
    secondary: useThemeColor({}, 'textSecondary'),       
  };

  const subtleBgMap = {
    accent: useThemeColor({}, 'subtleBgAccent'),
    info: useThemeColor({}, 'subtleBgInfo'),
    primary: useThemeColor({}, 'subtleBgPrimary'),
    success: useThemeColor({}, 'subtleBgSuccess'),
    text: useThemeColor({}, 'text'), 
    secondary: useThemeColor({}, 'subtleBgSecondary'),
  };

  const descTextColor = useThemeColor({}, 'textSecondary');

  return (
    <View style={styles.container}>
      {/* ================= SECTION HEADER ================= */}
      <View style={styles.sectionHeader}>
        <View style={[styles.titleStamp, { backgroundColor: useThemeColor({}, 'primary'), borderColor }]}>
          <Text style={[styles.sectionTitle, { color: borderColor }]}>QUICK ACCESS</Text>
        </View>
      </View>
      <Text style={[styles.sectionDesc, { color: descTextColor }]}>
        Essential tools and community resources to help animals in need, anytime.
      </Text>

      {/* ================= TWO-COLUMN GRID SYSTEM ================= */}
      <View style={styles.modGrid}>
        {QUICK_ACCESS_ITEMS.map((item, index) => (
          <GridItem
            key={item.id}
            item={item}
            index={index}
            colorMap={colorMap}
            accessibleTextMap={accessibleTextMap}
            subtleBgMap={subtleBgMap}
            textColor={textColor}
            borderColor={borderColor}
            cardBg={cardBg}
            paperBg={paperBg}
            descTextColor={descTextColor}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push(item.route as any);
            }}
          />
        ))}
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - REINVENTED FOR HIGH VISUAL DYNAMICS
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
    marginBottom: THEME.spacing.sm,
  },
  titleStamp: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: THEME.border.width,
    borderRadius: THEME.border.smallRadius / 2,
    transform: [{ rotate: '-1deg' }],
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: 0.8,
  },
  sectionDesc: {
    fontFamily: THEME.font.mono,
    fontSize: 11,
    lineHeight: 16,
    marginBottom: THEME.spacing.md,
    paddingLeft: 2,
  },
  modGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: THEME.spacing.xs,
  },
  cardWrapper: {
    width: '48.5%', 
    marginBottom: THEME.spacing.md + 4,
  },
  pressableTarget: {
    width: '100%',
  },
  bgIconWrapper: {
    position: 'absolute',
    right: -16,
    bottom: -20,
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: -1,
    overflow: 'hidden',
  },
  bgIcon: {
    opacity: 0.08, // Ditingkatkan sedikit untuk menjaga visibilitas tekstur Folk-Art murni
    transform: [{ rotate: '-15deg' }],
  },
  modContent: {
    flex: 1,
    padding: THEME.spacing.md - 2,
    justifyContent: 'flex-start',
  },
  modIcon: {
    width: 36, 
    height: 36, 
    borderRadius: 10,
    borderWidth: THEME.border.width,
    justifyContent: 'center', 
    alignItems: 'center',
  },
  modTextGroup: { 
    marginTop: THEME.spacing.sm, 
    flex: 1 
  },
  modTitle: {
    fontFamily: THEME.font.bold, 
    fontSize: 15,
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  subtitleBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 8,
  },
  modSubtitle: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 8, 
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  modDescription: {
    fontFamily: THEME.font.mono, 
    fontSize: 10,
    lineHeight: 14,
  },
});
