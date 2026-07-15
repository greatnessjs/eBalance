import { ApiError } from "../../lib/apiError";
import { monthRange, currentMonthYear } from "../../lib/dateRange";
import { transactionsRepository } from "../transactions/transactions.repository";
import { budgetsRepository } from "./budgets.repository";
import { calculateBudgetProgress } from "./budgetProgress.service";
import type { UpsertBudgetBodyInput } from "./budgets.schemas";

export const budgetsService = {
  async list(userId: string, month?: number, year?: number) {
    const period = month && year ? { month, year } : currentMonthYear();
    const { from, to } = monthRange(period.year, period.month);
    const budgets = await budgetsRepository.listForPeriod(userId, period.month, period.year);

    return Promise.all(
      budgets.map(async (budget) => {
        const spentResult = await transactionsRepository.sumByCategoryInRange(
          userId,
          budget.categoryId,
          from,
          to
        );
        const progress = calculateBudgetProgress(spentResult._sum.amount ?? 0, budget.amount);
        return { budget, ...progress };
      })
    );
  },

  upsert(userId: string, categoryId: string, input: UpsertBudgetBodyInput) {
    return budgetsRepository.upsert(userId, categoryId, input.amount, input.month, input.year);
  },

  async remove(userId: string, id: string) {
    const budget = await budgetsRepository.findById(id);
    if (!budget || budget.userId !== userId) {
      throw ApiError.notFound("Budget not found");
    }
    await budgetsRepository.remove(id);
  },

  async listNotifications(userId: string, id: string) {
    const budget = await budgetsRepository.findById(id);
    if (!budget || budget.userId !== userId) {
      throw ApiError.notFound("Budget not found");
    }
    return budgetsRepository.listNotifications(id);
  },
};
