// file: @/features/animal/components/MyPetsHeader.tsx
import React, { useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { ThemeColors } from '@/features/animal/types';

interface MyPetsHeaderProps {
  colors: ThemeColors;
  onAddPress: () => void;
}

export default function MyPetsHeader({ colors, onAddPress }: MyPetsHeaderProps) {
  const addBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  return (
    <View style={[styles.header, { borderBottomColor: colors.border }]}>
      <View style={styles.headerTitleWrap}>
        <Text style={[styles.sysTag, { color: colors.primaryTint }]}>Passport & Health</Text>
        <Text style={[styles.headerTitle, { color: colors.text }]}>My Pets</Text>
      </View>

      <Animated.View style={{ transform: [{ scale: addBtnScale }] }}>
        <Pressable
          style={({ pressed }) => [
            styles.actionBtn,
            { borderColor: colors.border, borderWidth: THEME.border.width, backgroundColor: colors.cardBg },
            pressed && styles.controlPressed
          ]}
          onPressIn={() => createPressAnimation(addBtnScale, 0.95).start()}
          onPressOut={() => createPressAnimation(addBtnScale, 1).start()}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onAddPress();
          }}
        >
          <Ionicons name="add" size={16} color={colors.primaryTint} />
          <Text style={[styles.actionBtnText, { color: colors.primaryTint }]}>Add Pet</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: 0.1, marginBottom: 2, textTransform: 'uppercase' },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, letterSpacing: -0.4 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', height: 36, paddingHorizontal: 12, borderRadius: 99, gap: 4 },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 12 },
  controlPressed: { opacity: 0.6 },
});
