import type { BudgetThreshold } from "@prisma/client";
import { BUDGET_THRESHOLD_PERCENTS } from "@ebalance/shared";
import { formatMoney } from "../../lib/money";
import { pushService } from "../devices/push.service";
import { transactionsRepository } from "../transactions/transactions.repository";
import { budgetsRepository } from "./budgets.repository";
import { monthRange } from "../../lib/dateRange";

const THRESHOLDS_DESCENDING = (
  Object.entries(BUDGET_THRESHOLD_PERCENTS) as [BudgetThreshold, number][]
).sort((a, b) => b[1] - a[1]);

function buildThresholdMessage(
  threshold: BudgetThreshold,
  categoryName: string,
  spent: number,
  limit: number
): { title: string; body: string } {
  const spentLabel = formatMoney(spent);
  const limitLabel = formatMoney(limit);
  switch (threshold) {
    case "STARTED":
      return {
        title: "Budget tracking started",
        body: `Your ${categoryName} budget for this month is now active — ${limitLabel} allocated.`,
      };
    case "FIFTY":
      return {
        title: "Halfway there",
        body: `You've spent ${spentLabel} of your ${limitLabel} ${categoryName} budget (50%).`,
      };
    case "SEVENTY_FIVE":
      return {
        title: "75% used",
        body: `You've spent ${spentLabel} of your ${limitLabel} ${categoryName} budget — keep an eye on it.`,
      };
    case "NINETY":
      return {
        title: "Almost at your limit",
        body: `You've spent ${spentLabel} of your ${limitLabel} ${categoryName} budget (90%).`,
      };
    case "ONE_HUNDRED":
      return {
        title: "Budget limit reached",
        body: `You've hit your ${limitLabel} ${categoryName} budget for this month.`,
      };
    case "ONE_TWENTY":
      return {
        title: "Over budget",
        body: `You're now ${formatMoney(spent - limit)} over your ${categoryName} budget this month.`,
      };
    default:
      return { title: "Budget update", body: `Your ${categoryName} budget has been updated.` };
  }
}

export const budgetNotificationService = {
  /**
   * Recomputes spend for a single budget and creates any newly-crossed
   * threshold notifications. Idempotent — relies on the unique
   * (budgetId, threshold) DB constraint as the race-safe backstop, the
   * findNotification check here is just to avoid an unnecessary insert
   * attempt on the common "already notified" path.
   */
  async checkThresholds(params: {
    userId: string;
    budgetId: string;
    categoryId: string;
    categoryName: string;
    amount: number;
    month: number;
    year: number;
  }) {
    const { userId, budgetId, categoryId, categoryName, amount, month, year } = params;
    const { from, to } = monthRange(year, month);
    const spentResult = await transactionsRepository.sumByCategoryInRange(userId, categoryId, from, to);
    const spent = spentResult._sum.amount ?? 0;
    const percentUsed = amount > 0 ? (spent / amount) * 100 : 0;

    for (const [threshold, thresholdPercent] of THRESHOLDS_DESCENDING) {
      if (percentUsed < thresholdPercent) continue;
      const existing = await budgetsRepository.findNotification(budgetId, threshold);
      if (existing) continue;
      try {
        await budgetsRepository.createNotification({ userId, budgetId, threshold, spentAmount: spent });
        const { title, body } = buildThresholdMessage(threshold, categoryName, spent, amount);
        void pushService.sendToUser(userId, { title, body, data: { type: "BUDGET_THRESHOLD", budgetId } });
      } catch {
        // Unique constraint race — another request already created it. Safe to ignore.
      }
    }
  },

  async checkThresholdsForCategory(params: { userId: string; categoryId: string | null; month: number; year: number }) {
    const { userId, categoryId, month, year } = params;
    if (!categoryId) return;
    const budget = await budgetsRepository.findForUserCategoryPeriod(userId, categoryId, month, year);
    if (!budget) return;
    await budgetNotificationService.checkThresholds({
      userId,
      budgetId: budget.id,
      categoryId,
      categoryName: budget.category.name,
      amount: budget.amount,
      month,
      year,
    });
  },
};
