import React from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function PetDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const appBackground = useThemeColor({}, 'background');
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderColor = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]}>
      <View style={[styles.header, { borderBottomColor: borderColor }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color={textColor} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: textColor }]}>Telemetry Profile</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.profileCard, { backgroundColor: cardBg, borderColor }]}>
          <View style={[styles.avatarBorder, { borderColor: primaryTint }]}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=300&auto=format&fit=crop' }} 
              style={styles.avatar} 
            />
          </View>
          <Text style={[styles.petName, { color: textColor }]}>Registered Pet (ID: {id})</Text>
          <Text style={[styles.petBreed, { color: textSecondary }]}>Golden Retriever • 2 Years</Text>
        </View>

        <View style={[styles.infoBox, { backgroundColor: cardBg, borderColor }]}>
          <Text style={[styles.boxTitle, { color: primaryTint }]}>SYSTEM MICROCHIP ID</Text>
          <Text style={[styles.microchipCode, { color: textColor }]}>882-901-X</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12, borderBottomWidth: 1 },
  backBtn: { padding: 8, borderRadius: 8, backgroundColor: 'rgba(150,150,150,0.1)' },
  headerTitle: { fontSize: 16, fontFamily: THEME.font.bold },
  content: { padding: 20, gap: 16 },
  profileCard: { alignItems: 'center', padding: 24, borderRadius: 20, borderWidth: 1 },
  avatarBorder: { borderWidth: 2, borderRadius: 60, padding: 4 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  petName: { fontSize: 20, fontFamily: THEME.font.bold, marginTop: 12 },
  petBreed: { fontSize: 13, fontFamily: THEME.font.medium },
  infoBox: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 6 },
  boxTitle: { fontSize: 10, fontFamily: THEME.font.bold, letterSpacing: 0.8 },
  microchipCode: { fontSize: 18, fontFamily: THEME.font.bold },
});
