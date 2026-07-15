import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Card } from '../../../components/ui/Card';
import { useTheme } from '../../../theme/useTheme';
import { formatMoney } from '../../../services/currencyFormatter';

interface SummaryCardProps {
  label: string;
  amount: number;
  icon: LucideIcon;
  tone?: 'income' | 'expense' | 'neutral';
}

export function SummaryCard({ label, amount, icon: Icon, tone = 'neutral' }: SummaryCardProps) {
  const theme = useTheme();
  const color = tone === 'income' ? theme.colors.income : tone === 'expense' ? theme.colors.expense : theme.colors.accent;

  return (
    <Card style={styles.card}>
      <View style={[styles.iconWrap, { backgroundColor: `${color}1F` }]}>
        <Icon size={18} color={color} strokeWidth={2.2} />
      </View>
      <Text style={{ color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm, marginTop: 10 }}>
        {label}
      </Text>
      <Text style={[styles.amount, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.lg }]}>
        {formatMoney(amount)}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '45%',
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amount: {
    fontWeight: '800',
    marginTop: 4,
  },
});
