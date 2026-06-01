import { StyleProp } from "react-native";
import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics'; // <-- 1. Import Haptics
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';

interface BentoCardProps {
  children: React.ReactNode;
  bg?: string;
  shadowBg?: string;
  radius?: number;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}

export default function BentoCard({
  children,
  bg = PALETTE.white,
  shadowBg = PALETTE.ink,
  radius = THEME.border.radius,
  style,
  onPress,
}: BentoCardProps) {
  
  // 2. Bikin fungsi interceptor buat nangkep pencetan user
  const handlePress = () => {
    if (onPress) {
      // Kasih getaran 'Light' (kayak mencet tombol keyboard mekanik)
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress(); // Baru jalanin fungsi aslinya (misal pindah halaman)
    }
  };

  const content = (
    <View style={styles.container}>
      {/* Hard Shadow */}
      <View 
        style={[
          styles.hardShadow, 
          { backgroundColor: shadowBg, borderRadius: radius, top: THEME.shadow.offset, left: THEME.shadow.offset }
        ]} 
      />
      
      {/* Main Card */}
      <View 
        style={[
          styles.card, 
          style, 
          { backgroundColor: bg, borderRadius: radius, borderWidth: THEME.border.width, borderColor: PALETTE.ink }
        ]}
      >
        {children}
      </View>
    </View>
  );

  // 3. Pakai handlePress di sini
  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.9} onPress={handlePress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
  },
  hardShadow: {
    ...StyleSheet.absoluteFillObject,
  },
  card: {
    overflow: 'hidden',
  },
});
