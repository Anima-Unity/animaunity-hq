import { StyleProp, TouchableOpacityProps } from "react-native"; // 👈 Tambahkan TouchableOpacityProps
import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';

// 🚀 Perluas kontrak agar BentoCard mendukung onPressIn, onPressOut, dll.
interface BentoCardProps extends TouchableOpacityProps {
  children: React.ReactNode;
  bg?: string;
  shadowBg?: string;
  radius?: number;
  style?: StyleProp<ViewStyle>;
}

export default function BentoCard({
  children,
  bg = PALETTE.white,
  shadowBg = PALETTE.ink,
  radius = THEME.border.radius,
  style,
  onPress,
  onPressIn,  // 👈 Tangkap properti onPressIn bawaan dari tim Anda
  onPressOut, // 👈 Tangkap properti onPressOut bawaan dari tim Anda
  ...rest     // 👈 Ambil sisa properti Touchable lainnya jika ada
}: BentoCardProps) {
  
  const handlePress = (e: any) => {
    if (onPress) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress(e);
    }
  };

  // Memastikan children disaring dari string kosong/karakter liar sebelum dirender
  const cleanChildren = React.Children.map(children, child => {
    if (typeof child === 'string' && child.trim() === '') {
      return null;
    }
    return child;
  });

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
        {cleanChildren}
      </View>
    </View>
  );

  // Jika dipasang aksi sentuh, gunakan TouchableOpacity dengan properti lengkap
  if (onPress || onPressIn || onPressOut) {
    return (
      <TouchableOpacity 
        activeOpacity={0.9} 
        onPress={handlePress}
        onPressIn={onPressIn}   // 👈 Pasang di sini agar animasi tim jalan
        onPressOut={onPressOut} // 👈 Pasang di sini agar animasi tim jalan
        {...rest}               // 👈 Teruskan sisa props bawaan lainnya
      >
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
