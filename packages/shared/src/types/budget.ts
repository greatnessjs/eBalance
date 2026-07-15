import type { Category } from "./category";

export type BudgetPeriod = "MONTHLY";

export type BudgetThreshold = "STARTED" | "FIFTY" | "SEVENTY_FIVE" | "NINETY" | "ONE_HUNDRED" | "ONE_TWENTY";

export const BUDGET_THRESHOLD_PERCENTS: Record<BudgetThreshold, number> = {
  STARTED: 0,
  FIFTY: 50,
  SEVENTY_FIVE: 75,
  NINETY: 90,
  ONE_HUNDRED: 100,
  ONE_TWENTY: 120,
};

export type NotificationStatus = "PENDING" | "DELIVERED" | "READ" | "FAILED";
export type NotificationChannel = "IN_APP" | "PUSH" | "EMAIL";

export interface Budget {
  id: string;
  userId: string;
  categoryId: string;
  /** Present on every API response — the backend always includes the
   * related category (see budgets.repository.ts `include: { category: true }`). */
  category?: Category;
  amount: number;
  period: BudgetPeriod;
  periodMonth: number;
  periodYear: number;
  createdAt: string;
  updatedAt: string;
}

export interface BudgetProgress {
  budget: Budget;
  spent: number;
  remaining: number;
  percentUsed: number;
  status: "ok" | "warning" | "exceeded";
}

export interface UpsertBudgetInput {
  categoryId: string;
  amount: number;
  month: number;
  year: number;
}

export interface BudgetNotification {
  id: string;
  userId: string;
  budgetId: string;
  threshold: BudgetThreshold;
  triggeredAt: string;
  spentAmount: number;
  status: NotificationStatus;
  channel: NotificationChannel;
}
