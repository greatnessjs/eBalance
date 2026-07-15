import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Check, FileText, Store } from 'lucide-react-native';
import type { AccountSource } from '@ebalance/shared';
import type { RootStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { CategoryPicker } from '../../components/forms/CategoryPicker';
import { AccountTypePicker } from '../../components/forms/AccountTypePicker';
import { useCreateTransactionMutation } from '../../api/transactions/useTransactions';
import { useToast } from '../../hooks/useToast';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTransaction'>;

export function AddEditTransactionScreen({ route, navigation }: Props) {
  const { type } = route.params;
  const theme = useTheme();
  const [amount, setAmount] = useState('');
  const [merchant, setMerchant] = useState('');
  const [notes, setNotes] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [sourceAccount, setSourceAccount] = useState<AccountSource>('CASH');
  const createMutation = useCreateTransactionMutation();
  const toast = useToast();

  const title = type === 'INCOME' ? 'Add Income' : type === 'EXPENSE' ? 'Add Expense' : 'Add Transfer';
  const amountColor = type === 'INCOME' ? theme.colors.income : type === 'EXPENSE' ? theme.colors.expense : theme.colors.textPrimary;

  const handleSave = () => {
    const amountKobo = Math.round(Number.parseFloat(amount || '0') * 100);
    if (!amountKobo || amountKobo <= 0) {
      toast.error('Enter a valid amount first.');
      return;
    }

    createMutation.mutate(
      {
        type,
        amount: amountKobo,
        categoryId,
        merchant: merchant || undefined,
        notes: notes || undefined,
        sourceAccount,
        occurredAt: new Date().toISOString(),
      },
      {
        onSuccess: () => {
          toast.success(`${title} saved`);
          navigation.goBack();
        },
        onError: () => toast.error('Could not save this transaction. Please try again.'),
      }
    );
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: theme.spacing.lg }}>
        <ScreenHeader variant="close" onBack={() => navigation.goBack()} />

        <Text style={[styles.title, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.xl }]}>
          {title}
        </Text>

        <View style={styles.amountRow}>
          <Text style={[styles.amountPrefix, { color: amountColor }]}>₦</Text>
          <TextInput
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={setAmount}
            placeholder="0"
            placeholderTextColor={theme.colors.textSecondary}
            style={[styles.amountInput, { color: amountColor }]}
            autoFocus
          />
        </View>

        <Input label="Merchant / Source" icon={Store} value={merchant} onChangeText={setMerchant} />

        {type !== 'TRANSFER' ? (
          <View style={styles.section}>
            <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Category</Text>
            <CategoryPicker selectedCategoryId={categoryId} onSelect={setCategoryId} />
          </View>
        ) : null}

        <View style={styles.section}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Account</Text>
          <AccountTypePicker value={sourceAccount} onChange={setSourceAccount} />
        </View>

        <Input label="Notes" icon={FileText} value={notes} onChangeText={setNotes} multiline />

        <Button label="Save Transaction" icon={Check} loading={createMutation.isPending} onPress={handleSave} style={{ marginTop: 8 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  amountPrefix: {
    fontSize: 32,
    fontWeight: '700',
    marginRight: 4,
  },
  amountInput: {
    fontSize: 48,
    fontWeight: '800',
    minWidth: 60,
    textAlign: 'center',
    padding: 0,
  },
  section: {
    marginBottom: 8,
  },
  label: {
    marginBottom: 8,
    fontWeight: '500',
  },
});
