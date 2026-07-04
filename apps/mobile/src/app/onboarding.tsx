// src/app/onboarding.tsx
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

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; 
import { useThemeColor } from '@/hooks/useThemeColor';

const { width: SW, height: SH } = Dimensions.get('window');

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

// ===========================================================================
// PREMIUM STORYTELLING NARRATIVE (Purging Jargon Siber)
// ===========================================================================
const SLIDES: SlideEntity[] = [
  {
    id: '1',
    badge: 'Our Purpose',
    image: require('@/assets/images/onboards/onboarding-1.png'),
    title: [
      { text: 'Be the voice for\nthe ', color: 'text' },
      { text: 'voiceless.', color: 'success' },
    ],
    themeKey: 'success',
    desc: 'Anima is your compassionate companion app, bridging the gap between critical rescue networks, shelters, and medical aid to protect vulnerable animals around you.',
    btnText: 'Get Started',
  },
  {
    id: '2',
    badge: 'Stronger Together',
    image: require('@/assets/images/onboards/onboarding-2.png'),
    title: [
      { text: 'Unified by a\nsingle ', color: 'text' },
      { text: 'mission.', color: 'info' },
    ],
    themeKey: 'info',
    desc: 'Connect seamlessly with professional veterinarians, local animal centers, and fellow rescuers to orchestrate prompt care whenever an emergency strikes.',
    btnText: 'Continue',
  },
  {
    id: '3',
    badge: 'Your Impact',
    image: require('@/assets/images/onboards/onboarding-3.png'),
    title: [
      { text: 'Small acts,\n', color: 'text' },
      { text: 'collective\n', color: 'primary' },
      { text: 'hope.', color: 'text' },
    ],
    themeKey: 'primary',
    desc: 'Transform your kindness into real active operations. Every report, donation, and shared log brings a stray pet closer to a safe, warm, and loving forever home.',
    btnText: 'Join the Network',
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  // Master Adaptive Design Tokens
  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const textSecondaryColor = useThemeColor({}, 'textSecondary'); 
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  
  const successColor = useThemeColor({}, 'success'); // Calm Green
  const infoColor = useThemeColor({}, 'info');       // Soft Blue
  const primaryColor = useThemeColor({}, 'primary');   // Muted Gold

  const btnScaleAnim = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (toValue: number) => {
    return Animated.spring(btnScaleAnim, {
      toValue,
      useNativeDriver: true,
      tension: 140,  
      friction: 14,
    });
  };

  const getColorFromKey = (key: 'text' | 'success' | 'info' | 'primary') => {
    switch (key) {
      case 'success': return successColor;
      case 'info': return infoColor;
      case 'primary': return primaryColor;
      default: return textColor;
    }
  };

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

  const getItemLayout = (_: any, index: number) => ({
    length: SW,
    offset: SW * index,
    index,
  });

  // ===========================================================================
  // INTERACTIVE BACKGROUND DECORATIVE PATTERN
  // ===========================================================================
  const renderDecorativeBackground = () => {
    // Lingkaran ornamen berputar dan bergeser secara halus mengikuti swipe flatlist
    const backgroundRotate = scrollX.interpolate({
      inputRange: [0, SW * (SLIDES.length - 1)],
      outputRange: ['0deg', '120deg'],
      extrapolate: 'clamp',
    });

    const backgroundTranslateX = scrollX.interpolate({
      inputRange: [0, SW, SW * 2],
      outputRange: [-40, 20, -60],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View 
        style={[
          styles.decorativeContainer, 
          { 
            transform: [
              { rotate: backgroundRotate },
              { translateX: backgroundTranslateX }
            ] 
          }
        ]}
      >
        <View style={[styles.bgRingLarge, { borderColor: borderDefault + '15' }]} />
        <View style={[styles.bgRingMedium, { borderColor: borderDefault + '10' }]} />
        <View style={[styles.bgRingSmall, { borderColor: borderDefault + '20', backgroundColor: cardBg + '05' }]} />
      </Animated.View>
    );
  };

  const renderItem = ({ item, index }: { item: SlideEntity; index: number }) => {
    const inputRange = [(index - 1) * SW, index * SW, (index + 1) * SW];

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0, 1, 0],
      extrapolate: 'clamp',
    });

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [20, 0, 20],
      extrapolate: 'clamp',
    });

    const activeThemeColor = getColorFromKey(item.themeKey);

    return (
      <View style={styles.slide}>
        {/* ================= HEADER INTRO INFO ================= */}
        <Animated.View style={[styles.topContainer, { opacity, transform: [{ translateY }] }]}>
          <View style={[styles.badgeContainer, { borderColor: borderDefault + '30', backgroundColor: cardBg }]}>
            <Text style={[styles.badgeText, { color: activeThemeColor }]}>{item.badge}</Text>
          </View>
          
          <Text style={styles.titleContainer}>
            {item.title.map((t, i) => (
              <Text key={i} style={[styles.title, { color: getColorFromKey(t.color) }]}>
                {t.text}
              </Text>
            ))}
          </Text>
          <Text style={[styles.desc, { color: textSecondaryColor }]}>{item.desc}</Text>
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
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      
      {/* Decorative Layer Back */}
      {renderDecorativeBackground()}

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
              outputRange: [borderDefault, getColorFromKey(SLIDES[index].themeKey), borderDefault],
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

        <Animated.View style={[styles.btnWrapper, { transform: [{ scale: btnScaleAnim }] }]}>
          <Pressable
            onPressIn={() => createPressAnimation(0.96).start()} 
            onPressOut={() => createPressAnimation(1).start()}    
            onPress={handleNext}
            style={styles.pressableContainer}
          >
            <BentoCard
              bg={currentThemeColor}
              borderColor="transparent"
              radius={THEME.border.pillRadius}
              noShadow={true} 
              style={{ width: '100%' }}
            >
              <View style={styles.buttonInner}>
                <Text style={[styles.btnText, { color: '#FFFFFF' }]}>
                  {SLIDES[currentIndex].btnText}
                </Text>
                <Ionicons 
                  name="arrow-forward-outline" 
                  size={15} 
                  color="#FFFFFF" 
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
// STYLES - PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  
  // Decorative Background Rings Structure
  decorativeContainer: {
    position: 'absolute',
    top: SH * 0.25,
    left: -40,
    width: SW * 1.5,
    height: SW * 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none', // Memastikan lapisan latar belakang tidak mengganggu gesture list
    zIndex: -1,
  },
  bgRingLarge: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 999,
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
  bgRingMedium: {
    position: 'absolute',
    width: '75%',
    height: '75%',
    borderRadius: 999,
    borderWidth: 1,
  },
  bgRingSmall: {
    position: 'absolute',
    width: '45%',
    height: '45%',
    borderRadius: 999,
    borderWidth: 1,
  },

  slide: { 
    width: SW, 
    paddingTop: Platform.OS === 'ios' ? 24 : 40, 
    paddingBottom: 140 
  },
  topContainer: { 
    position: 'relative', 
    width: '100%', 
    paddingHorizontal: 24 
  },
  badgeContainer: { 
    position: 'absolute', 
    right: 24, 
    top: 5, 
    paddingHorizontal: 12, 
    paddingVertical: 4, 
    borderRadius: THEME.border.pillRadius, 
    borderWidth: 1 
  },
  badgeText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    letterSpacing: -0.1 
  },
  titleContainer: { 
    marginTop: 32 
  },
  title: { 
    fontSize: 30, 
    fontFamily: THEME.font.bold, 
    lineHeight: 36, 
    letterSpacing: -0.6
  },
  desc: { 
    fontSize: 13, 
    fontFamily: THEME.font.regular, 
    lineHeight: 20, 
    marginTop: 12, 
    paddingRight: 16 
  },
  imageContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 16, 
    width: SW 
  },
  illustration: { 
    width: SW * 0.78, 
    height: SW * 0.78 
  },
  footer: { 
    position: 'absolute', 
    bottom: Platform.OS === 'ios' ? 32 : 24, 
    width: '100%', 
    paddingHorizontal: 24 
  },
  pagination: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    marginBottom: 20 
  },
  dot: { 
    height: 8, 
    borderRadius: 4, 
    marginHorizontal: 4 
  },
  
  btnWrapper: { 
    width: '100%' 
  },
  pressableContainer: { 
    width: '100%' 
  },
  buttonInner: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: 48 
  },
  btnText: { 
    fontSize: 14, 
    fontFamily: THEME.font.bold, 
  },
  btnArrow: { 
    marginLeft: 6 
  }
});
