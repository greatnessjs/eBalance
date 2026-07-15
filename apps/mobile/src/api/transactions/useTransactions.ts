import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CreateTransactionInput, TransactionListFilters, UpdateTransactionInput } from '@ebalance/shared';
import { transactionsApi } from './transactions.api';

const TRANSACTIONS_KEY = 'transactions';

export function useTransactionsQuery(filters: Omit<TransactionListFilters, 'page'> = {}) {
  return useInfiniteQuery({
    queryKey: [TRANSACTIONS_KEY, filters],
    queryFn: ({ pageParam }) => transactionsApi.list({ ...filters, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined),
  });
}

export function useTransactionQuery(id: string) {
  return useQuery({
    queryKey: [TRANSACTIONS_KEY, id],
    queryFn: () => transactionsApi.get(id),
    enabled: Boolean(id),
  });
}

function useInvalidateAfterTransactionChange() {
  const queryClient = useQueryClient();
  return () => {
    // A transaction change affects the list, dashboard totals, and budget
    // progress all at once — invalidate them together from one place.
    queryClient.invalidateQueries({ queryKey: [TRANSACTIONS_KEY] });
    queryClient.invalidateQueries({ queryKey: ['dashboard-summary'] });
    queryClient.invalidateQueries({ queryKey: ['budgets'] });
    queryClient.invalidateQueries({ queryKey: ['analytics'] });
  };
}

export function useCreateTransactionMutation() {
  const invalidate = useInvalidateAfterTransactionChange();
  return useMutation({
    mutationFn: (input: CreateTransactionInput) => transactionsApi.create(input),
    onSuccess: invalidate,
  });
}

export function useUpdateTransactionMutation() {
  const invalidate = useInvalidateAfterTransactionChange();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateTransactionInput }) =>
      transactionsApi.update(id, input),
    onSuccess: invalidate,
  });
}

export function useDeleteTransactionMutation() {
  const invalidate = useInvalidateAfterTransactionChange();
  return useMutation({
    mutationFn: (id: string) => transactionsApi.remove(id),
    onSuccess: invalidate,
  });
}

export function useSmsParseMutation() {
  const invalidate = useInvalidateAfterTransactionChange();
  return useMutation({
    mutationFn: transactionsApi.ingestSms,
    // Ingest creates the transaction server-side as soon as parsing
    // succeeds (the review screen only lets the user adjust category
    // afterward) — the list/dashboard/budgets must refresh immediately,
    // not wait for the review screen's own mutation.
    onSuccess: (result) => {
      if (result.transaction) invalidate();
    },
  });
}

export function useConvertRawSmsMutation() {
  const invalidate = useInvalidateAfterTransactionChange();
  return useMutation({
    mutationFn: ({ rawSmsId, input }: { rawSmsId: string; input: Parameters<typeof transactionsApi.convertRawSms>[1] }) =>
      transactionsApi.convertRawSms(rawSmsId, input),
    onSuccess: invalidate,
  });
}
