import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Inbox, ClipboardPaste, Plus } from 'lucide-react-native';
import type { TransactionsStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { useTransactionsQuery } from '../../api/transactions/useTransactions';
import { Button } from '../../components/ui/Button';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { TransactionRow } from '../../components/transactions/TransactionRow';
import { useRootNavigation } from '../../navigation/useRootNavigation';
import { SmsPermissionBanner } from './SmsPermissionBanner';

type Props = NativeStackScreenProps<TransactionsStackParamList, 'TransactionList'>;

export function TransactionListScreen({ navigation }: Props) {
  const theme = useTheme();
  const rootNavigation = useRootNavigation();
  const { data, fetchNextPage, hasNextPage, refetch, isRefetching } = useTransactionsQuery();
  const transactions = data?.pages.flatMap((page) => page.items) ?? [];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg }}>
        <ScreenHeader title="Transactions" />
      </View>
      <SmsPermissionBanner />
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: theme.spacing.lg, gap: 8, flexGrow: 1 }}
        onEndReached={() => hasNextPage && fetchNextPage()}
        onEndReachedThreshold={0.4}
        refreshing={isRefetching}
        onRefresh={refetch}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => (
          <TransactionRow
            transaction={item}
            onPress={() => navigation.navigate('TransactionDetail', { transactionId: item.id })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={[styles.emptyIconWrap, { backgroundColor: theme.colors.surfaceAlt }]}>
              <Inbox size={32} color={theme.colors.textSecondary} strokeWidth={1.8} />
            </View>
            <Text style={{ color: theme.colors.textPrimary, fontWeight: '700', marginTop: 16 }}>
              No transactions yet
            </Text>
            <Text style={{ color: theme.colors.textSecondary, textAlign: 'center', marginTop: 4 }}>
              Add one manually or paste a bank SMS to get started.
            </Text>
          </View>
        }
      />
      <View style={[styles.footer, { padding: theme.spacing.lg, borderTopColor: theme.colors.border }]}>
        <Button
          label="Expense"
          icon={Plus}
          style={{ flex: 1 }}
          onPress={() => rootNavigation.navigate('AddTransaction', { type: 'EXPENSE' })}
        />
        <Button
          label="Paste SMS"
          icon={ClipboardPaste}
          variant="secondary"
          style={{ flex: 1 }}
          onPress={() => rootNavigation.navigate('SmsPaste')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    gap: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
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
