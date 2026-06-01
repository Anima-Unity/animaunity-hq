import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

const { width } = Dimensions.get('window');
const MOD_CARD_WIDTH = (width - 32 - 16) / 2;

const QUICK_ACCESS_ITEMS = [
  {
    id: 'report',
    title: 'Report',
    subtitle: 'File an incident',
    description: 'Report cases of animal abuse, abandonment, or emergencies in your area.',
    icon: 'megaphone' as const,
    iconBg: PALETTE.coral,
    shadowBg: PALETTE.coral,
    iconColor: '#FFFFFF',
    illustration:
      'https://sdmntpraustraliaeast.oaiusercontent.com/files/00000000-c760-71fa-815b-d8ca42994d47/raw?se=2026-06-01T00:13:42Z&sp=r&sv=2026-02-06&sr=b&scid=6324c646-2bd2-47c3-8c72-c15c70522fd3&skoid=8cb40e9f-389f-4cf6-afaa-e5bd4c7fd98c&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2026-05-31T00:25:11Z&ske=2026-06-02T00:25:11Z&sks=b&skv=2026-02-06&sig=RI8u55QCTpXBxP56hJbf0AIyi/4YOUyBclfbifzWO%2BI%3D',
    route: '/report/create',
  },
  {
    id: 'vet',
    title: 'Vet Care',
    subtitle: 'Find a vet near you',
    description: 'Locate trusted veterinarians and clinics to keep your pet healthy and safe.',
    icon: 'medical' as const,
    iconBg: PALETTE.purple,
    shadowBg: PALETTE.purple,
    iconColor: '#FFFFFF',
    illustration:
      'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmExZDJhNWUxN2UwODE5MTk5NjRiY2JhNTZhYjZjYzY6ZmlsZV8wMDAwMDAwMGYwZDQ3MjA2YmNlNGRkZDBkOWU0YjNmMyIsInRzIjoiMjA2MDUiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6IjhmOTFlZWQ2MDQyNGUyZjZhOGY2ZDgyNGU4OTljZDJmNDAxOGFhMzUyZWIwNmUyZjhlNjYyY2JlYTk2NGU5NTciLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcyI6bnVsbCwiY2RuIjpudWxsLCJmbiI6bnVsbCwiY2QiOm51bGwsImNwIjpudWxsLCJtYSI6bnVsbH0=',
    route: '/vet',
  },
  {
    id: 'shelter',
    title: 'Shelters',
    subtitle: 'Safe drop-off points',
    description: 'Find nearby shelters and drop-off locations for animals in need.',
    icon: 'home' as const,
    iconBg: PALETTE.yellow,
    shadowBg: PALETTE.yellow,
    iconColor: PALETTE.ink,
    illustration: 'https://i.pinimg.com/1200x/0e/71/f8/0e71f873e124c145ff78875cc09a3ada.jpg',
    route: '/shelters',
  },
  {
    id: 'donate',
    title: 'Donate',
    subtitle: 'Support Paw Fund',
    description: 'Contribute to rescue missions, medical care, and animal welfare programs.',
    icon: 'heart' as const,
    iconBg: PALETTE.green,
    shadowBg: PALETTE.green,
    iconColor: PALETTE.ink,
    illustration: 'https://undraw.co/api/illustrations/undraw_generosity_re_mow0.svg',
    route: '/pawhelp',
  },
  {
    id: 'community',
    title: 'Community',
    subtitle: 'Join the forum',
    description: 'Connect with animal lovers, share stories, ask questions, and get support.',
    icon: 'chatbubbles' as const,
    iconBg: PALETTE.ink,
    shadowBg: PALETTE.ink,
    iconColor: '#FFFFFF',
    illustration: 'https://undraw.co/api/illustrations/undraw_social_thinking_re_y8cc.svg',
    route: '/community',
  },
  {
    id: 'guides',
    title: 'Guides',
    subtitle: 'Tips & articles',
    description: 'Read helpful guides and tips on pet care, adoption, and animal welfare.',
    icon: 'document-text' as const,
    iconBg: PALETTE.teal,
    shadowBg: PALETTE.teal,
    iconColor: PALETTE.ink,
    illustration: 'https://undraw.co/api/illustrations/undraw_reading_list_re_bk72.svg',
    route: '/articles',
  },
];

export function QuickAccessGrid() {
  const router = useRouter();

  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>QUICK ACCESS</Text>
      </View>
      <Text style={styles.sectionDesc}>
        Essential tools and resources to help animals and our community, anytime.
      </Text>

      <View style={styles.modGrid}>
        {QUICK_ACCESS_ITEMS.map((item) => (
          <BentoCard
            key={item.id}
            bg={PALETTE.card}
            shadowBg={item.shadowBg}
            radius={20}
            onPress={() => router.push(item.route as any)}
            style={styles.modCard}
          >
            <Image
              source={{ uri: item.illustration }}
              style={styles.modIllustration}
              resizeMode="contain"
            />
            <View style={styles.modContent}>
              <View style={[styles.modIcon, { backgroundColor: item.iconBg }]}>
                <Ionicons name={item.icon} size={20} color={item.iconColor} />
              </View>
              <View style={styles.modTextGroup}>
                <Text style={styles.modTitle}>{item.title}</Text>
                <Text style={[styles.modSubtitle, { color: item.iconBg }]}>{item.subtitle}</Text>
                <Text style={styles.modDescription}>{item.description}</Text>
              </View>
            </View>
          </BentoCard>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 12,
    color: PALETTE.ink,
    letterSpacing: 1,
  },
  sectionDesc: {
    fontFamily: THEME.font.mono,
    fontSize: 12,
    color: PALETTE.gray,
    lineHeight: 18,
    marginBottom: 16,
  },
  modGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  modCard: {
    width: MOD_CARD_WIDTH,
    minHeight: 210,
    padding: 0,
    overflow: 'hidden',
    position: 'relative',
  },
  modIllustration: {
    position: 'absolute',
    right: -8,
    bottom: -8,
    width: MOD_CARD_WIDTH * 0.72,
    height: MOD_CARD_WIDTH * 0.72,
    opacity: 0.18,
  },
  modContent: {
    flex: 1,
    padding: 14,
    justifyContent: 'flex-start',
  },
  modIcon: {
    width: 48, height: 48, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center',
  },
  modTextGroup: { marginTop: 14 },
  modTitle: {
    fontFamily: THEME.font.bold, fontSize: 15,
    color: PALETTE.ink, marginBottom: 3,
  },
  modSubtitle: { fontFamily: THEME.font.bold, fontSize: 11, marginBottom: 6 },
  modDescription: {
    fontFamily: THEME.font.mono, fontSize: 10,
    color: PALETTE.gray, lineHeight: 15,
  },
});
