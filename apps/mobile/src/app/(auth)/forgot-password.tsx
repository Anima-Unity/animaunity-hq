import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { PALETTE } from '@/constants/Colors';
import ForgotPasswordForm from '@/features/auth/components/ForgotPasswordForm';

export default function ForgotPasswordScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ForgotPasswordForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
});
