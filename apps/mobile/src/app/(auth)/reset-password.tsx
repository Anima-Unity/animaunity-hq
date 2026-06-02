import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PALETTE } from '@/constants/Colors';
import ResetPasswordForm from '@/features/auth/components/ResetPasswordForm';

export default function ResetPasswordScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ResetPasswordForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
});
