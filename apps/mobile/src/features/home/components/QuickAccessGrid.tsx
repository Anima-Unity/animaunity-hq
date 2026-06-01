import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

interface QuickAccessItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconBg: string;
  shadowBg: string;
  iconColor: string;
  route: string;
}

const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
  {
    id: 'report',
    title: 'Report',
    subtitle: 'File an incident',
    description: 'Report cases of animal abuse, abandonment, or emergencies in your area.',
    icon: 'megaphone',
    iconBg: PALETTE.coral,
    shadowBg: PALETTE.coral,
    iconColor: '#FFFFFF',
    route: '/report/create',
  },
  {
    id: 'vet',
    title: 'Vet Care',
    subtitle: 'Find a vet near you',
    description: 'Locate trusted veterinarians and clinics to keep your pet healthy and safe.',
    icon: 'medical',
    iconBg: PALETTE.purple,
    shadowBg: PALETTE.purple,
    iconColor: '#FFFFFF',
    route: '/vet',
  },
  {
    id: 'shelter',
    title: 'Shelters',
    subtitle: 'Safe drop-off points',
    description: 'Find nearby shelters and drop-off locations for animals in need.',
    icon: 'home',
    iconBg: PALETTE.yellow,
    shadowBg: PALETTE.yellow,
    iconColor: PALETTE.ink,
    route: '/shelters',
  },
  {
    id: 'donate',
    title: 'Donate',
    subtitle: 'Support Paw Fund',
    description: 'Contribute to rescue missions, medical care, and animal welfare programs.',
    icon: 'heart',
    iconBg: PALETTE.green,
    shadowBg: PALETTE.green,
    iconColor: PALETTE.ink,
    route: '/pawhelp',
  },
  {
    id: 'community',
    title: 'Community',
    subtitle: 'Join the forum',
    description: 'Connect with animal lovers, share stories, ask questions, and get support.',
    icon: 'chatbubbles',
    iconBg: PALETTE.ink,
    shadowBg: PALETTE.ink,
    iconColor: '#FFFFFF',
    route: '/community',
  },
  {
    id: 'guides',
    title: 'Guides',
    subtitle: 'Tips & articles',
    description: 'Read helpful guides and tips on pet care, adoption, and animal welfare.',
    icon: 'document-text',
    iconBg: PALETTE.teal,
    shadowBg: PALETTE.teal,
    iconColor: PALETTE.ink,
    route: '/articles',
  },
];

export function QuickAccessGrid() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>QUICK_ACCESS</Text>
      </View>
      <Text style={styles.sectionDesc}>
        Essential tools and resources to help animals and our community, anytime.
      </Text>

      <View style={styles.modGrid}>
        {QUICK_ACCESS_ITEMS.map((item) => (
          <View key={item.id} style={styles.cardWrapper}>
            <BentoCard
              bg={PALETTE.card}
              shadowBg={item.shadowBg}
              radius={20}
              onPress={() => router.push(item.route as any)}
              style={styles.modCard}
            >
              {/* DEKORATIF: Ikon watermark besar di background menggantikan Image URL */}
              <View style={styles.bgIconWrapper}>
                <Ionicons name={item.icon} size={110} color={item.iconBg} style={styles.bgIcon} />
              </View>
              
              <View style={styles.modContent}>
                <View style={[styles.modIcon, { backgroundColor: item.iconBg }]}>
                  <Ionicons name={item.icon} size={20} color={item.iconColor} />
                </View>
                <View style={styles.modTextGroup}>
                  <Text style={styles.modTitle} numberOfLines={1}>{item.title}</Text>
                  <Text style={[styles.modSubtitle, { color: item.iconBg }]} numberOfLines={1}>
                    {item.subtitle}
                  </Text>
                  <Text style={styles.modDescription} numberOfLines={4}>
                    {item.description}
                  </Text>
                </View>
              </View>
            </BentoCard>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 8 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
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
    marginBottom: 20,
  },
  modGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  cardWrapper: {
    width: '50%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  modCard: {
    width: '100%',
    minHeight: 230,
    padding: 0,
    overflow: 'hidden',
  },
  bgIconWrapper: {
    position: 'absolute',
    right: -15,
    bottom: -20,
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: -1,
  },
  bgIcon: {
    opacity: 0.08, // Sangat tipis & kontras aman, teks deskripsi di atasnya dijamin super terbaca!
    transform: [{ rotate: '-15deg' }], // Sedikit rotasi estetik khas Neo-Brutalisme
  },
  modContent: {
    flex: 1,
    padding: 16,
    justifyContent: 'flex-start',
  },
  modIcon: {
    width: 44, 
    height: 44, 
    borderRadius: 12,
    justifyContent: 'center', 
    alignItems: 'center',
  },
  modTextGroup: { marginTop: 12, flex: 1 },
  modTitle: {
    fontFamily: THEME.font.bold, 
    fontSize: 16,
    color: PALETTE.ink, 
    marginBottom: 2,
  },
  modSubtitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.3
  },
  modDescription: {
    fontFamily: THEME.font.mono, 
    fontSize: 11,
    color: PALETTE.gray, 
    lineHeight: 15,
  },
});
