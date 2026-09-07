import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColor } from '@/hooks/useThemeColor';
import RegisterForm from '@/features/auth/components/RegisterForm';

export default function RegisterScreen() {
  const bg = useThemeColor({}, 'background');

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: bg }]}>
      <RegisterForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
