import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Pressable, Alert, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface Props {
  petName: string;
  petBreed?: string;
  petPhotoUri?: string;
  onClose: () => void;
}

export default function AdoptionInquiryBottomSheet({ petName, petBreed, petPhotoUri, onClose }: Props) {
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');

  const [message, setMessage] = useState('');
  const charCount = message.length;
  const maxChars = 300;

  const handleSend = () => {
    if (!message.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      Alert.alert('Required', 'Please write an introduction message.');
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Inquiry Sent', `Your adoption application for ${petName} has been sent.`);
    onClose();
  };

  return (
    <View style={[styles.container, { backgroundColor: cardBg, borderColor: borderDefault, borderWidth: THEME.border.width }]}>
      <View style={[styles.dragHandle, { backgroundColor: borderDefault }]} />

      {/* Panel header — same close-button grammar as NotifDropdown.panelHeader */}
      <View style={styles.panelHeader}>
        <Text style={[styles.title, { color: textColor }]}>Send Adoption Inquiry</Text>
        <Pressable onPress={onClose} hitSlop={12}>
          <Ionicons name="close" size={18} color={textSecondary} />
        </Pressable>
      </View>

      <View style={[styles.divider, { backgroundColor: borderDefault, opacity: 0.5 }]} />

      {/* Pet identity row — avatarFrame pattern, same as ThreadCard authorRow */}
      <View style={styles.identityRow}>
        <View style={[styles.avatarFrame, { borderColor: borderDefault }]}>
          {petPhotoUri ? (
            <Image source={{ uri: petPhotoUri }} style={styles.avatarImg} />
          ) : (
            <View style={[styles.avatarFallback, { backgroundColor: subtleBgPrimary }]}>
              <Ionicons name="paw" size={16} color={primaryTint} />
            </View>
          )}
        </View>
        <View style={styles.identityMeta}>
          <Text style={[styles.petName, { color: textColor }]} numberOfLines={1}>{petName}</Text>
          {petBreed && (
            <Text style={[styles.petBreed, { color: textSecondary }]} numberOfLines={1}>{petBreed}</Text>
          )}
        </View>
      </View>

      <Text style={[styles.subtitle, { color: textSecondary }]}>
        Introduce yourself to the shelter or foster center. Include your experience with pets and your living situation.
      </Text>

      <TextInput
        style={[styles.input, { color: textColor, borderColor: borderDefault, backgroundColor: cardBg }]}
        placeholder="Hi, I'd love to give this pet a loving home because..."
        placeholderTextColor={textSecondary}
        multiline
        numberOfLines={5}
        maxLength={maxChars}
        value={message}
        onChangeText={setMessage}
      />
      <Text style={[styles.charCount, { color: textSecondary }]}>{charCount}/{maxChars}</Text>

      <Pressable
        style={({ pressed }) => [
          styles.submitBtn,
          { backgroundColor: message.trim() ? primaryTint : borderDefault },
          pressed && { opacity: 0.85 },
        ]}
        onPress={handleSend}
      >
        <Ionicons name="send" size={16} color="#FFFFFF" />
        <Text style={styles.btnText}>Submit Inquiry</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderTopLeftRadius: THEME.border.radius,
    borderTopRightRadius: THEME.border.radius,
    gap: 12,
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 4,
    opacity: 0.5,
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.2 },
  divider: { height: 1, marginHorizontal: -20 },

  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarFrame: {
    width: 44,
    height: 44,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
  },
  avatarImg: { width: '100%', height: '100%' },
  avatarFallback: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  identityMeta: { marginLeft: 10, flex: 1 },
  petName: { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: -0.1 },
  petBreed: { fontFamily: THEME.font.regular, fontSize: 11, marginTop: 1 },

  subtitle: { fontSize: 12, fontFamily: THEME.font.regular, lineHeight: 17 },

  input: {
    borderWidth: 1,
    borderRadius: THEME.border.smallRadius,
    padding: 12,
    height: 110,
    textAlignVertical: 'top',
    fontFamily: THEME.font.regular,
    fontSize: 13,
  },
  charCount: {
    fontSize: 10,
    fontFamily: THEME.font.regular,
    textAlign: 'right',
    marginTop: -6,
  },

  submitBtn: {
    height: 46,
    borderRadius: THEME.border.smallRadius,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  btnText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 13 },
});
