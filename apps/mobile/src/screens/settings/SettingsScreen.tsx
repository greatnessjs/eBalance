import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Banknote,
  ChevronRight,
  LogOut,
  MessageSquareText,
  Moon,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react-native';
import type { SettingsStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';
import { useLogoutMutation } from '../../api/auth/useAuth';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { useToast } from '../../hooks/useToast';

type Props = NativeStackScreenProps<SettingsStackParamList, 'Settings'>;

function SettingsRow({
  icon: Icon,
  iconColor,
  label,
  value,
  onPress,
}: {
  icon: LucideIcon;
  iconColor: string;
  label: string;
  value?: string;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable onPress={onPress} style={[styles.row, { borderBottomColor: theme.colors.border }]}>
      <View style={[styles.rowIcon, { backgroundColor: `${iconColor}1F` }]}>
        <Icon size={17} color={iconColor} strokeWidth={2.2} />
      </View>
      <Text style={[styles.rowLabel, { color: theme.colors.textPrimary }]}>{label}</Text>
      {value ? <Text style={{ color: theme.colors.textSecondary, marginRight: 6 }}>{value}</Text> : null}
      <ChevronRight size={18} color={theme.colors.textSecondary} />
    </Pressable>
  );
}

export function SettingsScreen({ navigation }: Props) {
  const theme = useTheme();
  const themeMode = useThemeStore((s) => s.themeMode);
  const setThemeMode = useThemeStore((s) => s.setThemeMode);
  const user = useAuthStore((s) => s.user);
  const logoutMutation = useLogoutMutation();
  const toast = useToast();

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: theme.spacing.lg }}>
      <ScreenHeader title="Settings" />
      <View style={styles.profileCard}>
        <Avatar name={user?.fullName ?? '?'} size={56} />
        <View style={{ marginLeft: 14 }}>
          <Text style={{ color: theme.colors.textPrimary, fontWeight: '700', fontSize: theme.typography.sizes.md }}>
            {user?.fullName ?? 'eBalance User'}
          </Text>
          <Text style={{ color: theme.colors.textSecondary, marginTop: 2 }}>{user?.email}</Text>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>PREFERENCES</Text>
      <View style={[styles.section, { backgroundColor: theme.colors.surface, borderRadius: theme.radii.md }]}>
        <SettingsRow
          icon={Banknote}
          iconColor={theme.colors.income}
          label="Currency"
          value="NGN"
          onPress={() => navigation.navigate('CurrencySetting')}
        />
        {Platform.OS === 'android' ? (
          <SettingsRow
            icon={MessageSquareText}
            iconColor={theme.colors.primary}
            label="SMS Auto-Detect"
            onPress={() => navigation.navigate('SmsPermissionSettings')}
          />
        ) : null}
        <SettingsRow
          icon={Moon}
          iconColor={theme.colors.accent}
          label="Appearance"
          value={themeMode === 'system' ? 'System' : themeMode === 'dark' ? 'Dark' : 'Light'}
          onPress={() => setThemeMode(themeMode === 'light' ? 'dark' : themeMode === 'dark' ? 'system' : 'light')}
        />
      </View>

      <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>SECURITY</Text>
      <View style={[styles.section, { backgroundColor: theme.colors.surface, borderRadius: theme.radii.md }]}>
        <SettingsRow icon={ShieldCheck} iconColor={theme.colors.primary} label="Privacy & Security" onPress={() => undefined} />
      </View>

      <Button
        label="Log Out"
        icon={LogOut}
        variant="ghost"
        style={{ marginTop: 32 }}
        loading={logoutMutation.isPending}
        onPress={() => logoutMutation.mutate(undefined, { onSuccess: () => toast.info('Logged out') })}
      />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 0.5,
    marginBottom: 8,
    marginTop: 4,
  },
  section: {
    overflow: 'hidden',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  rowIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    flex: 1,
    fontWeight: '600',
  },
});
