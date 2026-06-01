import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

interface HeaderBarProps {
  activeUser: { name?: string | null; role?: string | null } | null;
  avatarUri: string;
  notifVisible: boolean;
  unreadCount: number;
  onToggleNotif: () => void;
  onLayout: (y: number, height: number) => void;
}

export function HeaderBar({
  activeUser,
  avatarUri,
  notifVisible,
  unreadCount,
  onToggleNotif,
  onLayout,
}: HeaderBarProps) {
  return (
    <View
      style={styles.header}
      onLayout={(e) => {
        const { y, height } = e.nativeEvent.layout;
        onLayout(y, height);
      }}
    >
      <View style={styles.headerProfile}>
        <View style={styles.avatarWrap}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={16} style={styles.iconCard}>
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
          </BentoCard>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.sysTag}>ANIMA UNITY · CONNECTED</Text>
          <Text style={styles.greeting}>{activeUser?.name?.toUpperCase() || 'WELCOME BACK'}</Text>
          <View style={styles.badgeContainer}>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>LVL.1</Text>
            </View>
            <Text style={styles.roleText}>
              {activeUser?.role === 'admin' ? '[ ADMIN ]' : '[ MEMBER ]'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.notifBtnWrap}>
        <BentoCard
          bg={notifVisible ? PALETTE.coral : PALETTE.ink}
          shadowBg={PALETTE.coral}
          radius={16}
          onPress={onToggleNotif}
          style={styles.iconCard}
        >
          <Ionicons name="notifications-outline" size={20} color="#FFFFFF" />
          {unreadCount > 0 && <View style={styles.notifDot} />}
        </BentoCard>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerProfile: { flexDirection: 'row', alignItems: 'center' },
  avatarWrap: { width: 48, height: 48 },
  notifBtnWrap: { width: 48, height: 48 },
  iconCard: {
    width: '100%',
    height: '100%',
    padding: 0,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: { width: '100%', height: '100%' },
  headerText: { marginLeft: 16 },
  sysTag: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.green,
    letterSpacing: 1,
    marginBottom: 2,
  },
  greeting: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    color: PALETTE.ink,
    textTransform: 'uppercase',
  },
  badgeContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  levelBadge: {
    backgroundColor: PALETTE.ink,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
  },
  levelText: { fontFamily: THEME.font.monoBold, color: PALETTE.yellow, fontSize: 8 },
  roleText: {
    fontFamily: THEME.font.monoBold,
    color: PALETTE.gray,
    fontSize: 9,
    letterSpacing: 1,
  },
  notifDot: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PALETTE.coral,
    borderWidth: 1.5,
    borderColor: PALETTE.ink,
  },
});
