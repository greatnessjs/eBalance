import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from './dashboard.api';

export function useDashboardSummaryQuery(month?: number, year?: number) {
  return useQuery({
    queryKey: ['dashboard-summary', month, year],
    queryFn: () => dashboardApi.summary(month, year),
  });
}

export function useHealthScoreHistoryQuery(months = 6) {
  return useQuery({
    queryKey: ['health-score-history', months],
    queryFn: () => dashboardApi.healthScoreHistory(months),
  });
}
