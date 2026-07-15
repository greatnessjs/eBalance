import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowDownCircle, ArrowUpCircle, FileBarChart, PiggyBank, Target, Wallet } from 'lucide-react-native';
import { useTheme } from '../../theme/useTheme';
import { useDashboardSummaryQuery } from '../../api/dashboard/useDashboardSummary';
import { useTransactionsQuery } from '../../api/transactions/useTransactions';
import { GreetingHeader } from './components/GreetingHeader';
import { BalanceHeroCard } from './components/BalanceHeroCard';
import { SummaryCard } from './components/SummaryCard';
import { QuickActionsRow } from './components/QuickActionsRow';
import { RecentTransactionsSection } from './components/RecentTransactionsSection';
import { useRootNavigation } from '../../navigation/useRootNavigation';

export function DashboardScreen() {
  const theme = useTheme();
  const navigation = useRootNavigation();
  const { data: summary, isLoading, refetch, isRefetching } = useDashboardSummaryQuery();
  const { data: transactionPages, refetch: refetchTransactions } = useTransactionsQuery({ limit: 4 });
  const recentTransactions = transactionPages?.pages[0]?.items ?? [];

  const handleRefresh = () => {
    refetch();
    refetchTransactions();
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
    <ScrollView
      contentContainerStyle={[styles.content, { padding: theme.spacing.lg }]}
      refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={handleRefresh} tintColor={theme.colors.primary} />}
    >
      <GreetingHeader />

      {!isLoading && summary ? (
        <>
          <BalanceHeroCard
            netCashFlow={summary.netCashFlow}
            totalIncome={summary.totalIncome}
            totalExpense={summary.totalExpense}
            healthScore={summary.financialHealthScore}
          />

          <View style={styles.grid}>
            <SummaryCard label="Money Saved" amount={summary.moneySaved} icon={PiggyBank} tone="income" />
            <SummaryCard label="Budget Left" amount={summary.budgetRemaining} icon={Wallet} tone="neutral" />
          </View>
        </>
      ) : null}

      <View style={styles.quickActionsSection}>
        <QuickActionsRow
          actions={[
            {
              label: 'Expense',
              icon: ArrowDownCircle,
              color: theme.colors.expense,
              onPress: () => navigation.navigate('AddTransaction', { type: 'EXPENSE' }),
            },
            {
              label: 'Income',
              icon: ArrowUpCircle,
              color: theme.colors.income,
              onPress: () => navigation.navigate('AddTransaction', { type: 'INCOME' }),
            },
            {
              label: 'Budgets',
              icon: Target,
              color: theme.colors.primary,
              onPress: () => navigation.navigate('Main', { screen: 'BudgetsTab', params: { screen: 'BudgetList' } }),
            },
            {
              label: 'Reports',
              icon: FileBarChart,
              color: theme.colors.accent,
              onPress: () => navigation.navigate('ComingSoon', { featureName: 'Reports' }),
            },
            {
              label: 'Savings',
              icon: PiggyBank,
              color: theme.colors.income,
              onPress: () => navigation.navigate('ComingSoon', { featureName: 'Savings Goals' }),
            },
          ]}
        />
      </View>

      <RecentTransactionsSection
        transactions={recentTransactions}
        onSeeAll={() => navigation.navigate('Main', { screen: 'TransactionsTab', params: { screen: 'TransactionList' } })}
        onPressTransaction={(id) =>
          navigation.navigate('Main', {
            screen: 'TransactionsTab',
            params: { screen: 'TransactionDetail', params: { transactionId: id } },
          })
        }
      />
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 48,
  },
  grid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  quickActionsSection: {
    marginBottom: 28,
  },
});
