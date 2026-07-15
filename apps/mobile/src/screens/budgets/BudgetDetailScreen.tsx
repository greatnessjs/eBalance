import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BUDGET_THRESHOLD_PERCENTS } from '@ebalance/shared';
import { AlertTriangle } from 'lucide-react-native';
import type { BudgetsStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { useBudgetsQuery } from '../../api/budgets/useBudgets';
import { useBudgetNotificationsQuery } from '../../api/budgets/useBudgets';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Card } from '../../components/ui/Card';
import { CategoryIconBadge } from '../../components/ui/CategoryIconBadge';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { formatMoney } from '../../services/currencyFormatter';

type Props = NativeStackScreenProps<BudgetsStackParamList, 'BudgetDetail'>;

export function BudgetDetailScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { budgetId } = route.params;
  const { data: budgets } = useBudgetsQuery();
  const { data: notifications } = useBudgetNotificationsQuery(budgetId);
  const budgetProgress = budgets?.find((b) => b.budget.id === budgetId);

  if (!budgetProgress) return null;
  const isOver = budgetProgress.remaining < 0;

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
    <ScrollView contentContainerStyle={{ padding: theme.spacing.lg }}>
      <ScreenHeader onBack={() => navigation.goBack()} />
      <View style={styles.headerRow}>
        <CategoryIconBadge categoryName={budgetProgress.budget.category?.name} size={48} />
        <Text style={[styles.title, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.xl }]}>
          {budgetProgress.budget.category?.name}
        </Text>
      </View>

      <Card style={{ marginBottom: 24, gap: 10 }}>
        <Text style={{ color: theme.colors.textSecondary }}>
          {formatMoney(budgetProgress.spent)} of {formatMoney(budgetProgress.budget.amount)}
        </Text>
        <ProgressBar percentUsed={budgetProgress.percentUsed} status={budgetProgress.status} />
        <Text style={{ color: isOver ? theme.colors.expense : theme.colors.textSecondary, fontWeight: '700' }}>
          {Math.round(budgetProgress.percentUsed)}% used ·{' '}
          {isOver ? `${formatMoney(-budgetProgress.remaining)} over` : `${formatMoney(budgetProgress.remaining)} left`}
        </Text>
      </Card>

      <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>Alerts</Text>
      {(notifications ?? []).length === 0 ? (
        <Text style={{ color: theme.colors.textSecondary }}>No alerts triggered yet this month.</Text>
      ) : (
        (notifications ?? []).map((notification) => (
          <View key={notification.id} style={[styles.notificationRow, { backgroundColor: theme.colors.surface, borderRadius: theme.radii.md }]}>
            <View style={[styles.alertIcon, { backgroundColor: `${theme.colors.accent}22` }]}>
              <AlertTriangle size={16} color={theme.colors.accent} strokeWidth={2.2} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: theme.colors.textPrimary, fontWeight: '600' }}>
                {notification.threshold === 'STARTED'
                  ? 'Budget tracking started'
                  : `Reached ${BUDGET_THRESHOLD_PERCENTS[notification.threshold]}% of budget`}
              </Text>
              <Text style={{ color: theme.colors.textSecondary, fontSize: theme.typography.sizes.xs, marginTop: 2 }}>
                {new Date(notification.triggeredAt).toLocaleDateString()}
              </Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  title: {
    fontWeight: '700',
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 8,
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    marginBottom: 8,
  },
  alertIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
