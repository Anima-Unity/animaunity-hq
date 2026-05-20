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

  // INITIALIZATION LIFECYCLE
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

  // ROUTING GUARD & SPLASH CONTROL
  useEffect(() => {
    if (!appIsReady || (!fontsLoaded && !fontError) || !rootNavigationState?.key) return;

    // Tentukan batasan zona publik (Hanya Onboarding dan Auth Gate)
    const inAuthGroup = segments[0] === '(auth)';
    const inOnboarding = segments.length === 0 || segments[0] === 'index';
    const isPublicZone = inAuthGroup || inOnboarding;

    if (token) {
      // STATE: AUTHENTICATED
      // Jika sudah login, user DILARANG ke area public (login/onboarding).
      // Jika nekat ke sana, kunci mereka ke dalam dashboard tabs.
      if (isPublicZone) {
        router.replace('/(tabs)');
        return; 
      }
      // Jika mereka pergi ke /vet, /report/create, /shelters, BIARKAN LOLOS karena mereka punya token valid!
    } else {
      // STATE: UNAUTHENTICATED
      // Jika belum login, user DILARANG masuk area selain public zone.
      if (!isPublicZone) {
        router.replace('/');
        return; 
      }
    }
    
    // Lepas Splash Screen hanya saat posisi rute sudah aman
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
        {/* PROTECTED ZONES (Termasuk rute mandiri di luar folder tabs) */}
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
