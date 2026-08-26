import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';

interface BrutalistInputProps extends TextInputProps {
  label: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
}

export default function BrutalistInput({
  label,
  iconName,
  isPassword = false,
  ...props
}: BrutalistInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      
      <View style={styles.inputBox}>
        {iconName && (
          <Ionicons name={iconName} size={20} color={PALETTE.ink} style={styles.inputIcon} />
        )}
        
        <TextInput
          style={styles.input}
          placeholderTextColor={PALETTE.gray}
          secureTextEntry={isPassword && !showPassword}
          {...props}
        />
        
        {isPassword && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
            <Ionicons name={showPassword ? "eye-off" : "eye"} size={20} color={PALETTE.ink} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inputGroup: { gap: 8, width: '100%' },
  inputLabel: { 
    fontSize: 10, 
    color: PALETTE.ink, 
    letterSpacing: 1,
    fontFamily: THEME.font.monoBold // Teks label pakai Mono
  },
  inputBox: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: PALETTE.card, 
    borderWidth: THEME.border.width, 
    borderColor: PALETTE.ink, 
    borderRadius: THEME.border.smallRadius + 4, 
    paddingHorizontal: 16, 
    height: 60 
  },
  inputIcon: { marginRight: 12 },
  input: { 
    flex: 1, 
    height: '100%', 
    color: PALETTE.ink, 
    fontSize: 14, 
    fontFamily: THEME.font.medium // Diubah dari bold ke medium — teks input tidak perlu setebal label/heading
  },
  eyeBtn: { padding: 8, marginLeft: 8 },
});
