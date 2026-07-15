import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../../theme/useTheme';
import { Avatar } from '../../../components/ui/Avatar';
import { useAuthStore } from '../../../store/authStore';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function GreetingHeader() {
  const theme = useTheme();
  const user = useAuthStore((s) => s.user);
  const firstName = user?.fullName?.split(' ')[0] ?? 'there';

  return (
    <View style={styles.row}>
      <Avatar name={user?.fullName ?? '?'} />
      <View style={{ marginLeft: 12 }}>
        <Text style={{ color: theme.colors.textSecondary, fontSize: theme.typography.sizes.xs }}>
          {getGreeting()}
        </Text>
        <Text style={{ color: theme.colors.textPrimary, fontWeight: '700', fontSize: theme.typography.sizes.md }}>
          {firstName}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
});
