import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PALETTE } from '@/constants/Colors';
import MfaRecoveryForm from '@/features/auth/components/MfaRecoveryForm';

export default function MfaRecoveryScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <MfaRecoveryForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
});
