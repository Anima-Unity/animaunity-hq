import { Stack } from 'expo-router';

export default function SettingsLayout() {
  return (
    <Stack>
      {/* 1. Ini akan membaca index.tsx sebagai halaman default /profile/settings */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      
      {/* 2. Halaman Edit Profil */}
      <Stack.Screen name="edit" options={{ headerShown: false }} />
      
      {/* 3. Modal Danger Zone */}
      <Stack.Screen 
        name="danger-zone" 
        options={{ 
          headerShown: false,
          presentation: 'transparentModal',
          animation: 'fade',
        }} 
      />
    </Stack>
  );
}
