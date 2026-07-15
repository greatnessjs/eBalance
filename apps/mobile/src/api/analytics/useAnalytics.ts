import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from './analytics.api';

export function useCategoryBreakdownQuery(month?: number, year?: number) {
  return useQuery({
    queryKey: ['analytics', 'category-breakdown', month, year],
    queryFn: () => analyticsApi.categoryBreakdown(month, year),
  });
}

export function useSpendingTrendQuery(range = '6m') {
  return useQuery({
    queryKey: ['analytics', 'trend', range],
    queryFn: () => analyticsApi.spendingTrend(range),
  });
}
