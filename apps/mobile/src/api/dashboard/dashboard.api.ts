import type { DashboardSummary, FinancialHealthScoreHistoryPoint } from '@ebalance/shared';
import { apiClient } from '../client';
import { endpoints } from '../endpoints';

export const dashboardApi = {
  async summary(month?: number, year?: number): Promise<DashboardSummary> {
    const { data } = await apiClient.get(endpoints.dashboardSummary, { params: { month, year } });
    return data.summary;
  },

  async healthScoreHistory(months = 6): Promise<FinancialHealthScoreHistoryPoint[]> {
    const { data } = await apiClient.get(endpoints.healthScoreHistory, { params: { months } });
    return data.history;
  },
};
