import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface Props {
  petName: string;
  onClose: () => void;
}

export default function AdoptionInquiryBottomSheet({ petName, onClose }: Props) {
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderColor = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');

  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (!message.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      Alert.alert("Required", "Please write an introduction message.");
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert("Inquiry Sent", `Your adoption application for ${petName} has been transmitted.`);
    onClose();
  };

  return (
    <View style={[styles.container, { backgroundColor: cardBg, borderColor }]}>
      <View style={styles.dragHandle} />
      <Text style={[styles.title, { color: textColor }]}>Adopt {petName}</Text>
      <Text style={[styles.subtitle, { color: textSecondary }]}>Send an inquiry message to the shelter or foster center.</Text>
      
      <TextInput
        style={[styles.input, { color: textColor, borderColor, backgroundColor: cardBg }]}
        placeholder="Introduce yourself and experience..."
        placeholderTextColor={textSecondary}
        multiline
        numberOfLines={4}
        value={message}
        onChangeText={setMessage}
      />

      <Pressable style={[styles.submitBtn, { backgroundColor: primaryTint }]} onPress={handleSend}>
        <Ionicons name="send" size={16} color="#FFF" />
        <Text style={styles.btnText}>Submit Inquiry</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, borderTopLeftRadius: 24, borderTopRightRadius: 24, borderWidth: 1, gap: 12 },
  dragHandle: { width: 36, height: 4, borderRadius: 2, backgroundColor: 'rgba(150,150,150,0.4)', alignSelf: 'center', marginBottom: 4 },
  title: { fontSize: 18, fontFamily: THEME.font.bold },
  subtitle: { fontSize: 12, fontFamily: THEME.font.medium },
  input: { borderWidth: 1, borderRadius: 12, padding: 12, height: 100, textAlignVertical: 'top' },
  submitBtn: { height: 44, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  btnText: { color: '#FFF', fontFamily: THEME.font.bold, fontSize: 13 },
});
