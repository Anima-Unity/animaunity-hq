import React from 'react';
import { StyleSheet, View, Text, Pressable, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface VetLocationRadarProps {
  locationName: string;
  loading: boolean;
  totalVetsFound: number;
  onRefreshLocation: () => void;
}

export function VetLocationRadar({
  locationName,
  loading,
  totalVetsFound,
  onRefreshLocation,
}: VetLocationRadarProps) {
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const successColor = useThemeColor({}, 'success');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');

  return (
    <View style={[styles.container, { backgroundColor: cardBg, borderColor: borderDefault }]}>
      <View style={styles.leftCol}>
        <View style={styles.badgeRow}>
          <View style={[styles.radarHalo, { backgroundColor: subtleBgSuccess }]}>
            <View style={[styles.radarDot, { backgroundColor: successColor }]} />
          </View>
          <Text style={[styles.radarLabel, { color: successColor }]}>RADAR TERDEKAT</Text>
        </View>

        <Text style={[styles.locationName, { color: textColor }]} numberOfLines={1}>
          {locationName}
        </Text>

        <Text style={[styles.metaSummary, { color: textSecondary }]}>
          Menampilkan {totalVetsFound} dokter & klinik dalam radius 10 km
        </Text>
      </View>

      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onRefreshLocation();
        }}
        style={[styles.refreshBtn, { backgroundColor: subtleBgPrimary, borderColor: borderDefault }]}
        hitSlop={8}
      >
        {loading ? (
          <ActivityIndicator size="small" color={primaryTint} />
        ) : (
          <Ionicons name="locate-outline" size={18} color={primaryTint} />
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 18,
    borderWidth: 1.2,
    padding: 14,
    gap: 12,
  },
  leftCol: {
    flex: 1,
    gap: 3,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  radarHalo: {
    width: 14,
    height: 14,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radarDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  radarLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  locationName: {
    fontFamily: THEME.font.bold,
    fontSize: 14.5,
    marginTop: 1,
  },
  metaSummary: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  refreshBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
