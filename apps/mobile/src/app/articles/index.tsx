import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

interface Article {
  id: string;
  title: string;
  meta_description?: string;
  published_at?: string;
}

export default function IntelDocsScreen() {
  const router = useRouter();

  const ARTICLES: Article[] = [
    {
      id: 'uuid-art-1',
      title: 'FIRST_AID_PROTOCOL: FELINE_FRACTURE',
      meta_description: 'Standard operating procedures for handling feline bone fractures in the field.',
      published_at: '2026.05.04'
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={12} onPress={() => router.back()} style={styles.iconCard}>
          <Ionicons name="arrow-back" size={20} color={PALETTE.ink} />
        </BentoCard>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MOD_06 // KNOWLEDGE_BASE</Text>
          <Text style={styles.headerTitle}>INTEL_DOCS</Text>
        </View>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {ARTICLES.map((art) => (
          <BentoCard key={art.id} bg={PALETTE.card} shadowBg={PALETTE.teal} radius={20} style={styles.artCard}>
            <View style={styles.artTop}>
              <Text style={styles.artTag}>[ CLASSIFIED_INTEL ]</Text>
              <Text style={styles.artDate}>{art.published_at}</Text>
            </View>
            <Text style={styles.artTitle}>{art.title}</Text>
            <Text style={styles.artDesc}>{art.meta_description}</Text>
            <View style={styles.artFooter}>
              <Text style={styles.readMore}>ACCESS_FULL_REPORT</Text>
              <Ionicons name="chevron-forward" size={14} color={PALETTE.teal} />
            </View>
          </BentoCard>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  iconCard: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  headerTitleWrap: { flex: 1, alignItems: 'center' },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.teal, letterSpacing: 1 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 18, color: PALETTE.ink },
  artCard: { padding: 20, marginBottom: 16 },
  artTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  artTag: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.teal },
  artDate: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.gray },
  artTitle: { fontFamily: THEME.font.bold, fontSize: 15, color: PALETTE.ink, marginBottom: 8 },
  artDesc: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.gray, lineHeight: 16, marginBottom: 20 },
  artFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
  readMore: { fontFamily: THEME.font.bold, fontSize: 9, color: PALETTE.teal, marginRight: 6 }
});
