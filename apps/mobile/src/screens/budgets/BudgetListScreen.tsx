import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BudgetProgress } from '@ebalance/shared';
import { Plus, Target } from 'lucide-react-native';
import type { BudgetsStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { useBudgetsQuery } from '../../api/budgets/useBudgets';
import { formatMoney } from '../../services/currencyFormatter';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { CategoryIconBadge } from '../../components/ui/CategoryIconBadge';

type Props = NativeStackScreenProps<BudgetsStackParamList, 'BudgetList'>;

function BudgetRow({ item, onPress }: { item: BudgetProgress; onPress: () => void }) {
  const theme = useTheme();
  const statusColor =
    item.status === 'exceeded' ? theme.colors.expense : item.status === 'warning' ? theme.colors.accent : theme.colors.primary;

  return (
    <Pressable onPress={onPress}>
      <Card style={styles.card}>
        <View style={styles.headerRow}>
          <CategoryIconBadge categoryName={item.budget.category?.name} size={40} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ color: theme.colors.textPrimary, fontWeight: '700' }}>
              {item.budget.category?.name ?? 'Category'}
            </Text>
            <Text style={{ color: theme.colors.textSecondary, fontSize: 12, marginTop: 1 }}>
              {formatMoney(item.spent)} of {formatMoney(item.budget.amount)}
            </Text>
          </View>
          <View style={[styles.percentBadge, { backgroundColor: `${statusColor}1F` }]}>
            <Text style={{ color: statusColor, fontWeight: '800', fontSize: 12 }}>
              {Math.min(999, Math.round(item.percentUsed))}%
            </Text>
          </View>
        </View>
        <ProgressBar percentUsed={item.percentUsed} status={item.status} />
      </Card>
    </Pressable>
  );
}

export function BudgetListScreen({ navigation }: Props) {
  const theme = useTheme();
  const { data: budgets, isLoading, refetch, isRefetching } = useBudgetsQuery();

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg }}>
        <ScreenHeader title="Budgets" />
      </View>
      <FlatList
        data={budgets ?? []}
        keyExtractor={(item) => item.budget.id}
        contentContainerStyle={{ padding: theme.spacing.lg, gap: 12, flexGrow: 1 }}
        refreshing={isRefetching}
        onRefresh={refetch}
        renderItem={({ item }) => (
          <BudgetRow item={item} onPress={() => navigation.navigate('BudgetDetail', { budgetId: item.budget.id })} />
        )}
        ListEmptyComponent={
          !isLoading ? (
            <View style={styles.emptyState}>
              <View style={[styles.emptyIconWrap, { backgroundColor: theme.colors.surfaceAlt }]}>
                <Target size={32} color={theme.colors.textSecondary} strokeWidth={1.8} />
              </View>
              <Text style={{ color: theme.colors.textPrimary, fontWeight: '700', marginTop: 16 }}>
                No budgets yet
              </Text>
              <Text style={{ color: theme.colors.textSecondary, textAlign: 'center', marginTop: 4 }}>
                Set a monthly limit per category to stay on track.
              </Text>
            </View>
          ) : null
        }
      />
      <View style={{ padding: theme.spacing.lg }}>
        <Button label="Create Budget" icon={Plus} onPress={() => navigation.navigate('CreateEditBudget', {})} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  percentBadge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 64,
  },
  emptyIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
