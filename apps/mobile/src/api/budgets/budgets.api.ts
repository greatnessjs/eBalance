import type { BudgetNotification, BudgetProgress, UpsertBudgetInput } from '@ebalance/shared';
import { apiClient } from '../client';
import { endpoints } from '../endpoints';

export const budgetsApi = {
  async list(month?: number, year?: number): Promise<BudgetProgress[]> {
    const { data } = await apiClient.get(endpoints.budgets, { params: { month, year } });
    return data.budgets;
  },

  async upsert(input: UpsertBudgetInput) {
    const { data } = await apiClient.put(endpoints.budget(input.categoryId), {
      amount: input.amount,
      month: input.month,
      year: input.year,
    });
    return data.budget;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/budgets/${id}`);
  },

  async notifications(budgetId: string): Promise<BudgetNotification[]> {
    const { data } = await apiClient.get(endpoints.budgetNotifications(budgetId));
    return data.notifications;
  },
};
