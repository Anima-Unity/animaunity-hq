import { Stack, useRouter, useSegments, useRootNavigationState } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';

// 1. Import hook dan font
import { useFonts } from 'expo-font';
import { SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk';
import { SpaceMono_400Regular, SpaceMono_700Bold } from '@expo-google-fonts/space-mono';

// IMPORT AUTH STORE UNTUK MANAGING SESSION
import { useAuthStore } from '@/store/useAuthStore';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);
  
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const token = useAuthStore((state) => state.token);
  
  const router = useRouter();
  const segments = useSegments();
  const rootNavigationState = useRootNavigationState();

  // 2. Load fonts
  const [fontsLoaded, fontError] = useFonts({
    'SpaceGrotesk-Bold': SpaceGrotesk_700Bold,
    'SpaceMono-Regular': SpaceMono_400Regular,
    'SpaceMono-Bold': SpaceMono_700Bold,
  });

  // INITIALIZATION LIFECYCLE (Mirip onCreate / onStart di Android Native)
  useEffect(() => {
    async function prepare() {
      try {
        await checkAuth();
      } catch (e) {
        console.warn("INITIAL_AUTH_CHECK_FAILED:", e);
      } finally {
        setAppIsReady(true);
      }
    }
    prepare();
  }, []);

  // ROUTING GUARD & SPLASH CONTROL (State Machine)
  useEffect(() => {
    // Tahan jika data internal engine Expo Router belum siap di-mount
    if (!appIsReady || (!fontsLoaded && !fontError) || !rootNavigationState?.key) return;

    const inTabsGroup = segments[0] === '(tabs)';

    if (token) {
      // STATE: AUTHENTICATED
      // Jika punya token tapi posisi rute belum mendarat di area (tabs)...
      if (!inTabsGroup) {
        router.replace('/(tabs)');
        return; // 🛑 KUNCI UTAMA: Hentikan eksekusi di sini! Tahan Splash Screen biar tetep ngunci layar.
      }
    } else {
      // STATE: UNAUTHENTICATED
      // Jika tidak punya token tapi nekat mau masuk area protected (tabs)...
      if (inTabsGroup) {
        router.replace('/');
        return; // 🛑 Tahan juga di sini sampai proses pemindahan rute selesai balik ke public.
      }
    }
    
    // NATIVE TRANSITION FLASH REMOVAL:
    // Splash screen HANYA BOLEH DILEPAS jika posisi rute saat ini sudah SINKRON dengan status token.
    SplashScreen.hideAsync();
  }, [appIsReady, fontsLoaded, fontError, token, rootNavigationState?.key, segments]);

  if (!appIsReady || (!fontsLoaded && !fontError)) return null;

  return (
    <>
      <StatusBar style="dark" backgroundColor="#FFF8F0" translucent={false} />
      <Stack screenOptions={{ headerShown: false }}>
        {/* PUBLIC ZONES */}
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        {/* PROTECTED ZONES */}
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
