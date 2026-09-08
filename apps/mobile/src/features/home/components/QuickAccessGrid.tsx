import React, { useRef } from "react";
import { View, Text, StyleSheet, Animated, Pressable, Image, ImageSourcePropType } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";

import { THEME } from "@/constants/Theme";
import { BentoCard } from "@/components/ui";
import { useThemeColor } from "@/hooks/useThemeColor";

interface QuickAccessItem {
  id: string;
  title: string;
  description: string;
  route: string;
  iconBg: string;
  iconColor: string;
  image: ImageSourcePropType;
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
  },
  {
    id: "shelter",
    title: "Shelters",
    description: "Find nearby shelters and rescue drop-off locations for animals in need.",
    route: "/shelters",
    iconBg: "#E6F4EA",
    iconColor: "#0D6846",
    image: require("@/assets/images/onboards/onboarding-3.png"),
  },
  {
    id: "donate",
    title: "Donate",
    description: "Contribute directly to rescue missions, medical care, and food supplies.",
    route: "/pawhelp",
    iconBg: "#FEF3C7",
    iconColor: "#D97706",
    image: require("@/assets/images/onboards/onboarding-1.png"),
  },
  {
    id: "community",
    title: "Community",
    description: "Connect with animal lovers, share stories, and get field rescue insights.",
    route: "/community",
    iconBg: "#FFF7ED",
    iconColor: "#EA580C",
    image: require("@/assets/images/onboards/onboarding-2.png"),
  },
  {
    id: "guides",
    title: "Guides",
    description: "Read helpful expert guides on pet care, behavior training, and welfare.",
    route: "/articles",
    iconBg: "#F3E8FF",
    iconColor: "#9333EA",
    image: require("@/assets/images/onboards/onboarding-3.png"),
  },
];

interface AccessCardProps {
  item: QuickAccessItem;
  textColor: string;
  borderColor: string;
  cardBg: string;
  descTextColor: string;
  onPress: () => void;
}

const AccessCard = React.memo(
  ({ item, textColor, borderColor, cardBg, descTextColor, onPress }: AccessCardProps) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.spring(scaleAnim, {
        toValue: 0.97,
        tension: 140,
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

    if (item.priority) {
      return (
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Pressable
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={item.title}
          >
            <BentoCard bg={cardBg} borderColor={borderColor} radius={16} noShadow style={styles.featureCard}>
              <View
                style={[styles.featureBubbleLarge, { backgroundColor: item.iconBg }]}
                pointerEvents="none"
              />
              <View
                style={[styles.featureBubbleSmall, { backgroundColor: item.iconBg }]}
                pointerEvents="none"
              />
              <View style={[styles.featureAccentBar, { backgroundColor: item.iconColor }]} />

              <View style={[styles.featureIconRing, { backgroundColor: item.iconBg }]}>
                <Image source={item.image} style={styles.featureIconImage} resizeMode="cover" />
              </View>

              <View style={styles.featureTextGroup}>
                <Text style={[styles.featureTitle, { color: textColor }]} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text
                  style={[styles.featureDescription, { color: descTextColor }]}
                  numberOfLines={2}
                >
                  {item.description}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={descTextColor} />
            </BentoCard>
          </Pressable>
        </Animated.View>
      );
    }

    return (
      <Animated.View style={[styles.cardWrapper, { transform: [{ scale: scaleAnim }] }]}>
        <Pressable
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={onPress}
          style={styles.pressableTarget}
          accessibilityRole="button"
          accessibilityLabel={item.title}
        >
          <BentoCard bg={cardBg} borderColor={borderColor} radius={16} noShadow style={styles.gridCard}>
            <View
              style={[styles.gridBubble, { backgroundColor: item.iconBg }]}
              pointerEvents="none"
            />
            <View style={styles.gridTopRow}>
              <View style={[styles.modIconRing, { backgroundColor: item.iconBg }]}>
                <Image source={item.image} style={styles.modIconImage} resizeMode="cover" />
              </View>
              <Ionicons name="chevron-forward" size={14} color={descTextColor} />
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
      prevProps.descTextColor === nextProps.descTextColor
    );
  }
);

export function QuickAccessGrid() {
  const router = useRouter();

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
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Quick Actions</Text>
      </View>
      <Text style={[styles.sectionDesc, { color: descTextColor }]}>
        Essential tools and community resources to help animals in need, anytime, anywhere.
      </Text>

      {featureItem && (
        <AccessCard
          item={featureItem}
          textColor={textColor}
          borderColor={borderColor}
          cardBg={cardBg}
          descTextColor={descTextColor}
          onPress={() => handlePress(featureItem.route)}
        />
      )}

      <View style={styles.modGrid}>
        {gridItems.map((item) => (
          <AccessCard
            key={item.id}
            item={item}
            textColor={textColor}
            borderColor={borderColor}
            cardBg={cardBg}
            descTextColor={descTextColor}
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
    marginBottom: 4,
    paddingHorizontal: 2,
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

  // Featured priority row
  featureCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    marginBottom: 12,
    gap: 12,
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
  featureAccentBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
  },
  featureIconRing: {
    width: 44,
    height: 44,
    borderRadius: 13,
    padding: 4,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  featureIconImage: {
    width: "100%",
    height: "100%",
    borderRadius: 9,
  },
  featureTextGroup: {
    flex: 1,
  },
  featureTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  featureDescription: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    lineHeight: 16,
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
    minHeight: 128,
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
  gridTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modIconRing: {
    width: 32,
    height: 32,
    borderRadius: 9,
    padding: 3,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  modIconImage: {
    width: "100%",
    height: "100%",
    borderRadius: 6,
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