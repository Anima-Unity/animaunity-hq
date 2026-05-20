import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// Import Design System Anima Unity
import { PALETTE } from '../constants/Colors';
import { THEME } from '../constants/Theme';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    badge: '01 / 03',
    image: require('../assets/images/onboards/onboarding-1.png'),
    title: [
      { text: 'SETIAP\nNYAWA\n', color: PALETTE.ink },
      { text: 'BERHARGA.', color: PALETTE.green },
    ],
    themeColor: PALETTE.green,
    desc: 'Anima Unity hadir untuk melindungi, menyelamatkan, dan meningkatkan kesejahteraan hewan.',
    btnText: 'LANJUTKAN',
  },
  {
    id: '2',
    badge: '02 / 03',
    image: require('../assets/images/onboards/onboarding-2.png'),
    title: [
      { text: 'BERSAMA,\nKITA BISA\n', color: PALETTE.ink },
      { text: 'LEBIH BAIK.', color: PALETTE.purple },
    ],
    themeColor: PALETTE.purple,
    desc: 'Bergabung dengan komunitas, shelter, relawan, dan donatur untuk menciptakan perubahan nyata.',
    btnText: 'LANJUTKAN',
  },
  {
    id: '3',
    badge: '03 / 03',
    image: require('../assets/images/onboards/onboarding-3.png'),
    title: [
      { text: 'AKSI KECIL,\n', color: PALETTE.ink },
      { text: 'DAMPAK\n', color: PALETTE.yellow },
      { text: 'BESAR.', color: PALETTE.ink },
    ],
    themeColor: PALETTE.yellow,
    desc: 'Mulai langkah pertamamu hari ini. Setiap aksi kebaikanmu membawa harapan baru bagi mereka.',
    btnText: 'MULAI SEKARANG',
  }
];

export default function Onboarding() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Perbaiki tipe ref agar sesuai dengan Animated.FlatList modern
  const flatListRef = useRef<any>(null);
  
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      // BUG FIX: Hapus .getNode()
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      router.replace('/login'); 
    }
  };

  const renderItem = ({ item, index }: { item: typeof SLIDES[0], index: number }) => {
    const inputRange = [(index - 1) * width, index * width, (index + 1) * width];

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0, 1, 0],
      extrapolate: 'clamp',
    });

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [40, 0, 40], 
      extrapolate: 'clamp',
    });

    return (
      <View style={styles.slide}>
        <Animated.View style={[styles.topContainer, { opacity, transform: [{ translateY }] }]}>
          <View style={[styles.badgeContainer, { borderColor: item.themeColor }]}>
            <Text style={[styles.badgeText, { color: item.themeColor }]}>{item.badge}</Text>
          </View>

          <Text style={styles.titleContainer}>
            {item.title.map((t, i) => (
              <Text key={i} style={[styles.title, { color: t.color }]}>
                {t.text}
              </Text>
            ))}
          </Text>
          
          <Text style={styles.desc}>{item.desc}</Text>
        </Animated.View>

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

  return (
    <SafeAreaView style={styles.container}>
      <Animated.FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        // BUG FIX: Tambahkan scrollEventThrottle={16} agar trigger animasi 60FPS
        scrollEventThrottle={16} 
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false } 
        )}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        keyExtractor={(item) => item.id}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {SLIDES.map((_, index) => {
            const inputRange = [(index - 1) * width, index * width, (index + 1) * width];

            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [THEME.spacing.sm, 24, THEME.spacing.sm],
              extrapolate: 'clamp',
            });

            const backgroundColor = scrollX.interpolate({
              inputRange,
              outputRange: [PALETTE.gray, SLIDES[index].themeColor, PALETTE.gray],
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

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: SLIDES[currentIndex].themeColor }]} 
          activeOpacity={0.8} 
          onPress={handleNext}
        >
          <Text style={styles.btnText}>{SLIDES[currentIndex].btnText}</Text>
          <Text style={styles.btnArrow}>→</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: PALETTE.paper 
  },
  slide: { 
    width, 
    paddingTop: 60,
    paddingBottom: 150,
  },
  topContainer: {
    position: 'relative',
    width: '100%',
    paddingHorizontal: 24, 
  },
  badgeContainer: {
    position: 'absolute',
    right: 24, 
    top: 5,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.xs,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1.5,
  },
  badgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  titleContainer: {
    marginTop: 40,
  },
  title: { 
    fontSize: 36, 
    fontFamily: THEME.font.bold,
    lineHeight: 42,
  },
  desc: { 
    fontSize: 15, 
    fontFamily: THEME.font.mono, 
    color: PALETTE.ink, 
    lineHeight: 22, 
    marginTop: THEME.spacing.md,
    paddingRight: 40,
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: THEME.spacing.lg,
    width: width, 
  },
  illustration: {
    width: width, 
    height: width, 
  },
  footer: { 
    position: 'absolute', 
    bottom: THEME.spacing.xl, 
    width: '100%', 
    paddingHorizontal: 24,
  },
  pagination: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    marginBottom: THEME.spacing.xl 
  },
  dot: { 
    height: THEME.spacing.sm, 
    borderRadius: THEME.border.smallRadius, 
    marginHorizontal: 4,
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: THEME.spacing.md + 2,
    borderRadius: THEME.border.pillRadius,
    borderWidth: THEME.border.width,
    borderColor: PALETTE.ink,
    borderBottomWidth: THEME.border.width + 4, 
  },
  btnText: { 
    fontSize: 16, 
    fontFamily: THEME.font.bold,
    color: PALETTE.ink, 
    letterSpacing: 0.5 
  },
  btnArrow: {
    fontSize: 18, 
    fontFamily: THEME.font.bold,
    color: PALETTE.ink, 
    marginLeft: THEME.spacing.sm,
  }
});
