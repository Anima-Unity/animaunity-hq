import React from 'react';
import { StyleSheet, View, Text, Pressable, Image, Platform, Dimensions } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ProcessedVetSpot } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
export const CARD_WIDTH = SCREEN_WIDTH * 0.82;
export const CARD_SPACING = 12;
export const SNAP_OFFSET = CARD_WIDTH + CARD_SPACING;

interface VetCardItemProps {
  item: ProcessedVetSpot;
  isSelected: boolean;
  onPressCard: () => void;
  onRouteGoogleMaps: () => void;
  onWhatsApp: () => void;
  onBook: () => void;
}

export function VetCardItem({
  item,
  isSelected,
  onPressCard,
  onRouteGoogleMaps,
  onWhatsApp,
  onBook,
}: VetCardItemProps) {
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');

  return (
    <Pressable
      onPress={onPressCard}
      style={[
        styles.spotCard,
        { backgroundColor: cardBg, borderColor: isSelected ? item.color : borderDefault },
        isSelected && styles.spotCardActive,
      ]}
    >
      <View style={styles.cardImageContainer}>
        {item.bannerUrl || item.imageUrl ? (
          <Image source={{ uri: item.bannerUrl || item.imageUrl }} style={styles.cardImage} />
        ) : (
          <View style={[styles.cardImage, { backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' }]}>
            <MaterialCommunityIcons name="hospital-building" size={40} color="#94A3B8" />
          </View>
        )}

        <View
          style={[
            styles.statusBadge,
            { backgroundColor: item.isOpen ? '#059669' : '#DC2626' },
          ]}
        >
          <Text style={styles.statusBadgeText}>
            {item.isOpen ? 'Buka Hari Ini' : 'Tutup'}
          </Text>
        </View>

        {item.isEmergency24h && (
          <View style={styles.emergencyBadge}>
            <MaterialCommunityIcons name="ambulance" size={12} color="#FFFFFF" />
            <Text style={styles.emergencyText}>IGD 24 Jam</Text>
          </View>
        )}

        <View style={styles.etaPill}>
          <Ionicons name="car" size={11} color="#FFFFFF" />
          <Text style={styles.etaPillText}>
            {item.distanceStr} • {item.etaStr}
          </Text>
        </View>
      </View>

      <View style={styles.cardInfo}>
        <View style={styles.cardTitleRow}>
          <Text style={[styles.spotName, { color: textColor }]} numberOfLines={1}>
            {item.name}
          </Text>
          <View style={styles.ratingBox}>
            <Ionicons name="star" size={13} color="#EAB308" />
            <Text style={[styles.ratingText, { color: textColor }]}>
              {item.rating.toFixed(1)}
            </Text>
            <Text style={[styles.reviewsCount, { color: textSecondary }]}>
              ({item.totalReviews})
            </Text>
          </View>
        </View>

        <Text style={[styles.doctorText, { color: item.color }]} numberOfLines={1}>
          👨‍⚕️ {item.doctorInCharge}
        </Text>

        <Text style={[styles.addressText, { color: textSecondary }]} numberOfLines={1}>
          📍 {item.address}
        </Text>

        <View style={styles.tagsRow}>
          {item.facilities.slice(0, 3).map((facility, fIdx) => (
            <View
              key={fIdx}
              style={[styles.tagPill, { backgroundColor: `${item.color}15` }]}
            >
              <Text style={[styles.tagText, { color: item.color }]}>{facility}</Text>
            </View>
          ))}
        </View>

        <View style={styles.actionRow}>
          {/* Tombol Buka Rute Google Maps */}
          <Pressable
            onPress={onRouteGoogleMaps}
            style={[styles.actionIconBtn, { borderColor: borderDefault }]}
            hitSlop={4}
          >
            <Ionicons name="navigate-outline" size={15} color="#2563EB" />
            <Text style={[styles.actionBtnText, { color: textColor }]}>Rute</Text>
          </Pressable>

          {/* Tombol WhatsApp */}
          <Pressable
            onPress={onWhatsApp}
            style={[styles.actionIconBtn, { borderColor: borderDefault }]}
            hitSlop={4}
          >
            <Ionicons name="logo-whatsapp" size={15} color="#16A34A" />
            <Text style={[styles.actionBtnText, { color: textColor }]}>Chat</Text>
          </Pressable>

          {/* Tombol Buat Janji */}
          <Pressable
            onPress={onBook}
            style={[styles.bookBtn, { backgroundColor: item.color }]}
          >
            <Text style={styles.bookBtnText}>Buat Janji</Text>
            <Ionicons name="calendar-outline" size={13} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  spotCard: {
    width: CARD_WIDTH,
    borderRadius: 20,
    borderWidth: 1.4,
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.14, shadowRadius: 14 },
      android: { elevation: 6 },
    }),
  },
  spotCardActive: { borderWidth: 2.2 },
  cardImageContainer: { width: '100%', height: 104, position: 'relative' },
  cardImage: { width: '100%', height: 100, backgroundColor: '#E2E8F0' },
  statusBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  statusBadgeText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 9.5 },
  emergencyBadge: {
    position: 'absolute',
    top: 10,
    left: 96,
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  emergencyText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 9.5 },
  etaPill: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.82)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  etaPillText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 10 },
  cardInfo: { padding: 12, gap: 5 },
  cardTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  spotName: { fontFamily: THEME.font.bold, fontSize: 14.5, letterSpacing: -0.2, flex: 1 },
  ratingBox: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { fontFamily: THEME.font.bold, fontSize: 11.5 },
  reviewsCount: { fontFamily: THEME.font.medium, fontSize: 10.5 },
  doctorText: { fontFamily: THEME.font.bold, fontSize: 11.5 },
  addressText: { fontFamily: THEME.font.medium, fontSize: 10.5 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 5, marginVertical: 2 },
  tagPill: { paddingHorizontal: 7, paddingVertical: 2.5, borderRadius: 5 },
  tagText: { fontFamily: THEME.font.bold, fontSize: 9.5 },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  actionIconBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 9,
    borderWidth: 1.2,
  },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 11 },
  bookBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
    borderRadius: 9,
  },
  bookBtnText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 11.5 },
});
