import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function VerifyEmailScreen() {
  // 1. Ekstrak token dari URL secara otomatis
  const { token } = useLocalSearchParams();
  const router = useRouter();
  
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('DECRYPTING CREDENTIALS...');

  useEffect(() => {
    if (!token) return;

    const verifyToken = async () => {
      try {
        // 2. Tembak API Backend Kotlin lo
        // Note: Sesuaikan URL dengan IP lokal lo atau panggil util/api.ts lo nanti
        const response = await fetch('http://localhost:8080/api/v1/auth/email/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        });

        if (response.ok) {
          setStatus('success');
          setMessage('IDENTITY CONFIRMED. WELCOME TO ANIMA UNITY.');
        } else {
          setStatus('error');
          setMessage('INVALID OR EXPIRED TOKEN.');
        }
      } catch (error) {
        setStatus('error');
        setMessage('NETWORK ERROR. FAILED TO VERIFY.');
      }
    };

    verifyToken();
  }, [token]);

  return (
    <View style={styles.container}>
      {/* Dark Bento Box Style */}
      <View style={styles.bentoBox}>
        <Text style={styles.headerText}>SYSTEM VERIFICATION</Text>
        
        <View style={styles.content}>
          {status === 'loading' && <ActivityIndicator size="large" color="#00FF41" />}
          <Text style={styles.statusText}>{message}</Text>
        </View>

        {status !== 'loading' && (
          <Pressable 
            style={styles.brutalistButton} 
            onPress={() => router.replace('/(auth)/login')}
          >
            <Text style={styles.buttonText}>
              {status === 'success' ? 'PROCEED TO LOGIN' : 'BACK TO SAFETY'}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    justifyContent: 'center',
    padding: 24,
  },
  bentoBox: {
    backgroundColor: '#121212',
    borderWidth: 3,
    borderColor: '#333',
    borderBottomWidth: 8,
    borderRightWidth: 8,
    padding: 24,
  },
  headerText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
    borderBottomWidth: 2,
    borderColor: '#333',
    paddingBottom: 12,
    marginBottom: 24,
  },
  content: {
    minHeight: 120,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  statusText: {
    color: '#E0E0E0',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 1,
  },
  brutalistButton: {
    backgroundColor: '#00FF41', // Neon green accent
    padding: 16,
    borderWidth: 2,
    borderColor: '#000',
    marginTop: 24,
    alignItems: 'center',
  },
  buttonText: {
    color: '#000',
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 1,
  }
});
