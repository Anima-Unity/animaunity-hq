// src/components/ui/atoms/BentoCard.tsx
import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp, Platform } from 'react-native';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface BentoCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  bg?: string;
  borderColor?: string;
  radius?: number;
  noShadow?: boolean;
}

export default function BentoCard({
  children,
  style,
  bg,
  borderColor,
  radius = THEME.border.radius, // Mengikuti radius 20 standar baru
  noShadow = false,
}: BentoCardProps) {
  
  const defaultBg = useThemeColor({}, 'card');
  const defaultBorder = useThemeColor({}, 'border'); // #CFE8DA (Soft Green Border)
  const shadowColor = THEME.shadow.lightColor;       // Forest Green transparan

  return (
    <View
      style={[
        styles.cleanCard,
        {
          backgroundColor: bg || defaultBg,
          borderColor: borderColor || defaultBorder,
          borderWidth: THEME.border.width, // Kunci di 1px agar clean
          borderRadius: radius,
        },
        // Menerapkan Soft Ambient Shadow (Bukan hard shadow brutalist lagi)
        !noShadow && {
          ...Platform.select({
            ios: {
              shadowColor: shadowColor,
              shadowOffset: THEME.shadow.iosOffset, // Menggunakan objek iosOffset baru yang aman
              shadowOpacity: THEME.shadow.opacity,
              shadowRadius: THEME.shadow.radius,
            },
            android: {
              elevation: 3, // Soft native elevation untuk Android agar tidak kaku
            },
          }),
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  cleanCard: {
    width: '100%',
    overflow: 'hidden', // Memastikan konten melengkung rapi di ujung border
  },
});
