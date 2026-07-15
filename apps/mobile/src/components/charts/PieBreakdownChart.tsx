import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';
import type { CategoryBreakdownItem } from '@ebalance/shared';
import { useTheme } from '../../theme/useTheme';
import { formatCompactMoney } from '../../services/currencyFormatter';

const FALLBACK_COLORS = ['#1F6F54', '#C9971F', '#C0392B', '#3DA57F', '#6B675F', '#E0B24A'];

interface PieBreakdownChartProps {
  data: CategoryBreakdownItem[];
}

export function PieBreakdownChart({ data }: PieBreakdownChartProps) {
  const theme = useTheme();

  const pieData = data.map((item, index) => ({
    value: item.total,
    color: item.color ?? FALLBACK_COLORS[index % FALLBACK_COLORS.length],
    text: `${Math.round(item.percentOfTotal)}%`,
  }));

  if (data.length === 0) {
    return (
      <Text style={{ color: theme.colors.textSecondary, textAlign: 'center', padding: 24 }}>
        No spending recorded this month yet.
      </Text>
    );
  }

  return (
    <View style={styles.container}>
      <PieChart data={pieData} donut radius={90} innerRadius={55} innerCircleColor={theme.colors.surface} />
      <View style={styles.legend}>
        {data.map((item, index) => (
          <View key={item.categoryId} style={styles.legendRow}>
            <View
              style={[styles.dot, { backgroundColor: item.color ?? FALLBACK_COLORS[index % FALLBACK_COLORS.length] }]}
            />
            <Text style={{ color: theme.colors.textPrimary, flex: 1 }}>{item.categoryName}</Text>
            <Text style={{ color: theme.colors.textSecondary }}>{formatCompactMoney(item.total)}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  legend: {
    width: '100%',
    marginTop: 16,
    gap: 8,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
