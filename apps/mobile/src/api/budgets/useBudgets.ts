import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { BudgetNotification, BudgetProgress, UpsertBudgetInput } from '@ebalance/shared';
import { budgetsApi } from './budgets.api';

export function useBudgetsQuery(month?: number, year?: number) {
  return useQuery<BudgetProgress[]>({
    queryKey: ['budgets', month, year],
    queryFn: () => budgetsApi.list(month, year),
  });
}

export function useUpsertBudgetMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpsertBudgetInput) => budgetsApi.upsert(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budgets'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-summary'] });
    },
  });
}

export function useBudgetNotificationsQuery(budgetId: string) {
  return useQuery<BudgetNotification[]>({
    queryKey: ['budget-notifications', budgetId],
    queryFn: () => budgetsApi.notifications(budgetId),
    enabled: Boolean(budgetId),
  });
}
