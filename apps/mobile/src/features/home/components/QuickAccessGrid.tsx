import React, { useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Pressable,
  Image,
  ImageSourcePropType,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";

import { THEME } from "@/constants/Theme";
import { BentoCard } from "@/components/ui";
import { useThemeColor } from "@/hooks/useThemeColor";

interface QuickAccessItem {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  themeKey: "accent" | "info" | "primary" | "success" | "secondary";
  route: string;
  image: ImageSourcePropType;
  iconBg: string;
  iconColor: string;
}

const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
  {
    id: "report",
    title: "Report Incident",
    description: "Report animal abuse, abandonment, or active emergencies in your area.",
    icon: "megaphone",
    themeKey: "accent",
    route: "/report/create",
    image: require("@/assets/images/onboards/onboarding-1.png"),
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
  },
  {
    id: "vet",
    title: "Vet Care",
    description: "Find trusted veterinarians and clinics to keep pets healthy and safe.",
    icon: "medical",
    themeKey: "info",
    route: "/vet",
    image: require("@/assets/images/onboards/onboarding-2.png"),
    iconBg: "#EFF6FF",
    iconColor: "#2563EB",
  },
  {
    id: "shelter",
    title: "Shelters",
    description: "Find nearby shelters and rescue drop-off locations for animals in need.",
    icon: "home",
    themeKey: "primary",
    route: "/shelters",
    image: require("@/assets/images/onboards/onboarding-3.png"),
    iconBg: "#E6F4EA",
    iconColor: "#0D6846",
  },
  {
    id: "donate",
    title: "Donate",
    description: "Contribute directly to rescue missions, medical care, and food supplies.",
    icon: "heart",
    themeKey: "success",
    route: "/pawhelp",
    image: require("@/assets/images/onboards/onboarding-1.png"),
    iconBg: "#FEF3C7",
    iconColor: "#D97706",
  },
  {
    id: "community",
    title: "Community",
    description: "Connect with animal lovers, share stories, and get field rescue insights.",
    icon: "people",
    themeKey: "secondary",
    route: "/community",
    image: require("@/assets/images/onboards/onboarding-2.png"),
    iconBg: "#FFF7ED",
    iconColor: "#EA580C",
  },
  {
    id: "guides",
    title: "Guides",
    description: "Read helpful expert guides on pet care, behavior training, and welfare.",
    icon: "document-text",
    themeKey: "secondary",
    route: "/articles",
    image: require("@/assets/images/onboards/onboarding-3.png"),
    iconBg: "#F3E8FF",
    iconColor: "#9333EA",
  },
];

const GridItem = React.memo(
  ({
    item,
    textColor,
    borderColor,
    cardBg,
    descTextColor,
    onPress,
  }: {
    item: QuickAccessItem;
    index: number;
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
            radius={18}
            noShadow={false}
            style={styles.cleanCardContainer}
          >
            {/* HERO IMAGE AT TOP RIGHT WITH SOFT OVERLAP */}
            <View style={styles.imageOverlayContainer}>
              <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
              <LinearGradient
                colors={["transparent", "rgba(255,255,255,0.45)", cardBg]}
                locations={[0, 0.5, 1]}
                style={StyleSheet.absoluteFillObject}
              />
            </View>

            {/* INNER CARD CONTENT */}
            <View style={styles.modContent}>
              {/* Category Icon Badge */}
              <View style={[styles.modIcon, { backgroundColor: item.iconBg }]}>
                <Ionicons name={item.icon} size={16} color={item.iconColor} />
              </View>

              <View style={styles.modTextGroup}>
                <Text style={[styles.modTitle, { color: textColor }]} numberOfLines={1}>
                  {item.title}
                </Text>

                <Text style={[styles.modDescription, { color: descTextColor }]} numberOfLines={3}>
                  {item.description}
                </Text>
              </View>

              {/* Action Chevron Circle Button */}
              <View style={styles.actionCircle}>
                <Ionicons name="chevron-forward" size={14} color="#334155" />
              </View>
            </View>
          </BentoCard>
        </Pressable>
      </Animated.View>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.item.id === nextProps.item.id && prevProps.textColor === nextProps.textColor;
  }
);

export function QuickAccessGrid() {
  const router = useRouter();

  const textColor = useThemeColor({}, "text");
  const cardBg = useThemeColor({}, "card");
  const borderColor = useThemeColor({}, "border");
  const descTextColor = useThemeColor({}, "textSecondary");

  return (
    <View style={styles.container}>
      {/* SECTION HEADER */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Quick Actions</Text>
      </View>
      <Text style={[styles.sectionDesc, { color: descTextColor }]}>
        Essential tools and community resources to help animals in need, anytime, anywhere.
      </Text>

      {/* TWO-COLUMN GRID */}
      <View style={styles.modGrid}>
        {QUICK_ACCESS_ITEMS.map((item, index) => (
          <GridItem
            key={item.id}
            item={item}
            index={index}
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
  cleanCardContainer: {
    width: "100%",
    minHeight: 155,
    overflow: "hidden",
    position: "relative",
  },
  imageOverlayContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "60%",
    height: "70%",
    borderBottomLeftRadius: 48,
    overflow: "hidden",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  modContent: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
    zIndex: 2,
  },
  modIcon: {
    width: 32,
    height: 32,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  modTextGroup: {
    marginTop: 10,
    paddingRight: 20,
  },
  modTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    letterSpacing: -0.3,
    marginBottom: 4,
    textShadowColor: "rgba(255, 255, 255, 0.9)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  modDescription: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
    lineHeight: 15,
    textShadowColor: "rgba(255, 255, 255, 0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  actionCircle: {
    position: "absolute",
    right: 10,
    bottom: 10,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
  },
});
