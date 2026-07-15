import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowDownRight, ArrowUpRight, Eye, EyeOff } from 'lucide-react-native';
import { GradientCard } from '../../../components/ui/GradientCard';
import { formatMoney } from '../../../services/currencyFormatter';
import { palette } from '../../../theme/tokens';

interface BalanceHeroCardProps {
  netCashFlow: number;
  totalIncome: number;
  totalExpense: number;
  healthScore: number;
}

export function BalanceHeroCard({ netCashFlow, totalIncome, totalExpense, healthScore }: BalanceHeroCardProps) {
  const [hidden, setHidden] = useState(false);
  const healthLabel = healthScore >= 70 ? 'Great' : healthScore >= 40 ? 'Okay' : 'Needs work';

  return (
    <GradientCard style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.label}>Net Cash Flow this month</Text>
        <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
          {hidden ? <EyeOff size={18} color="#F4EFE6" /> : <Eye size={18} color="#F4EFE6" />}
        </Pressable>
      </View>

      <Text style={styles.amount}>{hidden ? '₦ •••••••' : formatMoney(netCashFlow)}</Text>

      <View style={styles.statsRow}>
        <View style={styles.statPill}>
          <View style={[styles.statIconWrap, { backgroundColor: 'rgba(255,255,255,0.18)' }]}>
            <ArrowUpRight size={14} color="#F4EFE6" strokeWidth={2.5} />
          </View>
          <View>
            <Text style={styles.statLabel}>Income</Text>
            <Text style={styles.statValue}>{hidden ? '••••' : formatMoney(totalIncome)}</Text>
          </View>
        </View>

        <View style={styles.statPill}>
          <View style={[styles.statIconWrap, { backgroundColor: 'rgba(255,255,255,0.18)' }]}>
            <ArrowDownRight size={14} color="#F4EFE6" strokeWidth={2.5} />
          </View>
          <View>
            <Text style={styles.statLabel}>Expenses</Text>
            <Text style={styles.statValue}>{hidden ? '••••' : formatMoney(totalExpense)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.healthBadge}>
        <View style={styles.healthDot} />
        <Text style={styles.healthText}>
          Health score {healthScore} · {healthLabel}
        </Text>
      </View>
    </GradientCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    color: 'rgba(244,239,230,0.85)',
    fontSize: 13,
    fontWeight: '600',
  },
  amount: {
    color: '#F4EFE6',
    fontSize: 34,
    fontWeight: '800',
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 14,
    padding: 10,
    gap: 8,
  },
  statIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    color: 'rgba(244,239,230,0.75)',
    fontSize: 11,
    fontWeight: '600',
  },
  statValue: {
    color: '#F4EFE6',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 1,
  },
  healthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
    gap: 6,
  },
  healthDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: palette.amberGoldLight,
  },
  healthText: {
    color: '#F4EFE6',
    fontSize: 11,
    fontWeight: '700',
  },
});
