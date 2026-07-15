import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronRight, MessageSquareText } from 'lucide-react-native';
import { useTheme } from '../../theme/useTheme';
import { useSmsPermissionStore } from '../../store/smsPermissionStore';
import { useRootNavigation } from '../../navigation/useRootNavigation';

/** Non-intrusive, dismissible-by-navigation banner nudging Android users
 * toward enabling SMS auto-detect. Never shown on iOS, where the feature
 * doesn't exist (see SmsPasteScreen for the iOS equivalent flow). */
export function SmsPermissionBanner() {
  const theme = useTheme();
  const navigation = useRootNavigation();
  const status = useSmsPermissionStore((s) => s.status);

  if (Platform.OS !== 'android' || status === 'granted') return null;

  return (
    <Pressable
      onPress={() => navigation.navigate('Main', { screen: 'SettingsTab', params: { screen: 'SmsPermissionSettings' } })}
      style={[styles.banner, { backgroundColor: theme.colors.accent }]}
    >
      <View style={styles.iconWrap}>
        <MessageSquareText size={18} color="#1A1A1A" strokeWidth={2.2} />
      </View>
      <View style={styles.textWrap}>
        <Text style={{ color: '#1A1A1A', fontWeight: '700' }}>Auto-detect: Off</Text>
        <Text style={{ color: '#1A1A1A', fontSize: theme.typography.sizes.xs }}>
          Turn on SMS auto-detect to skip manual entry.
        </Text>
      </View>
      <ChevronRight size={18} color="#1A1A1A" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    gap: 10,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26,26,26,0.12)',
  },
  textWrap: {
    flex: 1,
  },
});
