import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { Tabs, router } from 'expo-router';

import { PALETTE } from '@/constants/Colors';
import { useAuthStore } from '@/store/useAuthStore';
import { FloatingTabBar } from '@/features/navigation/components/FloatingTabBar';

export default function TabLayout() {
  const token = useAuthStore((state) => state.token);

  // ✅ Guard: Token hilang mid-session (expired/logout) → Tendang balik ke auth gateway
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
