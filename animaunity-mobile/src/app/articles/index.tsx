// apps/mobile/src/app/directory/intel-docs.tsx atau lokasi file IntelDocsScreen Anda
import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // Diimpor utuh dan aman
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

interface Article {
  id: string;
  title: string;
  metaDescription: string;
  publishedAt: string;
  readingTime: string;
  category: string;
  viewsCount: number;
}

export default function IntelDocsScreen() {
  const router = useRouter();

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');

  // KOMPLEKSITAS METADATA BARU: Data edukasi modern untuk penanganan medis & panduan hewan
  const ARTICLES: Article[] = [
    {
      id: 'uuid-art-1',
      title: 'First Aid Protocol: Feline Fracture',
      metaDescription: 'Standard operating procedures and critical measures for handling feline bone fractures safely during emergency field operations.',
      publishedAt: 'May 4, 2026',
      readingTime: '5 min read',
      category: 'Medical Care',
      viewsCount: 342
    },
    {
      id: 'uuid-art-2',
      title: 'Understanding Canine Anxiety',
      metaDescription: 'An essential behaviorist guide to identifying stress signals and implementing calming techniques for newly rescued dogs.',
      publishedAt: 'June 18, 2026',
      readingTime: '8 min read',
      category: 'Behavioral',
      viewsCount: 512
    }
  ];

  // Premium Micro-interaction Animation Scale Physics (Anti-Crash)
  const backScale = useRef(new Animated.Value(1)).current;

  // Track daftar animasi pegas dinamis untuk kartu artikel
  const scaleAnims = useRef<{ [key: string]: Animated.Value }>({}).current;
  ARTICLES.forEach((art) => {
    if (!scaleAnims[art.id]) {
      scaleAnims[art.id] = new Animated.Value(1);
    }
  });

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER SECTION (CLEAN MINIMALIST) ================= */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <Animated.View style={{ transform: [{ scale: backScale }] }}>
          <Pressable 
            onPressIn={() => createPressAnimation(backScale, 0.92).start()}
            onPressOut={() => createPressAnimation(backScale, 1).start()}
            onPress={() => router.back()} 
            style={styles.backBtn}
            hitSlop={12}
          >
            <Ionicons name="arrow-back" size={24} color={textColor} />
          </Pressable>
        </Animated.View>
        
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Knowledge Base</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Education Docs</Text>
        </View>
      </View>

      {/* ================= SCROLLABLE KNOWLEDGE MATERIALS ================= */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {ARTICLES.map((art) => {
          const itemScale = scaleAnims[art.id];

          return (
            <View key={art.id} style={styles.cardWrapper}>
              <Pressable
                onPressIn={() => createPressAnimation(itemScale, 0.97).start()}
                onPressOut={() => createPressAnimation(itemScale, 1).start()}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  console.log('Read report ID:', art.id);
                }}
              >
                <Animated.View style={{ transform: [{ scale: itemScale }] }}>
                  <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false} style={styles.artCard}>
                    
                    {/* Top Layer Info Chips */}
                    <View style={styles.artTop}>
                      <View style={[styles.categoryChip, { backgroundColor: subtleBgPrimary }]}>
                        <Text style={[styles.categoryText, { color: primaryTint }]}>{art.category}</Text>
                      </View>
                      <Text style={[styles.artDate, { color: textSecondaryColor }]}>
                        {art.publishedAt} • {art.readingTime}
                      </Text>
                    </View>
                    
                    {/* Judul & Deskripsi Artikel */}
                    <Text style={[styles.artTitle, { color: textColor }]}>{art.title}</Text>
                    <Text style={[styles.artDesc, { color: textSecondaryColor }]}>{art.metaDescription}</Text>
                    
                    <View style={[styles.divider, { backgroundColor: borderDefault }]} />

                    {/* Footer Row Actions */}
                    <View style={styles.artFooter}>
                      <View style={styles.metaLeft}>
                        <Ionicons name="eye-outline" size={13} color={textSecondaryColor} />
                        <Text style={[styles.viewsText, { color: textSecondaryColor }]}>{art.viewsCount} views</Text>
                      </View>
                      
                      <View style={styles.actionLinkRow}>
                        <Text style={[styles.readMore, { color: primaryTint }]}>Read Full Report</Text>
                        <Ionicons name="arrow-forward-outline" size={13} color={primaryTint} />
                      </View>
                    </View>

                  </BentoCard>
                </Animated.View>
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 24, // Sinkronisasi spasial grid horizontal 24px utama
    paddingTop: 8, 
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  backBtn: { 
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 6,
  },
  headerTitleWrap: { 
    flex: 1, 
  },
  sysTag: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    letterSpacing: -0.1, 
    marginBottom: 2, 
    textTransform: 'uppercase' 
  },
  headerTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 22, 
    letterSpacing: -0.4 
  },
  scrollContent: { 
    paddingHorizontal: 24, // Keselarasan hulu ke hilir aplikasi Anda
    paddingTop: 16,
    paddingBottom: 40
  },
  cardWrapper: {
    marginBottom: 14,
    overflow: 'visible'
  },
  artCard: { 
    paddingHorizontal: 16, 
    paddingVertical: 16 
  },
  artTop: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 12 
  },
  categoryChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  categoryText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  artDate: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
  },
  artTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 17, 
    letterSpacing: -0.3,
    marginBottom: 6 
  },
  artDesc: { 
    fontFamily: THEME.font.regular, 
    fontSize: 13, 
    lineHeight: 18, 
  },
  divider: {
    height: 1,
    marginVertical: 14,
    opacity: 0.4,
  },
  artFooter: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between' 
  },
  metaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  viewsText: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
  },
  actionLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2
  },
  readMore: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
  }
});
