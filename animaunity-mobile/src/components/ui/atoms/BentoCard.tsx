// src/components/ui/atoms/BentoCard.tsx
import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp, Platform, Pressable } from 'react-native';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface BentoCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  bg?: string;
  borderColor?: string;
  radius?: number;
  noShadow?: boolean;
  // 👇 FIX UTAMA: Menambahkan dukungan properti interaktif (Sentuhan)
  onPress?: () => void;
  onPressIn?: () => void;
  onPressOut?: () => void;
}

export default function BentoCard({
  children,
  style,
  bg,
  borderColor,
  radius = THEME.border.radius, 
  noShadow = false,
  onPress,
  onPressIn,
  onPressOut,
}: BentoCardProps) {
  
  const defaultBg = useThemeColor({}, 'card');
  const defaultBorder = useThemeColor({}, 'border'); 
  const shadowColor = THEME.shadow.lightColor;       

  // Ekstrak styling ke dalam variabel agar bisa dipakai oleh View maupun Pressable
  const cardStyles = [
    styles.cleanCard,
    {
      backgroundColor: bg || defaultBg,
      borderColor: borderColor || defaultBorder,
      borderWidth: THEME.border.width, 
      borderRadius: radius,
    },
    !noShadow && {
      ...Platform.select({
        ios: {
          shadowColor: shadowColor,
          shadowOffset: THEME.shadow.iosOffset, 
          shadowOpacity: THEME.shadow.opacity,
          shadowRadius: THEME.shadow.radius,
        },
        android: {
          elevation: 3, 
        },
      }),
    },
    style,
  ];

  // 👇 FIX UTAMA: Jika tombol ini ditujukan untuk di-klik, bungkus dengan Pressable
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={({ pressed }) => [
          cardStyles,
          // Opsional: Beri sedikit efek visual redup saat ditekan, melengkapi animasi transform
          pressed && { opacity: 0.9 } 
        ]}
      >
        {children}
      </Pressable>
    );
  }

  // Jika tidak ada onPress (contoh: untuk kontainer logo), kembalikan View statis
  return (
    <View style={cardStyles}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  cleanCard: {
    width: '100%',
    overflow: 'hidden', 
  },
});
