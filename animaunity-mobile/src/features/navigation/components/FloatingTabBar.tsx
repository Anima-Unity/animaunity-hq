// features/navigation/components/FloatingTabBar.tsx
// Pola mengikuti bottom nav plos: bar melayang, pill tint di belakang ikon,
// titik penanda aktif, label selalu tampil, spring native-driver.
import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

const BAR_HEIGHT = 64;
const BAR_RADIUS = 24;
const BAR_MARGIN_X = 16;
const ICON_SIZE = 22;
const PILL_W = 52;
const PILL_H = 30;

type TabDef = {
  name: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconFocused: keyof typeof Ionicons.glyphMap;
};

// Route yang tidak ada di daftar ini (mis. my-reports) tidak ditampilkan di bar.
const TABS: TabDef[] = [
  { name: 'index', label: 'Radar', icon: 'grid-outline', iconFocused: 'grid' },
  { name: 'my-pets', label: 'Pets', icon: 'paw-outline', iconFocused: 'paw' },
  { name: 'community', label: 'Community', icon: 'chatbubbles-outline', iconFocused: 'chatbubbles' },
  { name: 'profile', label: 'Profile', icon: 'person-outline', iconFocused: 'person' },
];

type TabItemProps = {
  tab: TabDef;
  focused: boolean;
  onPress: () => void;
  onLongPress: () => void;
};

const TabItem = React.memo(
  function TabItem({ tab, focused, onPress, onLongPress }: TabItemProps) {
    const anim = useRef(new Animated.Value(focused ? 1 : 0)).current;
    const activeColor = useThemeColor({}, 'primary');
    const accent = useThemeColor({}, 'tint');
    const inactiveColor = useThemeColor({}, 'tabIconDefault');

    useEffect(() => {
      Animated.spring(anim, {
        toValue: focused ? 1 : 0,
        friction: 6,
        tension: 180,
        useNativeDriver: true,
      }).start();
    }, [focused, anim]);

    const color = focused ? activeColor : inactiveColor;
    const pillScale = anim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });
    const pillOpacity = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 0.12] });
    const iconScale = anim.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] });
    const iconLift = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -1] });

    return (
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        android_ripple={null}
        accessibilityRole="button"
        accessibilityLabel={tab.label}
        accessibilityState={{ selected: focused }}
        style={({ pressed }) => [styles.tab, pressed && styles.tabPressed]}
      >
        <View style={styles.iconWrap}>
          <Animated.View
            pointerEvents="none"
            style={[
              styles.pill,
              {
                backgroundColor: accent,
                opacity: pillOpacity,
                transform: [{ scaleX: pillScale }, { scaleY: pillScale }],
              },
            ]}
          />
          <Animated.View style={{ transform: [{ scale: iconScale }, { translateY: iconLift }] }}>
            <Ionicons name={focused ? tab.iconFocused : tab.icon} size={ICON_SIZE} color={color} />
          </Animated.View>
          <Animated.View
            pointerEvents="none"
            style={[styles.dot, { backgroundColor: accent, opacity: anim, transform: [{ scale: anim }] }]}
          />
        </View>
        <Text style={[styles.label, { color }]} numberOfLines={1}>
          {tab.label}
        </Text>
      </Pressable>
    );
  },
  (prev, next) => prev.focused === next.focused && prev.tab === next.tab,
);

export function FloatingTabBar({ state, navigation }: { state: any; navigation: any }) {
  const insets = useSafeAreaInsets();
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');

  return (
    <View
      style={[
        styles.bar,
        { bottom: Math.max(insets.bottom, 12), backgroundColor: cardBg, borderColor },
      ]}
    >
      {state.routes.map((route: any, index: number) => {
        const tab = TABS.find((t) => t.name === route.name);
        if (!tab) return null;
        const focused = state.index === index;

        const onPress = () => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            requestAnimationFrame(() => navigation.navigate(route.name));
          }
        };
        const onLongPress = () => navigation.emit({ type: 'tabLongPress', target: route.key });

        return (
          <TabItem key={route.key} tab={tab} focused={focused} onPress={onPress} onLongPress={onLongPress} />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: BAR_MARGIN_X,
    right: BAR_MARGIN_X,
    height: BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BAR_RADIUS,
    borderWidth: THEME.border.width,
    shadowColor: THEME.shadow.lightColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabPressed: { opacity: 0.7 },
  iconWrap: { width: PILL_W, height: PILL_H, alignItems: 'center', justifyContent: 'center' },
  pill: { ...StyleSheet.absoluteFillObject, borderRadius: PILL_H / 2 },
  dot: { position: 'absolute', bottom: -6, width: 4, height: 4, borderRadius: 2 },
  label: { fontFamily: THEME.font.bold, fontSize: 10, marginTop: 7, includeFontPadding: false },
});
