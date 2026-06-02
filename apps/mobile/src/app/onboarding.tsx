import React, { useRef, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  Pressable, 
  Animated, 
  Platform, 
  FlatList,
  ImageRequireSource
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';

const { width: SW } = Dimensions.get('window');

// TypeScript Type Interface for Safety
interface TitleSpan {
  text: string;
  color: 'text' | 'success' | 'info' | 'primary';
}

interface SlideEntity {
  id: string;
  badge: string;
  image: ImageRequireSource;
  title: TitleSpan[];
  themeKey: 'success' | 'info' | 'primary';
  desc: string;
  btnText: string;
}

// ADVANCED COMPASSIONATE COPYWRITING MATRIX (English Only)
const SLIDES: SlideEntity[] = [
  {
    id: '1',
    badge: 'STAGE 01',
    image: require('@/assets/images/onboards/onboarding-1.png'),
    title: [
      { text: 'VOICED FOR\nTHE ', color: 'text' },
      { text: 'VOICELESS.', color: 'success' },
    ],
    themeKey: 'success',
    desc: 'Anima Unity stands as a strategic grid for immediate protection, crisis dispatch, and sustainable welfare for every sentient life.',
    btnText: 'NEXT PROTOCOL',
  },
  {
    id: '2',
    badge: 'STAGE 02',
    image: require('@/assets/images/onboards/onboarding-2.png'),
    title: [
      { text: 'UNIFIED BY\nONE ', color: 'text' },
      { text: 'MISSION.', color: 'info' },
    ],
    themeKey: 'info',
    desc: 'Bridge the gap between immediate emergency units, professional veterinary networks, and compassionate local field rescuers.',
    btnText: 'NEXT PROTOCOL',
  },
  {
    id: '3',
    badge: 'STAGE 03',
    image: require('@/assets/images/onboards/onboarding-3.png'),
    title: [
      { text: 'SMALL ACTS,\n', color: 'text' },
      { text: 'COLLECTIVE\n', color: 'primary' },
      { text: 'IMPACT.', color: 'text' },
    ],
    themeKey: 'primary',
    desc: 'Deploy your kindness into active rescue operations. Every single tracking entry brings new hope to lives waiting to be saved.',
    btnText: 'ENTER GATEWAY',
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // FIX: Explicitly typed FlatList ref to eliminate any 'null is not an object' runtime crashes
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  // Theme-aware adaptive dynamic tokens
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const primaryColor = useThemeColor({}, 'primary');

  // Mechanical Pop Physics
  const btnTranslateAnim = useRef(new Animated.Value(0)).current;

  const createPressAnimation = (toValue: number) => {
    return Animated.spring(btnTranslateAnim, {
      toValue,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    });
  };

  // Color Mapper to safeguard clean dynamic color switches
  const getColorFromKey = (key: 'text' | 'success' | 'info' | 'primary') => {
    switch (key) {
      case 'success': return successColor;
      case 'info': return infoColor;
      case 'primary': return primaryColor;
      default: return textColor;
    }
  };

  // FIX: Guarded index mapping scrolling
  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ 
        index: currentIndex + 1, 
        animated: true 
      });
    } else {
      router.replace('/login');
    }
  };

  // FIX: Explicit Layout Geometry to optimize sliding smoothness and avoid index mismatch crashes
  const getItemLayout = (_: any, index: number) => ({
    length: SW,
    offset: SW * index,
    index,
  });

  const renderItem = ({ item, index }: { item: SlideEntity; index: number }) => {
    const inputRange = [(index - 1) * SW, index * SW, (index + 1) * SW];

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0, 1, 0],
      extrapolate: 'clamp',
    });

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [24, 0, 24],
      extrapolate: 'clamp',
    });

    const activeThemeColor = getColorFromKey(item.themeKey);

    return (
      <View style={styles.slide}>
        {/* ================= HEADER INTRO INFO ================= */}
        <Animated.View style={[styles.topContainer, { opacity, transform: [{ translateY }] }]}>
          <View style={[styles.badgeContainer, { borderColor: activeThemeColor, backgroundColor: cardBg }]}>
            <Text style={[styles.badgeText, { color: activeThemeColor }]}>{item.badge}</Text>
          </View>
          
          <Text style={styles.titleContainer}>
            {item.title.map((t, i) => (
              <Text key={i} style={[styles.title, { color: getColorFromKey(t.color) }]}>
                {t.text}
              </Text>
            ))}
          </Text>
          <Text style={[styles.desc, { color: textColor }]}>{item.desc}</Text>
        </Animated.View>

        {/* ================= VECTOR ILLUSTRATION FRAME ================= */}
        <Animated.View style={[styles.imageContainer, { opacity, transform: [{ translateY }] }]}>
          <Animated.Image
            source={item.image}
            style={styles.illustration}
            resizeMode="contain"
          />
        </Animated.View>
      </View>
    );
  };

  const currentThemeColor = getColorFromKey(SLIDES[currentIndex].themeKey);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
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

      {/* ================= CONTROL FOOTER & PAGINATION SYSTEM ================= */}
      <View style={styles.footer}>
        <View style={styles.pagination}>
          {SLIDES.map((_, index) => {
            const inputRange = [(index - 1) * SW, index * SW, (index + 1) * SW];
            
            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 20, 8],
              extrapolate: 'clamp',
            });
            
            const backgroundColor = scrollX.interpolate({
              inputRange,
              outputRange: ['#9CA3AF', getColorFromKey(SLIDES[index].themeKey), '#9CA3AF'],
              extrapolate: 'clamp',
            });
            
            return (
              <Animated.View
                key={index}
                style={[styles.dot, { width: dotWidth, backgroundColor }]}
              />
            );
          })}
        </View>

        {/* Dynamic Tactile Action Trigger */}
        <Animated.View style={[styles.btnWrapper, { transform: [{ translateX: btnTranslateAnim }, { translateY: btnTranslateAnim }] }]}>
          <Pressable
            onPressIn={() => createPressAnimation(THEME.shadow.offset / 2).start()}
            onPressOut={() => createPressAnimation(0).start()}
            onPress={handleNext}
            style={styles.pressableContainer}
          >
            <BentoCard
              bg={currentThemeColor}
              shadowBg={borderColor}
              radius={THEME.border.pillRadius}
              style={{ width: '100%', borderColor: borderColor, borderWidth: THEME.border.width }}
            >
              <View style={styles.buttonInner}>
                <Text style={[styles.btnText, { color: currentIndex === 2 ? cardBg : borderColor }]}>
                  {SLIDES[currentIndex].btnText}
                </Text>
                <Ionicons 
                  name="arrow-forward" 
                  size={16} 
                  color={currentIndex === 2 ? cardBg : borderColor} 
                  style={styles.btnArrow} 
                />
              </View>
            </BentoCard>
          </Pressable>
        </Animated.View>

      </View>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  slide: { width: SW, paddingTop: Platform.OS === 'ios' ? 24 : 40, paddingBottom: 140 },
  topContainer: { position: 'relative', width: '100%', paddingHorizontal: 24 },
  badgeContainer: { 
    position: 'absolute', 
    right: 24, 
    top: 5, 
    paddingHorizontal: 12, 
    paddingVertical: 4, 
    borderRadius: THEME.border.pillRadius, 
    borderWidth: 1.5 
  },
  badgeText: { fontFamily: THEME.font.bold, fontSize: 10, letterSpacing: 0.5 },
  titleContainer: { marginTop: 36 },
  title: { fontSize: 36, fontFamily: THEME.font.bold, lineHeight: 42, textTransform: 'uppercase' },
  desc: { fontSize: 13, fontFamily: THEME.font.mono, lineHeight: 22, marginTop: THEME.spacing.md, paddingRight: 20, opacity: 0.7 },
  imageContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: THEME.spacing.md, width: SW },
  illustration: { width: SW * 0.82, height: SW * 0.82 },
  footer: { position: 'absolute', bottom: Platform.OS === 'ios' ? 32 : 20, width: '100%', paddingHorizontal: 24 },
  pagination: { flexDirection: 'row', justifyContent: 'center', marginBottom: THEME.spacing.lg },
  dot: { height: 8, borderRadius: 4, marginHorizontal: 4 },
  
  // --- MASTER ACTION CONTROLS ---
  btnWrapper: { width: '100%' },
  pressableContainer: { width: '100%', overflow: 'visible' },
  buttonInner: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: THEME.spacing.md },
  btnText: { fontSize: 14, fontFamily: THEME.font.bold, letterSpacing: 0.5 },
  btnArrow: { marginLeft: THEME.spacing.xs + 2 }
});
