// features/home/components/QuickAccessGrid.tsx
import React, { useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

const { width: SW } = Dimensions.get('window');

interface QuickAccessItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  themeKey: 'accent' | 'info' | 'primary' | 'success' | 'secondary';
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
    themeKey: 'secondary',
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

// Sub-komponen Grid Item (React.memo)
const GridItem = React.memo(({
  item,
  colorMap,
  accessibleTextMap,
  subtleBgMap,
  textColor,
  borderColor,
  cardBg,
  descTextColor,
  onPress,
}: {
  item: QuickAccessItem;
  index: number;
  colorMap: Record<string, string>;
  accessibleTextMap: Record<string, string>;
  subtleBgMap: Record<string, string>;
  textColor: string;
  borderColor: string;
  cardBg: string;
  descTextColor: string;
  onPress: () => void;
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      tension: 140, // Mengunci nilai langsung agar aman dari crash undefined
      friction: 14,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 140,
      friction: 14,
      useNativeDriver: true,
    }).start();
  };

  const itemBrandColor     = colorMap[item.themeKey];
  const itemAccessibleText = accessibleTextMap[item.themeKey];
  const itemSubtleBg       = subtleBgMap[item.themeKey];
  const finalIconColor     = itemAccessibleText;

  return (
    <Animated.View style={[styles.cardWrapper, { transform: [{ scale: scaleAnim }] }]}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        style={styles.pressableTarget}
      >
        <BentoCard
          bg={cardBg}
          borderColor={borderColor}
          radius={THEME.border.radius}
          noShadow={false} // Menggunakan soft ambient shadow premium baru
          style={styles.cleanCardContainer}
        >
          {/* WATERMARK BACKGROUND ICON */}
          <View style={styles.bgIconWrapper}>
            <Ionicons name={item.icon} size={110} color={itemBrandColor} style={styles.bgIcon} />
          </View>

          {/* INNER CONTENT OVERLAY */}
          <View style={styles.modContent}>
            {/* Icon Block Header */}
            <View style={[styles.modIcon, { backgroundColor: itemSubtleBg, borderColor: 'transparent' }]}>
              <Ionicons name={item.icon} size={18} color={finalIconColor} />
            </View>

            <View style={styles.modTextGroup}>
              <Text style={[styles.modTitle, { color: textColor }]} numberOfLines={1}>
                {item.title}
              </Text>

              {/* Subtitle Badge Kapsul Lembut */}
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
}, (prevProps, nextProps) => {
  return prevProps.item.id === nextProps.item.id && prevProps.textColor === nextProps.textColor;
});

export function QuickAccessGrid() {
  const router = useRouter();

  // ===== MASTER ADAPTIVE DESIGN TOKENS =====
  const textColor   = useThemeColor({}, 'text');
  const cardBg      = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint'); // Forest Green
  const descTextColor = useThemeColor({}, 'textSecondary');

  const colorMap = {
    accent:    useThemeColor({}, 'accent'),
    info:      useThemeColor({}, 'info'),
    primary:   useThemeColor({}, 'primary'),
    success:   useThemeColor({}, 'success'),
    secondary: useThemeColor({}, 'secondary'),
  };

  const accessibleTextMap = {
    accent:    useThemeColor({}, 'subtleTextAccent'),
    info:      useThemeColor({}, 'subtleTextInfo'),
    primary:   useThemeColor({}, 'subtleTextPrimary'),
    success:   useThemeColor({}, 'subtleTextSuccess'),
    secondary: useThemeColor({}, 'subtleTextSecondary'),
  };

  const subtleBgMap = {
    accent:    useThemeColor({}, 'subtleBgAccent'),
    info:      useThemeColor({}, 'subtleBgInfo'),
    primary:   useThemeColor({}, 'subtleBgPrimary'),
    success:   useThemeColor({}, 'subtleBgSuccess'),
    secondary: useThemeColor({}, 'subtleBgSecondary'),
  };

  return (
    <View style={styles.container}>
      {/* ================= SECTION HEADER (CLEAN MULTI-MODE) ================= */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="apps" size={16} color={primaryTint} style={styles.headerIcon} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Quick Actions</Text>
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
// STYLES - ALIGNED FOR SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    marginTop: THEME.spacing.sm,
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.xs,
    paddingHorizontal: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 6,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.3,
  },
  sectionDesc: {
    fontFamily: THEME.font.regular, // Menggunakan font rileks untuk body text yang menenangkan
    fontSize: 13,
    lineHeight: 18,
    marginBottom: THEME.spacing.md,
    paddingHorizontal: 4,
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
    marginBottom: THEME.spacing.md,
  },
  pressableTarget: {
    width: '100%',
  },
  cleanCardContainer: {
    width: '100%', 
    minHeight: 210,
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
    opacity: 0.04, // Dibuat super tipis samar-samar agar premium dan clean
    transform: [{ rotate: '-10deg' }],
  },
  modContent: {
    flex: 1,
    padding: 14,
    justifyContent: 'flex-start',
  },
  modIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modTextGroup: {
    marginTop: 12,
    flex: 1,
  },
  modTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  subtitleBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 99, // Menjadi bentuk kapsul sesuai pakem baru tombol
    marginBottom: 8,
  },
  modSubtitle: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    textTransform: 'capitalize', // Mengubah kapitalisasi kaku siber menjadi ramah
    letterSpacing: 0.1,
  },
  modDescription: {
    fontFamily: THEME.font.regular, // Diubah dari mono ke regular agar tidak melelahkan mata
    fontSize: 11,
    lineHeight: 15,
  },
});
