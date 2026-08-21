import { useEffect, useState } from 'react';
import { Stack, useRootNavigationState } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk';
import { SpaceMono_400Regular, SpaceMono_700Bold } from '@expo-google-fonts/space-mono';
// ✅ FIX: Import GestureHandlerRootView
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useAuthStore } from '@/store/useAuthStore';
import { GlobalAlertModal } from '@/components/ui/molecules/GlobalAlertModal'; // Import Global Alert Component

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const rootNavigationState = useRootNavigationState();

  const [fontsLoaded, fontError] = useFonts({
    'SpaceGrotesk-Bold': SpaceGrotesk_700Bold,
    'SpaceMono-Regular': SpaceMono_400Regular,
    'SpaceMono-Bold':    SpaceMono_700Bold,
  });

  // FASE 1: Inisialisasi — checkAuth baca SecureStore
  useEffect(() => {
    async function prepare() {
      try {
        await checkAuth();
      } catch (e) {
        console.warn('INITIAL_AUTH_CHECK_FAILED:', e);
      } finally {
        setAppIsReady(true);
      }
    }
    prepare();
  }, []);

  // FASE 2: Sembunyikan splash — tidak ada routing logic di sini
  useEffect(() => {
    const isReady =
      appIsReady &&
      (fontsLoaded || !!fontError) &&
      !!rootNavigationState?.key;

    if (!isReady) return;

    SplashScreen.hideAsync();
  }, [appIsReady, fontsLoaded, fontError, rootNavigationState?.key]);

  if (!appIsReady || (!fontsLoaded && !fontError)) return null;

  return (
    // ✅ FIX: Bungkus semua elemen root dengan GestureHandlerRootView (ditambah style={{ flex: 1 }})
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="dark" backgroundColor="#FFF8F0" translucent={false} />
      
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="admin" />
      </Stack>

      {/* GLOBAL SYSTEM INJECTION PROMPT */}
      <GlobalAlertModal />
    </GestureHandlerRootView>
  );
}
