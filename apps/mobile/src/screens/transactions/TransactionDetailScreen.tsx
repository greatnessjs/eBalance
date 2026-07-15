import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Trash2 } from 'lucide-react-native';
import type { TransactionsStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { useTransactionQuery, useDeleteTransactionMutation } from '../../api/transactions/useTransactions';
import { formatMoney } from '../../services/currencyFormatter';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { CategoryIconBadge } from '../../components/ui/CategoryIconBadge';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { useToast } from '../../hooks/useToast';

type Props = NativeStackScreenProps<TransactionsStackParamList, 'TransactionDetail'>;

function DetailRow({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={styles.detailRow}>
      <Text style={{ color: theme.colors.textSecondary }}>{label}</Text>
      <Text style={{ color: theme.colors.textPrimary, fontWeight: '600' }}>{value}</Text>
    </View>
  );
}

export function TransactionDetailScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { transactionId } = route.params;
  const { data: transaction } = useTransactionQuery(transactionId);
  const deleteMutation = useDeleteTransactionMutation();
  const toast = useToast();

  if (!transaction) return null;
  const isIncome = transaction.type === 'INCOME';

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: theme.spacing.lg }}>
        <ScreenHeader title="Transaction" onBack={() => navigation.goBack()} />

        <View style={styles.hero}>
          <CategoryIconBadge categoryName={transaction.category?.name} size={64} />
          <Text
            style={[
              styles.amount,
              { color: isIncome ? theme.colors.income : theme.colors.expense, fontSize: theme.typography.sizes.xxl },
            ]}
          >
            {isIncome ? '+' : '-'}
            {formatMoney(transaction.amount)}
          </Text>
          <Text style={{ color: theme.colors.textSecondary, fontWeight: '600' }}>
            {transaction.merchant || transaction.description || 'Transaction'}
          </Text>
        </View>

        <Card>
          <DetailRow label="Category" value={transaction.category?.name ?? 'Uncategorized'} />
          <DetailRow label="Date" value={new Date(transaction.occurredAt).toLocaleString()} />
          <DetailRow label="Account" value={transaction.sourceAccount} />
          <DetailRow label="Source" value={transaction.origin === 'SMS_IMPORT' ? 'Bank SMS' : 'Manual'} />
          {transaction.bankName ? <DetailRow label="Bank" value={transaction.bankName} /> : null}
          {transaction.notes ? <DetailRow label="Notes" value={transaction.notes} /> : null}
        </Card>

        <Button
          label="Delete Transaction"
          icon={Trash2}
          variant="ghost"
          style={{ marginTop: 24 }}
          onPress={() =>
            deleteMutation.mutate(transaction.id, {
              onSuccess: () => {
                toast.success('Transaction deleted');
                navigation.goBack();
              },
              onError: () => toast.error('Could not delete this transaction.'),
            })
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    marginBottom: 24,
    gap: 8,
  },
  amount: {
    fontWeight: '800',
    marginTop: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
});
