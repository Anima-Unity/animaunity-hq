import React, { useEffect, useMemo } from 'react';
import { StatusBar } from 'react-native';
import { Tabs, router, Href } from 'expo-router';

import { PALETTE } from '@/constants/Colors';
import { useAuthStore } from '@/store/useAuthStore';
import { FloatingTabBar } from '@/features/navigation/components/FloatingTabBar';
import { useNotification } from '@/features/home/hooks/useNotification'; // ✅ IMPORT HOOK

export default function TabLayout() {
  const token = useAuthStore((state) => state.token);
  
  useNotification();

  // ✅ Guard: Token hilang mid-session (expired/logout) → Tendang balik ke auth gateway
  useEffect(() => {
    if (!token) {
      router.replace('/(auth)/login' as Href);
    }
  }, [token]);

  // ✅ Enterprise Optimization: Memoize konfigurasi screenOptions 
  // Agar objek tidak terus dibuat ulang (re-allocated) setiap kali layout mendeteksi re-render.
  const optimizedScreenOptions = useMemo(() => ({
    headerShown: false,
    
    // 🚀 ENTERPRISE PROP 1: Mengaktifkan optimasi native screen (RAM & CPU saving)
    detachInactiveScreens: true,
    
    // 🚀 ENTERPRISE PROP 2: Membekukan aktivitas komputasi render pada tab yang tidak aktif di background
    freezeOnBlur: true,
  }), []);

  // ✅ Enterprise Optimization: Memoize custom tab bar element untuk mencegah jembatan 
  // komunikasi Native-to-JS melakukan re-render komponen navigasi secara berlebihan.
  const renderTabBar = useMemo(() => {
    return (props: any) => <FloatingTabBar {...props} />;
  }, []);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={PALETTE.card} />
      <Tabs
        screenOptions={optimizedScreenOptions}
        tabBar={renderTabBar}
      >
        <Tabs.Screen name="index" />
        {/* <Tabs.Screen name="my-reports" /> */}
        <Tabs.Screen name="my-pets" />
        <Tabs.Screen name="community" />
        <Tabs.Screen name="profile" />
      </Tabs>
    </>
  );
}
