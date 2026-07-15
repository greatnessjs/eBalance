import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AccountSource } from '@ebalance/shared';
import { Check, Landmark, Sparkles } from 'lucide-react-native';
import type { RootStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { CategoryPicker } from '../../components/forms/CategoryPicker';
import { AccountTypePicker } from '../../components/forms/AccountTypePicker';
import { useTransactionQuery, useUpdateTransactionMutation, useConvertRawSmsMutation } from '../../api/transactions/useTransactions';
import { useAiFeedbackMutation } from '../../api/ai/useAi';
import { formatMoney } from '../../services/currencyFormatter';
import { useToast } from '../../hooks/useToast';

type Props = NativeStackScreenProps<RootStackParamList, 'SmsReview'>;

/** Shared between the Android auto-detect flow and the iOS paste flow —
 * both converge here since parsing always happens server-side. */
export function SmsReviewScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { rawSmsId, transactionId, unrecognized } = route.params;

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg }}>
        <ScreenHeader variant="close" title="Review Transaction" onBack={() => navigation.goBack()} />
      </View>
      {unrecognized || !transactionId ? (
        <ManualConversionForm rawSmsId={rawSmsId} onDone={() => navigation.goBack()} />
      ) : (
        <DetectedTransactionReview transactionId={transactionId} onDone={() => navigation.goBack()} />
      )}
    </SafeAreaView>
  );
}

function DetectedTransactionReview({ transactionId, onDone }: { transactionId: string; onDone: () => void }) {
  const theme = useTheme();
  const { data: transaction } = useTransactionQuery(transactionId);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const updateMutation = useUpdateTransactionMutation();
  const feedbackMutation = useAiFeedbackMutation();
  const toast = useToast();

  const selectedCategoryId = categoryId ?? transaction?.categoryId ?? null;

  if (!transaction) return null;
  const isIncome = transaction.type === 'INCOME';

  const handleConfirm = () => {
    const originalCategoryId = transaction.categoryId;
    updateMutation.mutate(
      { id: transaction.id, input: { categoryId: selectedCategoryId } },
      {
        onSuccess: () => {
          if (selectedCategoryId && selectedCategoryId !== originalCategoryId) {
            feedbackMutation.mutate({
              transactionId: transaction.id,
              suggestedCategoryId: originalCategoryId,
              correctedCategoryId: selectedCategoryId,
            });
          }
          toast.success('Transaction saved');
          onDone();
        },
        onError: () => toast.error('Could not save changes. Please try again.'),
      }
    );
  };

  return (
    <ScrollView style={{ backgroundColor: theme.colors.background }} contentContainerStyle={{ padding: theme.spacing.lg }}>
      <View style={styles.detectedBadge}>
        <Sparkles size={13} color={theme.colors.primary} strokeWidth={2.4} />
        <Text style={{ color: theme.colors.primary, fontWeight: '700', fontSize: 12 }}>AI-detected transaction</Text>
      </View>

      <View style={styles.bankRow}>
        <View style={[styles.bankIcon, { backgroundColor: `${theme.colors.primary}1A` }]}>
          <Landmark size={14} color={theme.colors.primary} strokeWidth={2.2} />
        </View>
        <Text style={{ color: theme.colors.textSecondary, fontWeight: '600' }}>
          {transaction.bankName ?? 'Your bank'}
        </Text>
      </View>

      <Text
        style={[
          styles.amount,
          { color: isIncome ? theme.colors.income : theme.colors.expense, fontSize: theme.typography.sizes.xxl },
        ]}
      >
        {isIncome ? '+' : '-'}
        {formatMoney(transaction.amount)}
      </Text>
      <Text style={{ color: theme.colors.textPrimary, marginBottom: 24, textAlign: 'center', fontWeight: '600' }}>
        {transaction.merchant ?? 'Unknown merchant'}
      </Text>

      <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Category</Text>
      <CategoryPicker selectedCategoryId={selectedCategoryId} onSelect={setCategoryId} />

      <Button label="Confirm" icon={Check} loading={updateMutation.isPending} onPress={handleConfirm} style={{ marginTop: 16 }} />
    </ScrollView>
  );
}

function ManualConversionForm({ rawSmsId, onDone }: { rawSmsId: string; onDone: () => void }) {
  const theme = useTheme();
  const [amount, setAmount] = useState('');
  const [merchant, setMerchant] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [sourceAccount, setSourceAccount] = useState<AccountSource>('BANK');
  const convertMutation = useConvertRawSmsMutation();
  const toast = useToast();

  const handleSave = () => {
    const amountKobo = Math.round(Number.parseFloat(amount || '0') * 100);
    if (!amountKobo || amountKobo <= 0) {
      toast.error('Enter a valid amount first.');
      return;
    }

    convertMutation.mutate(
      {
        rawSmsId,
        input: {
          type: 'EXPENSE',
          amount: amountKobo,
          categoryId,
          merchant: merchant || undefined,
          sourceAccount,
          occurredAt: new Date().toISOString(),
        },
      },
      {
        onSuccess: () => {
          toast.success('Transaction saved');
          onDone();
        },
        onError: () => toast.error('Could not save this transaction. Please try again.'),
      }
    );
  };

  return (
    <ScrollView style={{ backgroundColor: theme.colors.background }} contentContainerStyle={{ padding: theme.spacing.lg }}>
      <Text style={[styles.label, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.lg, marginBottom: 16 }]}>
        We couldn't auto-detect this message
      </Text>
      <Text style={{ color: theme.colors.textSecondary, marginBottom: 16 }}>
        Fill in the details manually and we'll save it as a transaction.
      </Text>

      <Input label="Amount (₦)" keyboardType="decimal-pad" value={amount} onChangeText={setAmount} />
      <Input label="Merchant" value={merchant} onChangeText={setMerchant} />

      <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Category</Text>
      <CategoryPicker selectedCategoryId={categoryId} onSelect={setCategoryId} />

      <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Account</Text>
      <AccountTypePicker value={sourceAccount} onChange={setSourceAccount} />

      <Button label="Save Transaction" icon={Check} loading={convertMutation.isPending} onPress={handleSave} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  detectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: 6,
    marginBottom: 12,
  },
  bankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: 8,
    marginBottom: 8,
  },
  bankIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amount: {
    fontWeight: '800',
    textAlign: 'center',
  },
  label: {
    marginBottom: 8,
    fontWeight: '500',
  },
});
