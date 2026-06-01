import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { PALETTE } from '@/constants/Colors';
import RegisterForm from '@/features/auth/components/RegisterForm';

export default function RegisterScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <RegisterForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
});
