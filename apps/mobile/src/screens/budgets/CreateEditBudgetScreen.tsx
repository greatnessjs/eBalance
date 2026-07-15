import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Check } from 'lucide-react-native';
import type { BudgetsStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { CategoryPicker } from '../../components/forms/CategoryPicker';
import { useUpsertBudgetMutation } from '../../api/budgets/useBudgets';
import { useToast } from '../../hooks/useToast';

type Props = NativeStackScreenProps<BudgetsStackParamList, 'CreateEditBudget'>;

export function CreateEditBudgetScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const [categoryId, setCategoryId] = useState<string | null>(route.params.categoryId ?? null);
  const [amount, setAmount] = useState('');
  const upsertMutation = useUpsertBudgetMutation();
  const toast = useToast();

  const handleSave = () => {
    const amountKobo = Math.round(Number.parseFloat(amount || '0') * 100);
    if (!categoryId) {
      toast.error('Pick a category first.');
      return;
    }
    if (!amountKobo || amountKobo <= 0) {
      toast.error('Enter a valid monthly limit.');
      return;
    }

    const now = new Date();
    upsertMutation.mutate(
      { categoryId, amount: amountKobo, month: now.getMonth() + 1, year: now.getFullYear() },
      {
        onSuccess: () => {
          toast.success('Budget saved');
          navigation.goBack();
        },
        onError: () => toast.error('Could not save this budget. Please try again.'),
      }
    );
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: theme.spacing.lg }}>
        <ScreenHeader onBack={() => navigation.goBack()} />
        <Text style={[styles.title, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.xl }]}>
          Set a Monthly Budget
        </Text>

        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Category</Text>
        <CategoryPicker selectedCategoryId={categoryId} onSelect={setCategoryId} />

        <Input label="Monthly limit (₦)" keyboardType="decimal-pad" value={amount} onChangeText={setAmount} />

        <Button label="Save Budget" icon={Check} loading={upsertMutation.isPending} onPress={handleSave} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontWeight: '700',
    marginBottom: 24,
  },
  label: {
    marginBottom: 8,
    fontWeight: '500',
  },
});
