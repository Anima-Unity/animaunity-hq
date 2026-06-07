// src/app/admin/_layout.tsx
import React, { useCallback, useMemo } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

// ─── Back Button ──────────────────────────────────────────────────────────────
// Self-contained: ambil theme sendiri, stable karena didefinisi di luar layout.
function BackButton() {
  const router    = useRouter();
  const textColor = useThemeColor({}, 'text');
  const paperBg   = useThemeColor({}, 'background');
  const border    = useThemeColor({}, 'border');

  const handlePress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  }, [router]);

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => ({
        width: 36,
        height: 36,
        borderRadius: THEME.border.smallRadius,
        borderWidth: THEME.border.width,
        borderColor: border,
        backgroundColor: paperBg,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: Platform.OS === 'ios' ? 8 : 4,
        opacity: pressed ? 0.6 : 1,
      })}
      hitSlop={12}
    >
      <Ionicons name="chevron-back-sharp" size={18} color={textColor} />
    </Pressable>
  );
}

// ─── Header Title ─────────────────────────────────────────────────────────────
// Self-contained: ambil theme sendiri, menerima children dari options.title.
// Ref: https://docs.expo.dev/router/advanced/stack/#available-header-options
function HeaderTitle({ children }: { children?: string }) {
  const textColor = useThemeColor({}, 'text');

  return (
    <View style={{ marginLeft: 8 }}>
      <Text
        numberOfLines={1}
        style={{
          fontFamily: THEME.font.bold,
          fontSize: 18,
          letterSpacing: -0.5,
          color: textColor,
        }}
      >
        {children}
      </Text>
    </View>
  );
}

// ─── Stable renderers (di luar component, tidak re-create tiap render) ────────
const renderHeaderLeft  = () => <BackButton />;
const renderHeaderTitle = ({ children }: { children?: string }) => (
  <HeaderTitle>{children}</HeaderTitle>
);

// ─── Admin Layout ─────────────────────────────────────────────────────────────
export default function AdminLayout() {
  const paperBg = useThemeColor({}, 'background');
  const cardBg  = useThemeColor({}, 'card');

  // useMemo: sharedHeaderOptions hanya di-compute ulang jika theme berubah
  const sharedHeaderOptions = useMemo(
    () => ({
      headerShown: true,
      animation: 'slide_from_right' as const,
      headerStyle: { backgroundColor: cardBg },
      headerShadowVisible: false,
      headerTitleAlign: 'left' as const,
      headerTitle: renderHeaderTitle,
      headerLeft: renderHeaderLeft,
      contentStyle: { backgroundColor: paperBg },
    }),
    [cardBg, paperBg]
  );

  return (
    <Stack screenOptions={sharedHeaderOptions}>
      <Stack.Screen
        name="index"
        options={{ title: "Admin Dashboard" }}
      />
      <Stack.Screen
        name="manage-users/index"
        options={{ title: 'Manajemen Pengguna' }}
      />
      <Stack.Screen
        name="manage-vets/index"
        options={{ title: 'Manajemen Dokter Hewan' }}
      />
      <Stack.Screen
        name="manage-shelters/index"
        options={{ title: 'Manajemen Shelter' }}
      />
    </Stack>
  );
}
