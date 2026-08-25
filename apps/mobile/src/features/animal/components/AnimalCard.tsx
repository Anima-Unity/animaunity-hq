import React, { memo, useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Image, 
  Pressable,
  Platform,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface AnimalCardProps {
  data: {
    id: number | string;
    name: string;
    breed: string;
    age: string;
    gender: string;
    image_url: string;
    distance: string;
    status?: string;
    category?: string;
  };
  onPress: () => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 44) / 2; // Grid 2 kolom yang presisi

function AnimalCard({ data, onPress }: AnimalCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderColor = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');

  const isMale = data.gender === 'Jantan' || data.gender === 'Male';
  const genderIcon = isMale ? 'male' : 'female';
  const genderColor = isMale ? '#3B82F6' : '#EC4899';

  const handleFavoritePress = (e: any) => {
    e.stopPropagation();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsFavorite((prev) => !prev);
  };

  return (
    <Pressable 
      onPress={onPress}
      style={({ pressed }) => [
        styles.container, 
        { 
          backgroundColor: cardBg,
          borderColor: borderColor,
          borderWidth: THEME.border.width,
        },
        pressed && styles.pressedState
      ]}
    >
      {/* Image Viewport */}
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: data.image_url }} 
          style={styles.image}
          resizeMode="cover"
        />
        
        {/* Soft Futuristic Overlay Gradient */}
        <View style={styles.overlay} />

        {/* Status Tag (If available) */}
        {data.status && (
          <View style={[styles.statusBadge, { backgroundColor: primaryTint }]}>
            <Text style={styles.statusText}>{data.status}</Text>
          </View>
        )}

        {/* Favorite Glass Button */}
        <Pressable 
          style={({ pressed }) => [
            styles.favoriteButton,
            pressed && { scale: 0.9 }
          ]}
          hitSlop={8}
          onPress={handleFavoritePress}
        >
          <Ionicons 
            name={isFavorite ? "heart" : "heart-outline"} 
            size={16} 
            color={isFavorite ? "#EF4444" : "#FFFFFF"} 
          />
        </Pressable>

        {/* Distance Glass Pill */}
        <View style={styles.distanceBadge}>
          <Ionicons name="navigate-outline" size={10} color="#FFFFFF" />
          <Text style={styles.distanceText}>{data.distance}</Text>
        </View>
      </View>

      {/* Info Telemetry Section */}
      <View style={styles.infoContainer}>
        {/* Name and Gender Pill */}
        <View style={styles.nameRow}>
          <Text style={[styles.name, { color: textColor }]} numberOfLines={1}>
            {data.name}
          </Text>
          <View style={[styles.genderBadge, { backgroundColor: genderColor + '18', borderColor: genderColor + '40' }]}>
            <Ionicons name={genderIcon} size={10} color={genderColor} />
          </View>
        </View>

        {/* Breed */}
        <Text style={[styles.breed, { color: textSecondary }]} numberOfLines={1}>
          {data.breed}
        </Text>

        {/* Meta / Age Row */}
        <View style={[styles.metaRow, { backgroundColor: cardBg }]}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={11} color={textSecondary} />
            <Text style={[styles.age, { color: textSecondary }]}>{data.age}</Text>
          </View>

          {data.category && (
            <Text style={[styles.categoryPill, { color: primaryTint }]}>
              {data.category}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}

export default memo(AnimalCard);

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: THEME.shadow.darkColor,
        shadowOffset: THEME.shadow.iosOffset,
        shadowOpacity: THEME.shadow.opacity,
        shadowRadius: THEME.shadow.radius,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  pressedState: {
    transform: [{ scale: 0.985 }],
    opacity: 0.94,
  },
  
  // Image Section
  imageContainer: {
    width: '100%',
    height: CARD_WIDTH * 1.1,
    position: 'relative',
    backgroundColor: '#F3F4F6',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  
  // Overlay Gradient
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
  },

  // Status Badge
  statusBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontFamily: THEME.font.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  
  // Favorite Button
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },

  // Distance Badge
  distanceBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    gap: 4,
  },
  distanceText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontFamily: THEME.font.bold,
  },

  // Info Section
  infoContainer: {
    padding: 10,
    gap: 3,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  name: {
    flex: 1,
    fontSize: 14,
    fontFamily: THEME.font.bold,
    letterSpacing: -0.2,
  },
  genderBadge: {
    width: 18,
    height: 18,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  breed: {
    fontSize: 11,
    fontFamily: THEME.font.medium,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  age: {
    fontSize: 10,
    fontFamily: THEME.font.regular,
  },
  categoryPill: {
    fontSize: 9,
    fontFamily: THEME.font.bold,
    textTransform: 'uppercase',
  },
});
