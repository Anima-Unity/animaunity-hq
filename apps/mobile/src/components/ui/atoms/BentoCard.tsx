import { StyleProp, TouchableOpacityProps } from "react-native";
import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';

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
  onPressIn,
  onPressOut,
  ...rest
}: BentoCardProps) {

  const handlePress = (e: any) => {
    if (onPress) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress(e);
    }
  };

  const cleanChildren = React.Children.map(children, child => {
    if (typeof child === 'string' && child.trim() === '') {
      return null;
    }
    return child;
  });

  const content = (
    <View style={styles.container}>
      {/* Hard Shadow — offset ke kanan+bawah, ikuti ukuran card */}
      <View
        style={[
          styles.hardShadow,
          {
            backgroundColor: shadowBg,
            borderRadius: radius,
            top: THEME.shadow.offset,
            left: THEME.shadow.offset,
            right: -THEME.shadow.offset,
            bottom: -THEME.shadow.offset,
          },
        ]}
      />

      {/* Main Card */}
      <View
        style={[
          styles.card,
          style,
          {
            backgroundColor: bg,
            borderRadius: radius,
            borderWidth: THEME.border.width,
            borderColor: PALETTE.ink,
          },
        ]}
      >
        {cleanChildren}
      </View>
    </View>
  );

  if (onPress || onPressIn || onPressOut) {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={handlePress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        {...rest}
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
    // ✅ DIHAPUS: width: '100%'
    // Biarkan parent (statsGrid, menuList, dsb) yang mengontrol lebar.
    // width: '100%' di sini bersaing dengan width: '47.5%' di statCard
    // dan menyebabkan flex item jatuh ke baris baru / overflow.
  },
  hardShadow: {
    // ✅ DIPERBAIKI: tidak lagi absoluteFillObject
    // absoluteFillObject = top/left/right/bottom: 0 → shadow seukuran card persis,
    // tidak ada offset visual. Sekarang shadow benar-benar offset ke kanan+bawah.
    position: 'absolute',
  },
  card: {
    overflow: 'hidden',
  },
});
