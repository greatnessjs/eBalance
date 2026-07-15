import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Landmark, Smartphone, Wallet, type LucideIcon } from 'lucide-react-native';
import type { AccountSource } from '@ebalance/shared';
import { useTheme } from '../../theme/useTheme';

const OPTIONS: { value: AccountSource; label: string; icon: LucideIcon }[] = [
  { value: 'CASH', label: 'Cash', icon: Wallet },
  { value: 'BANK', label: 'Bank', icon: Landmark },
  { value: 'WALLET', label: 'Wallet', icon: Smartphone },
];

interface AccountTypePickerProps {
  value: AccountSource;
  onChange: (value: AccountSource) => void;
}

export function AccountTypePicker({ value, onChange }: AccountTypePickerProps) {
  const theme = useTheme();

  return (
    <View style={styles.row}>
      {OPTIONS.map((option) => {
        const selected = option.value === value;
        const Icon = option.icon;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[
              styles.option,
              {
                backgroundColor: selected ? theme.colors.primary : theme.colors.surfaceAlt,
                borderRadius: theme.radii.md,
              },
            ]}
          >
            <Icon size={16} color={selected ? theme.colors.onPrimary : theme.colors.textSecondary} strokeWidth={2.2} />
            <Text style={{ color: selected ? theme.colors.onPrimary : theme.colors.textPrimary, fontWeight: '700' }}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  option: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
  },
});
