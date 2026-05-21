// file: apps/mobile/app/_layout.tsx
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
  const mfaEnabled = useAuthStore((state) => state.mfaEnabled);   // Flag status enabled dari backend
  const mfaVerified = useAuthStore((state) => state.mfaVerified); // Flag status verified dari backend
  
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

    const inAuthGroup = segments[0] === '(auth)';
    const inOnboarding = segments.length === 0 || segments[0] === 'index';
    
    // ✅ FIX: Deteksi spesifik dan whitelist halaman mfa-setup, mfa-verify, dan mfa-disable
    const isAtMfaPage = 
      segments[1] === 'mfa-setup' || 
      segments[1] === 'mfa-verify' || 
      segments[1] === 'mfa-disable';

    if (token) {
      // KONDISI A: MFA SUDAH AKTIF TAPI BELUM VERIFIKASI OTP DI SESI INI
      if (mfaEnabled && !mfaVerified) {
        if (!isAtMfaPage) {
          router.replace('/(auth)/mfa-setup'); 
          return;
        }
      } else {
        // KONDISI B: MFA MATI ATAU MFA SUDAH AKTIF & LOLOS VERIFIKASI
        // Jangan tendang user jika mereka berniat masuk halaman MFA secara sukarela dari profil
        const isAtOutsideAuthPage = inAuthGroup && !isAtMfaPage;
        if (inOnboarding || isAtOutsideAuthPage) {
          router.replace('/(tabs)');
          return; 
        }
      }
    } else {
      // KONDISI C: BELUM LOGIN (UNAUTHENTICATED)
      const isPublicZone = inAuthGroup || inOnboarding;
      if (!isPublicZone) {
        router.replace('/');
        return; 
      }
    }
    
    // Lepas Splash Screen hanya saat posisi rute sudah aman
    SplashScreen.hideAsync();
  }, [appIsReady, fontsLoaded, fontError, token, mfaEnabled, mfaVerified, rootNavigationState?.key, segments]);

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
