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

const { width: SW } = Dimensions.get('window');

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
  
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  // 1. DEKLARASI SEMUA HOOKS DI LEVEL ATAS (TOP-LEVEL)
  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const textSecondaryColor = useThemeColor({}, 'textSecondary'); // Pindahkan ke sini!
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const primaryColor = useThemeColor({}, 'primary');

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

  // renderItem sekarang bersih dari panggilan internal hook langsung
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
          <View style={[styles.badgeContainer, { borderColor: borderDefault, backgroundColor: cardBg }]}>
            <Text style={[styles.badgeText, { color: activeThemeColor }]}>{item.badge}</Text>
          </View>
          
          <Text style={styles.titleContainer}>
            {item.title.map((t, i) => (
              <Text key={i} style={[styles.title, { color: getColorFromKey(t.color) }]}>
                {t.text}
              </Text>
            ))}
          </Text>
          {/* Menggunakan variabel textSecondaryColor yang aman */}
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
              outputRange: ['#B7CFC3', getColorFromKey(SLIDES[index].themeKey), '#B7CFC3'],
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
                <Text style={[styles.btnText, { color: '#123B2A' }]}>
                  {SLIDES[currentIndex].btnText}
                </Text>
                <Ionicons 
                  name="arrow-forward" 
                  size={16} 
                  color="#123B2A" 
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

const styles = StyleSheet.create({
  container: { flex: 1 },
  slide: { width: SW, paddingTop: Platform.OS === 'ios' ? 24 : 40, paddingBottom: 140 },
  topContainer: { position: 'relative', width: '100%', paddingHorizontal: 24 },
  badgeContainer: { 
    position: 'absolute', 
    right: 24, 
    top: 5, 
    paddingHorizontal: 12, 
    paddingVertical: 4, 
    borderRadius: THEME.border.pillRadius, 
    borderWidth: 1 
  },
  badgeText: { fontFamily: THEME.font.bold, fontSize: 10, letterSpacing: 0.5 },
  titleContainer: { marginTop: 36 },
  title: { fontSize: 32, fontFamily: THEME.font.bold, lineHeight: 38, textTransform: 'uppercase' },
  desc: { fontSize: 13, fontFamily: THEME.font.regular, lineHeight: 22, marginTop: THEME.spacing.md, paddingRight: 20 },
  imageContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: THEME.spacing.md, width: SW },
  illustration: { width: SW * 0.82, height: SW * 0.82 },
  footer: { position: 'absolute', bottom: Platform.OS === 'ios' ? 32 : 20, width: '100%', paddingHorizontal: 24 },
  pagination: { flexDirection: 'row', justifyContent: 'center', marginBottom: THEME.spacing.lg },
  dot: { height: 8, borderRadius: 4, marginHorizontal: 4 },
  
  btnWrapper: { width: '100%' },
  pressableContainer: { width: '100%', overflow: 'visible' },
  buttonInner: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', height: 48 },
  btnText: { fontSize: 13, fontFamily: THEME.font.bold, letterSpacing: 0.5 },
  btnArrow: { marginLeft: THEME.spacing.sm }
});
