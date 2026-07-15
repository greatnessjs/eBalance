export interface DashboardSummary {
  month: number;
  year: number;
  totalIncome: number;
  totalExpense: number;
  moneySaved: number;
  budgetRemaining: number;
  savingsRate: number;
  netCashFlow: number;
  financialHealthScore: number;
}

export interface FinancialHealthScoreHistoryPoint {
  month: number;
  year: number;
  healthScore: number;
  savingsRate: number;
  budgetAdherenceScore: number | null;
}

export interface CategoryBreakdownItem {
  categoryId: string;
  categoryName: string;
  color: string | null;
  total: number;
  percentOfTotal: number;
}

export interface SpendingTrendPoint {
  label: string;
  income: number;
  expense: number;
  netCashFlow: number;
}
