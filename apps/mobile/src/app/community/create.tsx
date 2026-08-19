import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TextInput, Pressable, 
  KeyboardAvoidingView, Platform, ActivityIndicator, ScrollView, Image 
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useCreatePost } from '@/features/community/hooks/useCreatePost';
import { TopicFilter } from '@/features/community/hooks/useCommunity';
import { useAuthStore } from '@/store/useAuthStore'; // Untuk menampilkan avatar user saat mengetik

const CATEGORIES: { label: string; value: TopicFilter }[] = [
  { label: 'Rescue Logs', value: 'RESCUE_LOGS' },
  { label: 'Vet Advice', value: 'VET_ADVICE' },
  { label: 'Urgent SOS', value: 'URGENT_SOS' },
];

export default function CreatePostScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { submitPost, isSubmitting } = useCreatePost();
  const { user } = useAuthStore(); 

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState<TopicFilter>('RESCUE_LOGS');

  // Theme Colors
  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');

  const isFormValid = title.trim().length > 5 && body.trim().length > 10;

  const handlePublish = async () => {
    if (!isFormValid || isSubmitting) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    const success = await submitPost(title.trim(), body.trim(), category);
    if (success) {
      router.back(); 
    } else {
      alert('Failed to publish. Please try again.');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: appBackground, paddingTop: insets.top }]}>
      
      {/* HEADER TIPE MODAL */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <View style={styles.headerLeft}>
          <Pressable onPress={() => router.back()} style={styles.iconBtn} hitSlop={10}>
            <Ionicons name="close" size={24} color={textColor} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: textColor }]}>New Discussion</Text>
        </View>
        
        <Pressable 
          onPress={handlePublish} 
          disabled={!isFormValid || isSubmitting}
          style={[
            styles.publishBtn, 
            { backgroundColor: isFormValid ? primaryTint : borderDefault + '40' }
          ]}
        >
          {isSubmitting ? (
            <ActivityIndicator size="small" color="#FFF" />
          ) : (
            <Text style={[
              styles.publishText, 
              { color: isFormValid ? '#FFF' : textSecondary }
            ]}>
              Publish
            </Text>
          )}
        </Pressable>
      </View>

      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView 
          style={styles.formContainer} 
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          
          {/* CATEGORY SELECTOR (MATCHING TOPIC FILTER PILL STYLE) */}
          <Text style={[styles.sectionLabel, { color: textSecondary }]}>Select Category</Text>
          <View style={styles.categoryWrap}>
            {CATEGORIES.map((cat) => {
              const isSelected = category === cat.value;
              return (
                <Pressable
                  key={cat.value}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setCategory(cat.value);
                  }}
                  style={[
                    styles.categoryPill,
                    { 
                      backgroundColor: isSelected ? primaryTint : 'transparent',
                      borderColor: isSelected ? primaryTint : borderDefault
                    }
                  ]}
                >
                  <Text style={[
                    styles.categoryText, 
                    { color: isSelected ? '#FFF' : textSecondary }
                  ]}>
                    {cat.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* SEAMLESS EDITOR AREA */}
          <View style={styles.editorArea}>
            {/* Opsi tambahan: Avatar user di samping editor agar lebih "sosial" */}
            <View style={styles.editorLeft}>
              <Image 
                source={{ uri: user?.avatarUrl || user?.avatar_url || `https://ui-avatars.com/api/?name=${user?.name || 'U'}&background=1A4D33&color=fff` }} 
                style={[styles.editorAvatar, { borderColor: borderDefault }]} 
              />
            </View>
            
            <View style={styles.editorRight}>
              {/* TITLE INPUT - LARGE BOLD (NO BORDER) */}
              <TextInput
                style={[styles.titleInput, { color: textColor }]}
                placeholder="Give your discussion a title..."
                placeholderTextColor={textSecondary}
                value={title}
                onChangeText={setTitle}
                maxLength={100}
                multiline
              />

              {/* BODY INPUT - REGULAR (NO BORDER) */}
              <TextInput
                style={[styles.bodyInput, { color: textColor }]}
                placeholder="Share details, ask for advice, or log a rescue operation. Be descriptive so others can help..."
                placeholderTextColor={textSecondary}
                value={body}
                onChangeText={setBody}
                multiline
                textAlignVertical="top"
              />
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - ALIGNED WITH COMMUNITY TYPOGRAPHY
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },
  
  // Header
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { padding: 4, marginLeft: -4 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 18, letterSpacing: -0.2 },
  publishBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 99 },
  publishText: { fontFamily: THEME.font.bold, fontSize: 14 },
  
  // Form Body
  formContainer: { flex: 1, padding: 20 },
  sectionLabel: { fontFamily: THEME.font.bold, fontSize: 11, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  
  // Pills (Senada dengan TopicFilterPill)
  categoryWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 28 },
  categoryPill: { paddingHorizontal: 16, height: 36, justifyContent: 'center', alignItems: 'center', borderRadius: 99, borderWidth: 1 },
  categoryText: { fontFamily: THEME.font.medium, fontSize: 13, letterSpacing: -0.1 },

  // Editor Area (Avatar + Inputs)
  editorArea: { flexDirection: 'row', gap: 12 },
  editorLeft: { paddingTop: 4 },
  editorAvatar: { width: 36, height: 36, borderRadius: 18, borderWidth: 1 },
  editorRight: { flex: 1, paddingBottom: 60 }, // Ruang ekstra di bawah untuk scroll
  
  titleInput: { fontFamily: THEME.font.bold, fontSize: 20, letterSpacing: -0.4, marginBottom: 8, lineHeight: 28, paddingTop: 6 },
  bodyInput: { fontFamily: THEME.font.regular, fontSize: 15, lineHeight: 24, minHeight: 150 }
});
