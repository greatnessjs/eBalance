import React from 'react';
import { Text, View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import type { SpendingTrendPoint } from '@ebalance/shared';
import { useTheme } from '../../theme/useTheme';

interface TrendLineChartProps {
  data: SpendingTrendPoint[];
}

export function TrendLineChart({ data }: TrendLineChartProps) {
  const theme = useTheme();

  if (data.length === 0) {
    return (
      <Text style={{ color: theme.colors.textSecondary, textAlign: 'center', padding: 24 }}>
        Not enough history yet to show a trend.
      </Text>
    );
  }

  const expensePoints = data.map((point) => ({ value: point.expense / 100, label: point.label.slice(5) }));
  const incomePoints = data.map((point) => ({ value: point.income / 100 }));

  return (
    <View>
      <LineChart
        data={expensePoints}
        data2={incomePoints}
        color={theme.colors.expense}
        color2={theme.colors.income}
        thickness={3}
        curved
        hideDataPoints={false}
        yAxisTextStyle={{ color: theme.colors.textSecondary }}
        xAxisLabelTextStyle={{ color: theme.colors.textSecondary, fontSize: 10 }}
        noOfSections={4}
        spacing={48}
        initialSpacing={16}
      />
    </View>
  );
}
