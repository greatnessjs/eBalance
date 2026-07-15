import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChartPie, TrendingUp } from 'lucide-react-native';
import { useTheme } from '../../theme/useTheme';
import { useCategoryBreakdownQuery, useSpendingTrendQuery } from '../../api/analytics/useAnalytics';
import { PieBreakdownChart } from '../../components/charts/PieBreakdownChart';
import { TrendLineChart } from '../../components/charts/TrendLineChart';
import { Card } from '../../components/ui/Card';
import { ScreenHeader } from '../../components/ui/ScreenHeader';

function SectionHeader({ icon: Icon, title, color }: { icon: typeof ChartPie; title: string; color: string }) {
  const theme = useTheme();
  return (
    <View style={styles.sectionHeader}>
      <View style={[styles.sectionIcon, { backgroundColor: `${color}1F` }]}>
        <Icon size={16} color={color} strokeWidth={2.2} />
      </View>
      <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>{title}</Text>
    </View>
  );
}

export function AnalyticsScreen() {
  const theme = useTheme();
  const { data: breakdown } = useCategoryBreakdownQuery();
  const { data: trend } = useSpendingTrendQuery('6m');

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: theme.spacing.lg }}>
        <ScreenHeader title="Analytics" />

        <SectionHeader icon={ChartPie} title="Spending by Category" color={theme.colors.primary} />
        <Card style={{ marginBottom: 24 }}>
          <PieBreakdownChart data={breakdown ?? []} />
        </Card>

        <SectionHeader icon={TrendingUp} title="6-Month Trend" color={theme.colors.accent} />
        <Card>
          <TrendLineChart data={trend ?? []} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  sectionIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 17,
  },
});
