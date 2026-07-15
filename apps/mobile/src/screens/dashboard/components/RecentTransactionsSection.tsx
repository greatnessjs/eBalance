import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Inbox } from 'lucide-react-native';
import type { Transaction } from '@ebalance/shared';
import { useTheme } from '../../../theme/useTheme';
import { TransactionRow } from '../../../components/transactions/TransactionRow';

interface RecentTransactionsSectionProps {
  transactions: Transaction[];
  onSeeAll: () => void;
  onPressTransaction: (id: string) => void;
}

export function RecentTransactionsSection({ transactions, onSeeAll, onPressTransaction }: RecentTransactionsSectionProps) {
  const theme = useTheme();

  return (
    <View style={{ marginBottom: 24 }}>
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Recent Activity</Text>
        <Text style={{ color: theme.colors.primary, fontWeight: '700', fontSize: theme.typography.sizes.sm }} onPress={onSeeAll}>
          See all
        </Text>
      </View>

      {transactions.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIconWrap, { backgroundColor: theme.colors.surfaceAlt }]}>
            <Inbox size={28} color={theme.colors.textSecondary} strokeWidth={1.8} />
          </View>
          <Text style={{ color: theme.colors.textPrimary, fontWeight: '700', marginTop: 14 }}>
            No transactions yet
          </Text>
          <Text style={{ color: theme.colors.textSecondary, textAlign: 'center', marginTop: 4 }}>
            Add one manually or paste a bank SMS to get started.
          </Text>
        </View>
      ) : (
        <View style={{ gap: 8 }}>
          {transactions.map((transaction) => (
            <TransactionRow
              key={transaction.id}
              transaction={transaction}
              onPress={() => onPressTransaction(transaction.id)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 24,
  },
  emptyIconWrap: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
