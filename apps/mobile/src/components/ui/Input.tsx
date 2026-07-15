import React from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { useTheme } from '../../theme/useTheme';

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  icon?: LucideIcon;
}

export function Input({ label, error, icon: Icon, style, ...rest }: InputProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm }]}>
        {label}
      </Text>
      <View
        style={[
          styles.inputWrap,
          {
            borderColor: error ? theme.colors.expense : theme.colors.border,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radii.sm,
          },
        ]}
      >
        {Icon ? <Icon size={18} color={theme.colors.textSecondary} strokeWidth={2} style={styles.icon} /> : null}
        <TextInput
          placeholderTextColor={theme.colors.textSecondary}
          style={[
            styles.input,
            {
              color: theme.colors.textPrimary,
              fontSize: theme.typography.sizes.md,
            },
            style,
          ]}
          {...rest}
        />
      </View>
      {error ? (
        <Text style={[styles.error, { color: theme.colors.expense, fontSize: theme.typography.sizes.xs }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 6,
    fontWeight: '500',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  icon: {
    marginLeft: 14,
  },
  input: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  error: {
    marginTop: 4,
  },
});
