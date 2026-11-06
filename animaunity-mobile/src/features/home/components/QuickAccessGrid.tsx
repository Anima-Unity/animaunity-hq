import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Pressable,
  Image,
  ImageSourcePropType,
  AccessibilityInfo,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";

import { THEME } from "@/constants/Theme";
import { BentoCard } from "@/components/ui";
import { useThemeColor } from "@/hooks/useThemeColor";

type IconName = keyof typeof Ionicons.glyphMap;

interface QuickAccessItem {
  id: string;
  title: string;
  description: string;
  route: string;
  iconBg: string;
  iconColor: string;
  image: ImageSourcePropType;
  /** Ikon kategori kecil di sudut gambar + watermark kartu */
  icon: IconName;
  /** Label kecil di samping judul (hanya dipakai kartu priority) */
  badge?: string;
  priority?: boolean;
}

const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
  {
    id: "report",
    title: "Report Incident",
    description: "Report animal abuse, abandonment, or active emergencies in your area.",
    route: "/report/create",
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
    image: require("@/assets/images/onboards/onboarding-1.png"),
    icon: "alert-circle",
    badge: "Urgent",
    priority: true,
  },
  {
    id: "vet",
    title: "Vet Care",
    description: "Find trusted veterinarians and clinics to keep pets healthy and safe.",
    route: "/vet",
    iconBg: "#EFF6FF",
    iconColor: "#2563EB",
    image: require("@/assets/images/onboards/onboarding-2.png"),
    icon: "medkit",
  },
  {
    id: "shelter",
    title: "Shelters",
    description: "Find nearby shelters and rescue drop-off locations for animals in need.",
    route: "/shelters",
    iconBg: "#E6F4EA",
    iconColor: "#0D6846",
    image: require("@/assets/images/onboards/onboarding-3.png"),
    icon: "home",
  },
  {
    id: "donate",
    title: "Donate",
    description: "Contribute directly to rescue missions, medical care, and food supplies.",
    route: "/pawhelp",
    iconBg: "#FEF3C7",
    iconColor: "#D97706",
    image: require("@/assets/images/onboards/onboarding-1.png"),
    icon: "heart",
  },
  {
    id: "community",
    title: "Community",
    description: "Connect with animal lovers, share stories, and get field rescue insights.",
    route: "/community",
    iconBg: "#FFF7ED",
    iconColor: "#EA580C",
    image: require("@/assets/images/onboards/onboarding-2.png"),
    icon: "people",
  },
  {
    id: "guides",
    title: "Guides",
    description: "Read helpful expert guides on pet care, behavior training, and welfare.",
    route: "/articles",
    iconBg: "#F3E8FF",
    iconColor: "#9333EA",
    image: require("@/assets/images/onboards/onboarding-3.png"),
    icon: "book",
  },
];

/* ────────────────────────────────────────────────────────────
 * Hooks gerak
 * ──────────────────────────────────────────────────────────── */

/** Hormati pengaturan "Reduce Motion" sistem. */
function useReduceMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => {
      if (mounted) setReduce(v);
    });
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduce);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);
  return reduce;
}

/** Entrance berurutan: fade + naik, tertunda sesuai index. */
function useReveal(index: number, reduceMotion: boolean) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduceMotion) {
      v.setValue(1);
      return;
    }
    const anim = Animated.timing(v, {
      toValue: 1,
      duration: 450,
      delay: 80 + index * 70,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [index, reduceMotion, v]);

  return {
    opacity: v,
    translateY: v.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }),
  };
}

/* ────────────────────────────────────────────────────────────
 * Ikon gambar + lencana kategori
 * ──────────────────────────────────────────────────────────── */

interface IconTileProps {
  item: QuickAccessItem;
  cardBg: string;
  size: number;
  radius: number;
  badgeSize: number;
  tilt: Animated.AnimatedInterpolation<string>;
  pulseStyle?: object;
}

function IconTile({ item, cardBg, size, radius, badgeSize, tilt, pulseStyle }: IconTileProps) {
  return (
    <Animated.View style={{ width: size, height: size, transform: [{ rotate: tilt }] }}>
      {pulseStyle ? (
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            { borderRadius: radius, backgroundColor: item.iconColor },
            pulseStyle,
          ]}
        />
      ) : null}

      <View
        style={[
          styles.tileRing,
          { borderRadius: radius, backgroundColor: item.iconBg },
        ]}
      >
        <Image
          source={item.image}
          style={[styles.tileImage, { borderRadius: Math.max(radius - 4, 4) }]}
          resizeMode="cover"
        />
      </View>

      <View
        style={[
          styles.tileBadge,
          {
            width: badgeSize,
            height: badgeSize,
            borderRadius: badgeSize / 2,
            backgroundColor: item.iconColor,
            borderColor: cardBg,
          },
        ]}
      >
        <Ionicons name={item.icon} size={Math.round(badgeSize * 0.58)} color="#FFFFFF" />
      </View>
    </Animated.View>
  );
}

/* ────────────────────────────────────────────────────────────
 * Kartu
 * ──────────────────────────────────────────────────────────── */

interface AccessCardProps {
  item: QuickAccessItem;
  textColor: string;
  borderColor: string;
  cardBg: string;
  descTextColor: string;
  index: number;
  reduceMotion: boolean;
  onPress: () => void;
}

const AccessCard = React.memo(
  ({
    item,
    textColor,
    borderColor,
    cardBg,
    descTextColor,
    index,
    reduceMotion,
    onPress,
  }: AccessCardProps) => {
    // 0 = diam, 1 = ditekan. Satu nilai menggerakkan skala, gelembung, chevron, dan ikon.
    const press = useRef(new Animated.Value(0)).current;
    const pulse = useRef(new Animated.Value(0)).current;
    const reveal = useReveal(index, reduceMotion);

    // Denyut lembut hanya untuk kartu darurat (priority)
    useEffect(() => {
      if (!item.priority || reduceMotion) return;
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, {
            toValue: 1,
            duration: 1800,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(pulse, { toValue: 0, duration: 0, useNativeDriver: true }),
          Animated.delay(700),
        ])
      );
      loop.start();
      return () => loop.stop();
    }, [item.priority, reduceMotion, pulse]);

    const springTo = (toValue: number) =>
      Animated.spring(press, {
        toValue,
        tension: 140,
        friction: 14,
        useNativeDriver: true,
      }).start();

    const handlePressIn = () => springTo(1);
    const handlePressOut = () => springTo(0);

    const scale = press.interpolate({ inputRange: [0, 1], outputRange: [1, 0.97] });
    const bubbleScale = press.interpolate({ inputRange: [0, 1], outputRange: [1, 1.35] });
    const chevronX = press.interpolate({ inputRange: [0, 1], outputRange: [0, 3] });
    const tilt = press.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "-6deg"] });
    const pulseStyle = {
      opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0] }),
      transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.6] }) }],
    };

    const entrance = {
      opacity: reveal.opacity,
      transform: [{ translateY: reveal.translateY }, { scale }],
    };

    if (item.priority) {
      return (
        <Animated.View style={entrance}>
          <Pressable
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={item.title}
            accessibilityHint={item.description}
          >
            <BentoCard bg={cardBg} borderColor={borderColor} radius={16} noShadow style={styles.featureCard}>
              <Animated.View
                style={[
                  styles.featureBubbleLarge,
                  { backgroundColor: item.iconBg, transform: [{ scale: bubbleScale }] },
                ]}
                pointerEvents="none"
              />
              <Animated.View
                style={[
                  styles.featureBubbleSmall,
                  { backgroundColor: item.iconBg, transform: [{ scale: bubbleScale }] },
                ]}
                pointerEvents="none"
              />
              <View style={styles.watermark} pointerEvents="none">
                <Ionicons name={item.icon} size={96} color={item.iconColor} />
              </View>
              <View style={[styles.featureAccentBar, { backgroundColor: item.iconColor }]} />

              <IconTile
                item={item}
                cardBg={cardBg}
                size={50}
                radius={15}
                badgeSize={20}
                tilt={tilt}
                pulseStyle={pulseStyle}
              />

              <View style={styles.featureTextGroup}>
                <View style={styles.featureTitleRow}>
                  <Text style={[styles.featureTitle, { color: textColor }]} numberOfLines={1}>
                    {item.title}
                  </Text>
                  {item.badge ? (
                    <View style={[styles.badgePill, { backgroundColor: item.iconBg }]}>
                      <View style={[styles.badgeDot, { backgroundColor: item.iconColor }]} />
                      <Text style={[styles.badgeText, { color: item.iconColor }]}>{item.badge}</Text>
                    </View>
                  ) : null}
                </View>
                <Text
                  style={[styles.featureDescription, { color: descTextColor }]}
                  numberOfLines={2}
                >
                  {item.description}
                </Text>
              </View>

              <Animated.View
                style={[
                  styles.chevronChip,
                  { backgroundColor: item.iconBg, transform: [{ translateX: chevronX }] },
                ]}
              >
                <Ionicons name="chevron-forward" size={16} color={item.iconColor} />
              </Animated.View>
            </BentoCard>
          </Pressable>
        </Animated.View>
      );
    }

    return (
      <Animated.View style={[styles.cardWrapper, entrance]}>
        <Pressable
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={onPress}
          style={styles.pressableTarget}
          accessibilityRole="button"
          accessibilityLabel={item.title}
          accessibilityHint={item.description}
        >
          <BentoCard bg={cardBg} borderColor={borderColor} radius={16} noShadow style={styles.gridCard}>
            <Animated.View
              style={[
                styles.gridBubble,
                { backgroundColor: item.iconBg, transform: [{ scale: bubbleScale }] },
              ]}
              pointerEvents="none"
            />
            <View style={styles.gridWatermark} pointerEvents="none">
              <Ionicons name={item.icon} size={72} color={item.iconColor} />
            </View>

            <View style={styles.gridTopRow}>
              <IconTile
                item={item}
                cardBg={cardBg}
                size={38}
                radius={11}
                badgeSize={16}
                tilt={tilt}
              />
              <Animated.View
                style={[
                  styles.gridChevronChip,
                  { backgroundColor: item.iconBg, transform: [{ translateX: chevronX }] },
                ]}
              >
                <Ionicons name="chevron-forward" size={12} color={item.iconColor} />
              </Animated.View>
            </View>

            <View style={styles.modTextGroup}>
              <Text style={[styles.modTitle, { color: textColor }]} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={[styles.modDescription, { color: descTextColor }]} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
          </BentoCard>
        </Pressable>
      </Animated.View>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.item.id === nextProps.item.id &&
      prevProps.textColor === nextProps.textColor &&
      prevProps.borderColor === nextProps.borderColor &&
      prevProps.cardBg === nextProps.cardBg &&
      prevProps.descTextColor === nextProps.descTextColor &&
      prevProps.reduceMotion === nextProps.reduceMotion
    );
  }
);

/* ────────────────────────────────────────────────────────────
 * Grid
 * ──────────────────────────────────────────────────────────── */

export function QuickAccessGrid() {
  const router = useRouter();
  const reduceMotion = useReduceMotion();
  const header = useReveal(0, reduceMotion);

  const textColor = useThemeColor({}, "text");
  const cardBg = useThemeColor({}, "card");
  const borderColor = useThemeColor({}, "border");
  const descTextColor = useThemeColor({}, "textSecondary");

  const featureItem = QUICK_ACCESS_ITEMS.find((item) => item.priority);
  const gridItems = QUICK_ACCESS_ITEMS.filter((item) => !item.priority);

  const handlePress = (route: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(route as any);
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={{ opacity: header.opacity, transform: [{ translateY: header.translateY }] }}
      >
        <View style={styles.sectionHeader}>
          <View style={styles.headerChip}>
            <Ionicons name="flash" size={13} color="#D97706" />
          </View>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Quick Actions</Text>
        </View>
        <Text style={[styles.sectionDesc, { color: descTextColor }]}>
          Essential tools and community resources to help animals in need, anytime, anywhere.
        </Text>
      </Animated.View>

      {featureItem && (
        <AccessCard
          item={featureItem}
          textColor={textColor}
          borderColor={borderColor}
          cardBg={cardBg}
          descTextColor={descTextColor}
          index={1}
          reduceMotion={reduceMotion}
          onPress={() => handlePress(featureItem.route)}
        />
      )}

      <View style={styles.modGrid}>
        {gridItems.map((item, i) => (
          <AccessCard
            key={item.id}
            item={item}
            textColor={textColor}
            borderColor={borderColor}
            cardBg={cardBg}
            descTextColor={descTextColor}
            index={i + 2}
            reduceMotion={reduceMotion}
            onPress={() => handlePress(item.route)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: THEME.spacing.sm,
    width: "100%",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
    paddingHorizontal: 2,
  },
  headerChip: {
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: "#FEF3C7",
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 20,
    letterSpacing: -0.4,
  },
  sectionDesc: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: THEME.spacing.md,
    paddingHorizontal: 2,
  },

  // Icon tile (dipakai bersama)
  tileRing: {
    ...StyleSheet.absoluteFillObject,
    padding: 4,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  tileImage: {
    width: "100%",
    height: "100%",
  },
  tileBadge: {
    position: "absolute",
    bottom: -5,
    right: -5,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },

  // Featured priority row
  featureCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    marginBottom: 12,
    gap: 14,
    position: "relative",
    overflow: "hidden",
  },
  featureBubbleLarge: {
    position: "absolute",
    top: -50,
    right: -40,
    width: 130,
    height: 130,
    borderRadius: 65,
    opacity: 0.45,
  },
  featureBubbleSmall: {
    position: "absolute",
    top: 18,
    right: 54,
    width: 68,
    height: 68,
    borderRadius: 34,
    opacity: 0.3,
  },
  watermark: {
    position: "absolute",
    right: -14,
    bottom: -22,
    opacity: 0.07,
    transform: [{ rotate: "-12deg" }],
  },
  featureAccentBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
  },
  featureTextGroup: {
    flex: 1,
  },
  featureTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 2,
  },
  featureTitle: {
    flexShrink: 1,
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.3,
  },
  badgePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
  },
  badgeDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  badgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  featureDescription: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  chevronChip: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  // Grid
  modGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
  },
  cardWrapper: {
    width: "48.5%",
    marginBottom: 12,
  },
  pressableTarget: {
    width: "100%",
  },
  gridCard: {
    width: "100%",
    padding: 12,
    minHeight: 136,
    justifyContent: "space-between",
    position: "relative",
    overflow: "hidden",
  },
  gridBubble: {
    position: "absolute",
    top: -26,
    right: -26,
    width: 84,
    height: 84,
    borderRadius: 42,
    opacity: 0.6,
  },
  gridWatermark: {
    position: "absolute",
    right: -10,
    bottom: -14,
    opacity: 0.07,
    transform: [{ rotate: "-12deg" }],
  },
  gridTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  gridChevronChip: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },
  modTextGroup: {
    marginTop: 10,
  },
  modTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    letterSpacing: -0.3,
    marginBottom: 3,
  },
  modDescription: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
    lineHeight: 15,
  },
});
