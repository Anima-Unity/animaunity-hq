import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { PALETTE } from '@/constants/Colors';
import LoginForm from '@/features/auth/components/LoginForm';

export default function LoginScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <LoginForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
});
