import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
  Animated,
  Platform,
  FlatList,
  Image,
  ImageRequireSource,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";

import { THEME } from "@/constants/Theme";
import { useThemeColor } from "@/hooks/useThemeColor";

const { width: SW, height: SH } = Dimensions.get("window");

interface SlideEntity {
  id: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  image: ImageRequireSource;
  titleLead: string;
  titleHighlight: string;
  highlightColor: string;
  desc: string;
  btnText: string;
  btnColor: string;
  blobColor: string;
}

const SLIDES: SlideEntity[] = [
  {
    id: "1",
    badge: "Our Purpose",
    badgeBg: "#E8F5E9",
    badgeText: "#1B5E20",
    image: require("@/assets/images/onboards/onboarding-1.png"),
    titleLead: "Be the voice for\nthe ",
    titleHighlight: "voiceless.",
    highlightColor: "#0D6846",
    desc: "Anima is your compassionate companion app, bridging the gap between critical rescue networks, shelters, and medical aid to protect vulnerable animals around you.",
    btnText: "Get Started",
    btnColor: "#006A4E",
    blobColor: "#E8F8F0",
  },
  {
    id: "2",
    badge: "Stronger Together",
    badgeBg: "#EBF3FF",
    badgeText: "#1D4ED8",
    image: require("@/assets/images/onboards/onboarding-2.png"),
    titleLead: "Unified by a\nsingle ",
    titleHighlight: "mission.",
    highlightColor: "#2563EB",
    desc: "Connect seamlessly with professional veterinarians, local animal centers, and fellow rescuers to orchestrate prompt care whenever an emergency strikes.",
    btnText: "Continue",
    btnColor: "#2563EB",
    blobColor: "#EFF6FF",
  },
  {
    id: "3",
    badge: "Your Impact",
    badgeBg: "#E8F5E9",
    badgeText: "#1B5E20",
    image: require("@/assets/images/onboards/onboarding-3.png"),
    titleLead: "Small acts,\ncollective ",
    titleHighlight: "hope.",
    highlightColor: "#0D6846",
    desc: "Transform your kindness into real action operations. Every rescue, donation, and shared log brings a stray pet closer to a safe, warm, and loving forever home.",
    btnText: "Join the Network",
    btnColor: "#006A4E",
    blobColor: "#E8F8F0",
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);

  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const btnScaleAnim = useRef(new Animated.Value(1)).current;

  const textColor = useThemeColor({}, "text");
  const textSecondary = useThemeColor({}, "textSecondary");

  const createPressAnimation = (toValue: number) => {
    return Animated.spring(btnScaleAnim, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      router.replace("/login");
    }
  };

  const getItemLayout = (_: any, index: number) => ({
    length: SW,
    offset: SW * index,
    index,
  });

  const currentSlide = SLIDES[currentIndex];

  const renderItem = ({ item, index }: { item: SlideEntity; index: number }) => {
    const inputRange = [(index - 1) * SW, index * SW, (index + 1) * SW];

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0, 1, 0],
      extrapolate: "clamp",
    });

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [16, 0, 16],
      extrapolate: "clamp",
    });

    return (
      <View style={styles.slide}>
        {/* BRAND ROW WITH PILL BADGE */}
        <View style={styles.brandRow}>
          <View style={styles.brandLeft}>
            <View style={styles.heartBox}>
              <Ionicons name="heart" size={17} color="#006A4E" />
            </View>
            <Text style={[styles.brandText, { color: textColor }]}>AnimaUnity</Text>
          </View>

          <View style={[styles.badgePill, { backgroundColor: item.badgeBg }]}>
            <Text style={[styles.badgePillText, { color: item.badgeText }]}>
              {item.badge}
            </Text>
          </View>
        </View>

        {/* HEADLINE & EDITORIAL COPY */}
        <Animated.View style={[styles.copyContainer, { opacity, transform: [{ translateY }] }]}>
          <Text style={[styles.title, { color: textColor }]}>
            {item.titleLead}
            <Text style={{ color: item.highlightColor }}>{item.titleHighlight}</Text>
          </Text>
          <Text style={[styles.description, { color: textSecondary }]}>
            {item.desc}
          </Text>
        </Animated.View>

        {/* ORGANIC CURVED ILLUSTRATION */}
        <Animated.View style={[styles.artArea, { opacity, transform: [{ translateY }] }]}>
          <View style={[styles.ambientBlob, { backgroundColor: item.blobColor }]} />
          <View style={styles.imageMask}>
            <Image
              source={item.image}
              style={styles.imageAsset}
              resizeMode="cover"
            />
          </View>
        </Animated.View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeContainer} edges={["top", "bottom"]}>
      <Animated.FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        scrollEventThrottle={16}
        getItemLayout={getItemLayout}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / SW);
          setCurrentIndex(index);
        }}
        keyExtractor={(item) => item.id}
      />

      {/* FOOTER: PAGINATION & CTA */}
      <View style={styles.footerContainer}>
        {/* Pagination Dots */}
        <View style={styles.paginationRow}>
          {SLIDES.map((slide, idx) => {
            const inputRange = [(idx - 1) * SW, idx * SW, (idx + 1) * SW];

            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [7, 24, 7],
              extrapolate: "clamp",
            });

            const dotBg = scrollX.interpolate({
              inputRange,
              outputRange: ["#CBD5E1", slide.btnColor, "#CBD5E1"],
              extrapolate: "clamp",
            });

            return (
              <Animated.View
                key={slide.id}
                style={[styles.dotPill, { width: dotWidth, backgroundColor: dotBg }]}
              />
            );
          })}
        </View>

        {/* CTA Button */}
        <Animated.View style={[styles.btnWrapper, { transform: [{ scale: btnScaleAnim }] }]}>
          <Pressable
            onPressIn={() => createPressAnimation(0.97).start()}
            onPressOut={() => createPressAnimation(1).start()}
            onPress={handleNext}
            style={[styles.ctaButton, { backgroundColor: currentSlide.btnColor }]}
          >
            <Text style={styles.ctaButtonText}>{currentSlide.btnText}</Text>
            <Ionicons name="arrow-forward" size={17} color="#FFFFFF" style={styles.ctaArrow} />
          </Pressable>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  slide: {
    width: SW,
    paddingHorizontal: 26,
    paddingTop: Platform.OS === "ios" ? 14 : 20,
    justifyContent: "flex-start",
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 26,
  },
  brandLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  heartBox: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: "#E6F4EA",
    alignItems: "center",
    justifyContent: "center",
  },
  brandText: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    letterSpacing: -0.4,
  },
  badgePill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgePillText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },

  copyContainer: {
    marginBottom: 16,
  },
  title: {
    fontFamily: THEME.font.bold,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.8,
    marginBottom: 12,
  },
  description: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
    lineHeight: 20,
    maxWidth: "96%",
  },

  artArea: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    position: "relative",
    height: SH * 0.38,
  },
  ambientBlob: {
    position: "absolute",
    width: SW * 0.88,
    height: SW * 0.82,
    borderRadius: (SW * 0.88) / 2,
    top: 4,
    zIndex: 0,
  },
  imageMask: {
    width: SW * 0.82,
    height: SW * 0.72,
    borderTopLeftRadius: 150,
    borderTopRightRadius: 150,
    borderBottomLeftRadius: 65,
    borderBottomRightRadius: 65,
    overflow: "hidden",
    zIndex: 1,
    backgroundColor: "transparent",
  },
  imageAsset: {
    width: "100%",
    height: "100%",
  },

  footerContainer: {
    paddingHorizontal: 26,
    paddingBottom: Platform.OS === "ios" ? 18 : 24,
    gap: 20,
  },
  paginationRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  dotPill: {
    height: 7,
    borderRadius: 4,
  },
  btnWrapper: {
    width: "100%",
  },
  ctaButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 52,
    borderRadius: 28,
  },
  ctaButtonText: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    color: "#FFFFFF",
  },
  ctaArrow: {
    marginLeft: 8,
  },
});
