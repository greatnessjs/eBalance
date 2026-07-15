import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Landmark, Smartphone, Wallet as WalletIcon } from 'lucide-react-native';
import type { Transaction } from '@ebalance/shared';
import { useTheme } from '../../theme/useTheme';
import { formatMoney } from '../../services/currencyFormatter';
import { CategoryIconBadge } from '../ui/CategoryIconBadge';

const SOURCE_ICON = {
  BANK: Landmark,
  CASH: WalletIcon,
  WALLET: Smartphone,
} as const;

function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();

  if (isToday) return 'Today';
  if (isYesterday) return 'Yesterday';
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

interface TransactionRowProps {
  transaction: Transaction;
  onPress: () => void;
}

export function TransactionRow({ transaction, onPress }: TransactionRowProps) {
  const theme = useTheme();
  const isIncome = transaction.type === 'INCOME';
  const SourceIcon = SOURCE_ICON[transaction.sourceAccount];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: theme.colors.surface, borderRadius: theme.radii.md, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <CategoryIconBadge categoryName={transaction.category?.name} />
      <View style={styles.middle}>
        <Text style={{ color: theme.colors.textPrimary, fontWeight: '700' }} numberOfLines={1}>
          {transaction.merchant || transaction.description || 'Transaction'}
        </Text>
        <View style={styles.metaRow}>
          <SourceIcon size={11} color={theme.colors.textSecondary} strokeWidth={2.2} />
          <Text style={{ color: theme.colors.textSecondary, fontSize: theme.typography.sizes.xs }}>
            {formatRelativeDate(transaction.occurredAt)} · {transaction.category?.name ?? 'Uncategorized'}
          </Text>
        </View>
      </View>
      <Text style={{ color: isIncome ? theme.colors.income : theme.colors.expense, fontWeight: '800' }}>
        {isIncome ? '+' : '-'}
        {formatMoney(transaction.amount)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  middle: {
    flex: 1,
    gap: 3,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
});
