import type { CategoryBreakdownItem, SpendingTrendPoint } from '@ebalance/shared';
import { apiClient } from '../client';
import { endpoints } from '../endpoints';

export const analyticsApi = {
  async categoryBreakdown(month?: number, year?: number): Promise<CategoryBreakdownItem[]> {
    const { data } = await apiClient.get(endpoints.categoryBreakdown, { params: { month, year } });
    return data.breakdown;
  },

  async spendingTrend(range = '6m'): Promise<SpendingTrendPoint[]> {
    const { data } = await apiClient.get(endpoints.spendingTrend, { params: { range } });
    return data.trend;
  },
};
