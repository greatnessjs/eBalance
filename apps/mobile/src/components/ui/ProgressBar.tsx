import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import type { BudgetProgress } from '@ebalance/shared';

interface ProgressBarProps {
  percentUsed: number;
  status: BudgetProgress['status'];
}

export function ProgressBar({ percentUsed, status }: ProgressBarProps) {
  const theme = useTheme();
  const fillColor =
    status === 'exceeded' ? theme.colors.expense : status === 'warning' ? theme.colors.accent : theme.colors.primary;
  const width = `${Math.min(100, Math.max(0, percentUsed))}%` as const;

  return (
    <View style={[styles.track, { backgroundColor: theme.colors.surfaceAlt, borderRadius: theme.radii.pill }]}>
      <View style={[styles.fill, { width, backgroundColor: fillColor, borderRadius: theme.radii.pill }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
