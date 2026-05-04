import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Image, 
  TouchableOpacity,
  Platform,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AnimalCardProps {
  data: {
    id: number;
    name: string;
    breed: string;
    age: string;
    gender: string;
    image_url: string;
    distance: string;
    status: string;
    category: string;
  };
  onPress: () => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 54) / 2; // 20px padding + 14px gap

export default function AnimalCard({ data, onPress }: AnimalCardProps) {
  const genderIcon = data.gender === 'Jantan' ? 'male' : 'female';
  const genderColor = data.gender === 'Jantan' ? '#3B82F6' : '#EC4899';

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Image Container */}
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: data.image_url }} 
          style={styles.image}
          resizeMode="cover"
        />
        
        {/* Overlay untuk readability - menggunakan View dengan opacity */}
        <View style={styles.overlay} />

        {/* Favorite Button */}
        <TouchableOpacity 
          style={styles.favoriteButton}
          onPress={(e) => {
            e.stopPropagation();
            console.log('Favorite:', data.name);
          }}
        >
          <Ionicons name="heart-outline" size={20} color="white" />
        </TouchableOpacity>

        {/* Distance Badge */}
        <View style={styles.distanceBadge}>
          <Ionicons name="location" size={12} color="white" />
          <Text style={styles.distanceText}>{data.distance}</Text>
        </View>
      </View>

      {/* Info Container */}
      <View style={styles.infoContainer}>
        {/* Name and Gender */}
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {data.name}
          </Text>
          <View style={[styles.genderBadge, { backgroundColor: genderColor }]}>
            <Ionicons name={genderIcon} size={12} color="white" />
          </View>
        </View>

        {/* Breed */}
        <Text style={styles.breed} numberOfLines={1}>
          {data.breed}
        </Text>

        {/* Age */}
        <View style={styles.ageRow}>
          <Ionicons name="time-outline" size={12} color="#9CA3AF" />
          <Text style={styles.age}>{data.age}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    backgroundColor: 'white',
    borderRadius: 20,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  
  // Image Section
  imageContainer: {
    width: '100%',
    height: CARD_WIDTH * 1.2, // Aspect ratio 5:6
    position: 'relative',
    backgroundColor: '#F3F4F6',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  
  // Overlay menggunakan View biasa dengan background opacity
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  
  // Favorite Button
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },

  // Distance Badge
  distanceBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 4,
  },
  distanceText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600',
  },

  // Info Section
  infoContainer: {
    padding: 12,
    gap: 6,
  },
  
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: -0.3,
  },
  genderBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  breed: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  
  ageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  age: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
});