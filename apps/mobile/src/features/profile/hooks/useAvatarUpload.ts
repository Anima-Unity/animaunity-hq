import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { useProfileStore } from '@/store/useProfileStore';

export function useAvatarUpload() {
  const [avatarUploading, setAvatarUploading] = useState(false);
  const updateAvatar = useProfileStore((state) => state.updateAvatar);
  const fetchCurrentUserProfile = useProfileStore((state) => state.fetchCurrentUserProfile);

  const pickImage = useCallback(async (source: 'camera' | 'gallery') => {
    try {
      const permFunc = source === 'camera' 
        ? ImagePicker.requestCameraPermissionsAsync 
        : ImagePicker.requestMediaLibraryPermissionsAsync;
      
      const { status } = await permFunc();
      if (status !== 'granted') {
        Alert.alert('Access Needed', `Please allow ${source} access in Settings.`);
        return;
      }

      const launchFunc = source === 'camera' 
        ? ImagePicker.launchCameraAsync 
        : ImagePicker.launchImageLibraryAsync;

      const result = await launchFunc({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.8 });
      if (result.canceled || !result.assets?.length) return;

      setAvatarUploading(true);
      await updateAvatar(result.assets[0].uri);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('Photo Updated! 🎉', 'Your profile photo has been saved.');
      fetchCurrentUserProfile();
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Upload Failed', error?.message || 'Something went wrong.');
    } finally {
      setAvatarUploading(false);
    }
  }, [updateAvatar, fetchCurrentUserProfile]);

  const handleAvatarPress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert('Update Profile Photo', 'Choose where to pick your photo from.', [
      { text: '📷 Take a Photo', onPress: () => pickImage('camera') },
      { text: '🖼️ Choose from Gallery', onPress: () => pickImage('gallery') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  }, [pickImage]);

  return { avatarUploading, handleAvatarPress };
}