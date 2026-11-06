// apps/mobile/src/features/profile/hooks/useAvatarUpload.ts
import { useState, useCallback } from 'react';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { useProfileStore } from '@/store/useProfileStore';
import { useAlertStore } from '@/store/useAlertStore'; // Import Store Baru

export function useAvatarUpload() {
  const [avatarUploading, setAvatarUploading] = useState(false);
  const updateAvatar = useProfileStore((state) => state.updateAvatar);
  const fetchCurrentUserProfile = useProfileStore((state) => state.fetchCurrentUserProfile);
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const pickImage = useCallback(async (source: 'camera' | 'gallery') => {
    try {
      const permFunc = source === 'camera' 
        ? ImagePicker.requestCameraPermissionsAsync 
        : ImagePicker.requestMediaLibraryPermissionsAsync;
      
      const { status } = await permFunc();
      if (status !== 'granted') {
        showAlert({
          type: 'ERROR',
          title: 'ACCESS_DENIED',
          message: `CRITICAL: Execution aborted. Please allow ${source.toUpperCase()} protocol access within your system settings.`,
          buttons: [{ text: 'ACKNOWLEDGE', onPress: () => hideAlert() }]
        });
        return;
      }

      const launchFunc = source === 'camera' 
        ? ImagePicker.launchCameraAsync 
        : ImagePicker.launchImageLibraryAsync;

      const result = await launchFunc({ 
        mediaTypes: ['images'], 
        allowsEditing: true, 
        aspect: [1, 1], 
        quality: 0.8 
      });
      
      if (result.canceled || !result.assets?.length) return;

      setAvatarUploading(true);
      await updateAvatar(result.assets[0].uri);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      showAlert({
        type: 'SUCCESS',
        title: 'AVATAR_SYNCHRONIZED',
        message: 'Dossier media segment has been written and encrypted into core storage nodes successfully.',
        buttons: [{ text: 'OK', onPress: () => hideAlert() }]
      });
      
      fetchCurrentUserProfile();
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showAlert({
        type: 'ERROR',
        title: 'UPLOAD_FAILED',
        message: error?.message || 'An unexpected protocol timeout occurred during data stream compression.',
        buttons: [{ text: 'ACKNOWLEDGE', onPress: () => hideAlert() }]
      });
    } finally {
      setAvatarUploading(false);
    }
  }, [updateAvatar, fetchCurrentUserProfile, showAlert, hideAlert]);

  const handleAvatarPress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Transformasi Action Sheet bawaan menjadi Custom System Menu Alert
    showAlert({
      type: 'SYSTEM',
      title: 'UPDATE_DOSSIER_MEDIA',
      message: 'Select an interface terminal point source to update your identity profile avatar.',
      buttons: [
        { 
          text: '📷 CAMERA_CAPTURE', 
          onPress: () => {
            hideAlert();
            pickImage('camera');
          } 
        },
        { 
          text: '🖼️ MEDIA_LIBRARY', 
          onPress: () => {
            hideAlert();
            pickImage('gallery');
          } 
        },
        { 
          text: 'ABORT_OPERATION', 
          style: 'cancel',
          onPress: () => hideAlert() 
        },
      ],
    });
  }, [pickImage, showAlert, hideAlert]);

  return { avatarUploading, handleAvatarPress };
}
