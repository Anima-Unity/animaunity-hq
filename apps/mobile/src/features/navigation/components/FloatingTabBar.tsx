import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  Dimensions,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';

const { width: SW } = Dimensions.get('window');

const ISLAND_H      = 72;
const ISLAND_PB     = Platform.OS === 'ios' ? 32 : 20;
const ISLAND_MX     = 20;
const ISLAND_PAD_H  = 8;
const TAB_COUNT     = 5;
const ICON_SIZE      = 22;
const PILL_HEIGHT    = 54;
const PILL_RADIUS    = 27;
const INACTIVE_WIDTH = PILL_HEIGHT;
const ISLAND_INNER_W = SW - ISLAND_MX * 2 - (THEME.border.width * 2) - ISLAND_PAD_H * 2;
const ACTIVE_WIDTH   = Math.floor(ISLAND_INNER_W - (TAB_COUNT - 1) * INACTIVE_WIDTH);

type TabDef = {
  name:        string;
  label:       string;
  icon:        keyof typeof Ionicons.glyphMap;
  iconFocused: keyof typeof Ionicons.glyphMap;
};

const TABS: TabDef[] = [
  { name: 'index',      label: 'RADAR', icon: 'grid',          iconFocused: 'grid'          },
  { name: 'my-reports', label: 'LOGS',  icon: 'document-text', iconFocused: 'document-text' },
  { name: 'my-pets',    label: 'PETS',  icon: 'paw',           iconFocused: 'paw'           },
  { name: 'community',  label: 'COMM',  icon: 'radio',         iconFocused: 'radio'         },
  { name: 'profile',    label: 'ME',    icon: 'person',        iconFocused: 'person'        },
];

// ✅ ENTERPRISE OPTIMIZATION 1: Bungkus TabItem dengan React.memo untuk mencegah cascade rerenders
const TabItem = React.memo(({
  tab,
  colorIndex,
  focused,
  onPress,
}: {
  tab:        TabDef;
  colorIndex: number;
  focused:    boolean;
  onPress:    () => void;
}) => {
  const anim = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue:         focused ? 1 : 0,
      tension:         THEME.animation.spring.tension,
      friction:        THEME.animation.spring.friction,
      useNativeDriver: false, // Properti layout width memerlukan JS driver, optimasi lewat memoization adalah kunci utama
    }).start();
  }, [focused]);

  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  
  const activeBgs = [
    useThemeColor({}, 'subtleBgPrimary'),
    useThemeColor({}, 'subtleBgAccent'),
    useThemeColor({}, 'subtleBgSuccess'),
    useThemeColor({}, 'subtleBgSecondary'),
    useThemeColor({}, 'subtleBgInfo'),
  ];

  const activeTextColors = [
    useThemeColor({}, 'subtleTextPrimary'),
    useThemeColor({}, 'accent'),
    useThemeColor({}, 'success'),
    useThemeColor({}, 'subtleTextSecondary'),
    useThemeColor({}, 'info'),
  ];

  const activeBg = activeBgs[colorIndex % activeBgs.length];
  const activeColor = activeTextColors[colorIndex % activeTextColors.length];

  const pillWidth = anim.interpolate({
    inputRange:  [0, 1],
    outputRange: [INACTIVE_WIDTH, ACTIVE_WIDTH],
  });

  const textOpacity = anim.interpolate({
    inputRange:  [0, 0.45, 1],
    outputRange: [0, 0, 1],
  });

  const textMaxWidth = anim.interpolate({
    inputRange:  [0, 1],
    outputRange: [0, 75],
  });

  const finalBgColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [cardBg, activeBg],
  });

  return (
    <Pressable onPress={onPress} style={styles.tabPressable}>
      <Animated.View
        style={[
          styles.pill,
          {
            width:           pillWidth,
            backgroundColor: finalBgColor,
            borderColor:     'transparent',
            borderWidth:     THEME.border.microWidth,
          },
        ]}
      >
        <View style={styles.iconWrapper}>
          <Ionicons
            name={focused ? tab.iconFocused : tab.icon}
            size={ICON_SIZE}
            color={focused ? activeColor : 'rgba(156, 163, 175, 0.65)'}
          />
        </View>

        <Animated.View style={{ maxWidth: textMaxWidth, opacity: textOpacity, overflow: 'hidden' }}>
          <Text style={[styles.tabLabel, { color: activeColor }]} numberOfLines={1}>
            {tab.label}
          </Text>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}, (prevProps, nextProps) => {
  // ✅ Fungsi komparasi ketat: Hanya render ulang jika status fokus benar-benar berganti!
  return prevProps.focused === nextProps.focused && prevProps.colorIndex === nextProps.colorIndex;
});

export function FloatingTabBar({ state, navigation }: { state: any; navigation: any }) {
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');

  return (
    <View style={styles.outerWrap}>
      <BentoCard 
        bg={cardBg} 
        shadowBg={borderColor} 
        radius={36} 
        style={[styles.island, { borderColor: borderColor, borderWidth: THEME.border.width }]}
      >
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
              // 🚀 ENTERPRISE OPTIMIZATION 2: Jadwalkan navigasi secara asinkronus via requestAnimationFrame
              // Ini membebaskan JS Thread untuk menyelesaikan animasi perluasan pill secara instan tanpa interupsi
              requestAnimationFrame(() => {
                navigation.navigate(route.name);
              });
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

const styles = StyleSheet.create({
  outerWrap: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    paddingHorizontal: ISLAND_MX, 
    paddingBottom: ISLAND_PB, 
    backgroundColor: 'transparent' 
  },
  island: { 
    height: ISLAND_H, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: ISLAND_PAD_H 
  },
  tabPressable: { 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  pill: { 
    height: PILL_HEIGHT, 
    borderRadius: PILL_RADIUS, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'flex-start' 
  },
  iconWrapper: { 
    width: INACTIVE_WIDTH, 
    height: '100%', 
    alignItems: 'center', 
    justifyContent: 'center', 
    flexShrink: 0 
  },
  tabLabel: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    letterSpacing: 0.5, 
    includeFontPadding: false,
    marginRight: 14,
  },
});
