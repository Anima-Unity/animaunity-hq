import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColor } from '@/hooks/useThemeColor';
import LoginForm from '@/features/auth/components/LoginForm';

export default function LoginScreen() {
  const bg = useThemeColor({}, 'background');

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: bg }]}>
      <LoginForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
