import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  Dimensions,
  Animated,
  StatusBar,
} from 'react-native';
import { Tabs, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

// ✅ Tambah import store
import { useAuthStore } from '@/store/useAuthStore';

const TAB_THEMES = [
  { bg: PALETTE.yellow },
  { bg: PALETTE.coral },
  { bg: PALETTE.green },
  { bg: PALETTE.teal },
  { bg: PALETTE.purple },
];

const { width: SW } = Dimensions.get('window');

const ISLAND_H      = 72;
const ISLAND_PB     = Platform.OS === 'ios' ? 32 : 20;
const ISLAND_MX     = 20;
const ISLAND_PAD_H  = 8;
const TAB_COUNT     = 5;
const ISLAND_BORDER = THEME.border.width;
const ICON_SIZE      = 22;
const PILL_HEIGHT    = 54;
const PILL_RADIUS    = 27;
const INACTIVE_WIDTH = PILL_HEIGHT;
const ISLAND_INNER_W = SW - ISLAND_MX * 2 - ISLAND_BORDER * 2 - ISLAND_PAD_H * 2;
const ACTIVE_WIDTH   = Math.floor(ISLAND_INNER_W - (TAB_COUNT - 1) * INACTIVE_WIDTH);

type TabDef = {
  name:        string;
  label:       string;
  icon:        keyof typeof Ionicons.glyphMap;
  iconFocused: keyof typeof Ionicons.glyphMap;
};

const TABS: TabDef[] = [
  { name: 'index',      label: 'RADAR', icon: 'grid-outline',          iconFocused: 'grid'          },
  { name: 'my-reports', label: 'LOGS',  icon: 'document-text-outline', iconFocused: 'document-text' },
  { name: 'my-pets',    label: 'PETS',  icon: 'paw-outline',           iconFocused: 'paw'           },
  { name: 'community',  label: 'COMM',  icon: 'radio-outline',         iconFocused: 'radio'         },
  { name: 'profile',    label: 'ME',    icon: 'person-outline',        iconFocused: 'person'        },
];

function TabItem({
  tab,
  colorIndex,
  focused,
  onPress,
}: {
  tab:        TabDef;
  colorIndex: number;
  focused:    boolean;
  onPress:    () => void;
}) {
  const anim = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue:         focused ? 1 : 0,
      tension:         60,
      friction:        8,
      useNativeDriver: false,
    }).start();
  }, [focused]);

  const theme = TAB_THEMES[colorIndex % TAB_THEMES.length];

  const pillWidth = anim.interpolate({
    inputRange:  [0, 1],
    outputRange: [INACTIVE_WIDTH, ACTIVE_WIDTH],
  });

  const textOpacity = anim.interpolate({
    inputRange:  [0, 0.55, 1],
    outputRange: [0, 0, 1],
  });

  const textMaxWidth = anim.interpolate({
    inputRange:  [0, 1],
    outputRange: [0, 80],
  });

  const borderColor = anim.interpolate({
    inputRange:  [0, 1],
    outputRange: ['rgba(26,26,46,0)', PALETTE.ink],
  });

  const bgColor = focused ? theme.bg : 'transparent';

  return (
    <Pressable onPress={onPress} style={styles.tabPressable}>
      <Animated.View
        style={[
          styles.pill,
          {
            width:           pillWidth,
            backgroundColor: bgColor,
            borderColor:     borderColor,
          },
        ]}
      >
        <View style={styles.iconWrapper}>
          <Ionicons
            name={focused ? tab.iconFocused : tab.icon}
            size={ICON_SIZE}
            color={focused ? PALETTE.ink : PALETTE.gray}
          />
        </View>

        <Animated.View style={{ maxWidth: textMaxWidth, opacity: textOpacity, overflow: 'hidden' }}>
          <Text style={styles.tabLabel} numberOfLines={1}>
            {tab.label}
          </Text>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

function FloatingTabBar({ state, navigation }: { state: any; navigation: any }) {
  return (
    <View style={styles.outerWrap}>
      <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={36} style={styles.island}>
        {state.routes.map((route: any, index: number) => {
          const focused     = state.index === index;
          const tabConfig   = TABS.find(t => t.name === route.name);
          if (!tabConfig) return null;
          const configIndex = TABS.findIndex(t => t.name === route.name);

          const onPress = () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            const event = navigation.emit({
              type:              'tabPress',
              target:            route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TabItem
              key={route.key}
              tab={tabConfig}
              colorIndex={configIndex}
              focused={focused}
              onPress={onPress}
            />
          );
        })}
      </BentoCard>
    </View>
  );
}

export default function TabLayout() {
  const token = useAuthStore((state) => state.token);

  // ✅ Guard: token hilang mid-session (expired/logout) → balik ke login
  useEffect(() => {
    if (!token) {
      router.replace('/(auth)/login');
    }
  }, [token]);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={PALETTE.paper} />
      <Tabs
        screenOptions={{ headerShown: false }}
        tabBar={(props) => <FloatingTabBar {...props} />}
      >
        <Tabs.Screen name="index" />
        <Tabs.Screen name="my-reports" />
        <Tabs.Screen name="my-pets" />
        <Tabs.Screen name="community" />
        <Tabs.Screen name="profile" />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  outerWrap:    { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: ISLAND_MX, paddingBottom: ISLAND_PB, backgroundColor: 'transparent' },
  island:       { height: ISLAND_H, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: ISLAND_PAD_H },
  tabPressable: { alignItems: 'center', justifyContent: 'center' },
  pill:         { height: PILL_HEIGHT, borderRadius: PILL_RADIUS, flexDirection: 'row', alignItems: 'center', borderWidth: THEME.border.width },
  iconWrapper:  { width: INACTIVE_WIDTH - (THEME.border.width * 2), height: '100%', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  tabLabel:     { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: 1, color: PALETTE.ink, includeFontPadding: false },
});